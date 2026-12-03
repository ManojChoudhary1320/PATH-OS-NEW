import 'dotenv/config';
import express from 'express';
import path from 'path';
import {fileURLToPath} from 'url';
import {GoogleGenAI, Type} from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const MODEL_ID = 'gemini-4-hydrogen';

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error(
      'GEMINI_API_KEY is not configured. Please add a valid key in Settings > Secrets.',
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function handleGeminiError(res: express.Response, err: unknown) {
  console.error('Gemini API error:', err);
  const message =
    err instanceof Error ? err.message : 'Unexpected server error contacting AI service.';
  const lower = message.toLowerCase();

  let status = 500;
  let userMessage = message;

  if (lower.includes('api_key_invalid') || lower.includes('permission_denied') || lower.includes('403')) {
    status = 403;
    userMessage =
      'Gemini API key was rejected or lacks permission. Please verify your key in Settings > Secrets.';
  } else if (lower.includes('resource_exhausted') || lower.includes('429')) {
    status = 429;
    userMessage =
      'AI rate limit reached. Please wait a few seconds and try again.';
  } else if (lower.includes('not_found') || lower.includes('404')) {
    status = 404;
    userMessage = 'Requested Gemini model was not found.';
  }

  res.status(status).json({error: userMessage});
}

async function startServer() {
  const app = express();
  app.use(express.json({limit: '1mb'}));

  app.get('/api/health', (_req, res) => {
    res.json({ok: true});
  });

  // Block 1: Discover Your Career (Post-Class 10 / Intermediate Discovery)
  app.post('/api/discover-careers', async (req, res) => {
    try {
      const {profile} = req.body as {profile: Record<string, unknown>};
      if (!profile) {
        res.status(400).json({error: 'Student profile is required.'});
        return;
      }

      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: MODEL_ID,
        contents: `Analyze this student profile and provide post-Class 10 / Intermediate career discovery guidance.
Student Profile:
${JSON.stringify(profile, null, 2)}`,
        config: {
          systemInstruction:
            'You are Pathcraft, a calm, deeply perceptive personal career mentor for Indian school and early-college students. Avoid generic buzzwords. Connect their exact Class 10/11/12 subjects and curiosity scores to realistic streams (e.g. MPC, BiPC, MEC, Humanities + Design) and concrete emerging careers. Keep prose concise, specific, and practical.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              synthesis: {
                type: Type.STRING,
                description:
                  '2 sentences reflecting back what makes this student unique based on their interests and constraints.',
              },
              recommendedStream: {
                type: Type.STRING,
                description:
                  'Clear recommended Class 11-12 stream combination (e.g., MPC with Computer Science).',
              },
              streamRationale: {
                type: Type.STRING,
                description: '2 sentences explaining why this stream keeps their best doors open.',
              },
              clarifyingQuestion: {
                type: Type.STRING,
                description:
                  'One thoughtful question to help the student refine or own this decision.',
              },
              pathways: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: {type: Type.STRING},
                    title: {type: Type.STRING},
                    streamRequired: {type: Type.STRING},
                    fitReason: {type: Type.STRING},
                    dayInLife: {type: Type.STRING},
                    emergingDemand: {type: Type.STRING},
                    subjectBridge: {type: Type.STRING},
                    pivotSafety: {type: Type.STRING},
                  },
                  required: [
                    'id',
                    'title',
                    'streamRequired',
                    'fitReason',
                    'dayInLife',
                    'emergingDemand',
                    'subjectBridge',
                    'pivotSafety',
                  ],
                },
              },
            },
            required: [
              'synthesis',
              'recommendedStream',
              'streamRationale',
              'clarifyingQuestion',
              'pathways',
            ],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (err) {
      handleGeminiError(res, err);
    }
  });

  // Block 2: Adapt Career Roadmap
  app.post('/api/roadmap-adapt', async (req, res) => {
    try {
      const {profile, currentRoadmap, adaptationPrompt} = req.body as {
        profile: Record<string, unknown>;
        currentRoadmap: Record<string, unknown>;
        adaptationPrompt: string;
      };

      if (!profile || !adaptationPrompt) {
        res.status(400).json({error: 'Profile and adaptation request are required.'});
        return;
      }

      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: MODEL_ID,
        contents: `Adapt this student's career roadmap based on their explicit instruction while preserving realistic Class 10 -> 12 -> College -> Role continuity.

Student Profile:
${JSON.stringify(profile, null, 2)}

Current Roadmap:
${JSON.stringify(currentRoadmap, null, 2)}

Student Request:
"${adaptationPrompt}"`,
        config: {
          systemInstruction:
            'You are Pathcraft, a personal AI career planner. Return a realistic 4-stage roadmap (Class 11 Foundation, Class 12 & Portfolio Bridge, Undergraduate Launch, First Industry Role), each with 2-3 crisp milestones, plus 1 viable Alternative Pathway. Respect their weekly time constraint and exam pressures.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              pathwayTitle: {type: Type.STRING},
              agentNote: {
                type: Type.STRING,
                description: '1-2 sentences explaining how you adapted the roadmap to their request.',
              },
              stages: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: {type: Type.STRING},
                    stageTitle: {type: Type.STRING},
                    horizon: {type: Type.STRING},
                    summary: {type: Type.STRING},
                    milestones: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          id: {type: Type.STRING},
                          title: {type: Type.STRING},
                          timeframe: {type: Type.STRING},
                          category: {type: Type.STRING},
                          whyItMatters: {type: Type.STRING},
                          deliverable: {type: Type.STRING},
                          completed: {type: Type.BOOLEAN},
                        },
                        required: [
                          'id',
                          'title',
                          'timeframe',
                          'category',
                          'whyItMatters',
                          'deliverable',
                          'completed',
                        ],
                      },
                    },
                  },
                  required: ['id', 'stageTitle', 'horizon', 'summary', 'milestones'],
                },
              },
              alternativePathway: {
                type: Type.OBJECT,
                properties: {
                  title: {type: Type.STRING},
                  description: {type: Type.STRING},
                  entryRoute: {type: Type.STRING},
                },
                required: ['title', 'description', 'entryRoute'],
              },
            },
            required: ['pathwayTitle', 'agentNote', 'stages', 'alternativePathway'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (err) {
      handleGeminiError(res, err);
    }
  });

  // Block 8: Generate / Rebalance Personal Weekly Career Action Plan
  app.post('/api/weekly-plan', async (req, res) => {
    try {
      const {profile, roadmap, skillGaps, energyMode} = req.body as {
        profile: Record<string, unknown>;
        roadmap: Record<string, unknown>;
        skillGaps: unknown[];
        energyMode: string;
      };

      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: MODEL_ID,
        contents: `Generate a balanced, realistic 1-week action plan for this student.
Energy / Exam Load Mode: ${energyMode || 'Balanced Week'}

Student Profile:
${JSON.stringify(profile, null, 2)}

Active Roadmap Summary:
${JSON.stringify(roadmap, null, 2)}

Current Skill Gaps:
${JSON.stringify(skillGaps, null, 2)}`,
        config: {
          systemInstruction:
            'You are Pathcraft, a personal AI career agent connecting school studies, skill learning, mini builds, and student opportunities. Keep total minutes strictly realistic for the student weeklyHoursAvailable and energyMode. Include 5 specific, actionable tasks and 1 decisionCheckpoint where the student chooses between two trade-offs.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              weekFocus: {type: Type.STRING},
              rationale: {type: Type.STRING},
              tasks: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: {type: Type.STRING},
                    day: {type: Type.STRING},
                    block: {type: Type.STRING},
                    title: {type: Type.STRING},
                    durationMinutes: {type: Type.INTEGER},
                    concreteOutput: {type: Type.STRING},
                    completed: {type: Type.BOOLEAN},
                  },
                  required: [
                    'id',
                    'day',
                    'block',
                    'title',
                    'durationMinutes',
                    'concreteOutput',
                    'completed',
                  ],
                },
              },
              decisionCheckpoint: {
                type: Type.OBJECT,
                properties: {
                  id: {type: Type.STRING},
                  prompt: {type: Type.STRING},
                  optionA: {type: Type.STRING},
                  optionB: {type: Type.STRING},
                },
                required: ['id', 'prompt', 'optionA', 'optionB'],
              },
            },
            required: ['weekFocus', 'rationale', 'tasks', 'decisionCheckpoint'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (err) {
      handleGeminiError(res, err);
    }
  });

  // Block 8: Context-Aware Career Agent Conversation + Action Proposal
  app.post('/api/agent-chat', async (req, res) => {
    try {
      const {studentState, history, message} = req.body as {
        studentState: Record<string, unknown>;
        history: Array<{role: string; text: string}>;
        message: string;
      };

      if (!message) {
        res.status(400).json({error: 'Message is required.'});
        return;
      }

      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: MODEL_ID,
        contents: `Live Student Career OS State:
${JSON.stringify(studentState, null, 2)}

Recent Conversation:
${JSON.stringify(history ?? [], null, 2)}

Student's New Message:
"${message}"`,
        config: {
          systemInstruction:
            'You are Pathcraft, the student’s personal AI career agent. You are NOT a generic chatbot—you know their exact grade, chosen stream, completed milestones, skill gaps, projects, and weekly schedule. Give clear, practical, encouraging advice in 2-4 sentences. Whenever appropriate, propose ONE concrete suggestedAction (type: add_task, add_milestone, or focus_skill) that the student can click to apply directly to their OS, or type: "none" if purely answering a question. Keep the student in control of major decisions.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: {type: Type.STRING},
              suggestedAction: {
                type: Type.OBJECT,
                properties: {
                  type: {type: Type.STRING},
                  label: {type: Type.STRING},
                  payloadTitle: {type: Type.STRING},
                  payloadDetail: {type: Type.STRING},
                  payloadBlock: {type: Type.STRING},
                },
                required: ['type', 'label', 'payloadTitle', 'payloadDetail', 'payloadBlock'],
              },
            },
            required: ['reply', 'suggestedAction'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (err) {
      handleGeminiError(res, err);
    }
  });

  // Block 1 Enhancement: Side-by-Side Stream Comparator
  app.post('/api/compare-streams', async (req, res) => {
    try {
      const {profile, streamA, streamB} = req.body as {
        profile: Record<string, unknown>;
        streamA: string;
        streamB: string;
      };

      if (!profile || !streamA || !streamB) {
        res.status(400).json({error: 'Profile and two streams are required.'});
        return;
      }

      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: MODEL_ID,
        contents: `Compare these two post-Class 10 stream options specifically for this student:
Stream A: ${streamA}
Stream B: ${streamB}

Student Profile:
${JSON.stringify(profile, null, 2)}`,
        config: {
          systemInstruction:
            'You are Pathcraft, a practical academic and career advisor for Indian students after Class 10. Compare both streams honestly in terms of workload, college eligibility, pivot safety, and alignment with the student’s curiosity and constraints.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              streamA: {type: Type.STRING},
              streamB: {type: Type.STRING},
              comparisonSummary: {type: Type.STRING},
              streamAPros: {type: Type.ARRAY, items: {type: Type.STRING}},
              streamATradeoffs: {type: Type.ARRAY, items: {type: Type.STRING}},
              streamBPros: {type: Type.ARRAY, items: {type: Type.STRING}},
              streamBTradeoffs: {type: Type.ARRAY, items: {type: Type.STRING}},
              verdictForStudent: {type: Type.STRING},
            },
            required: [
              'streamA',
              'streamB',
              'comparisonSummary',
              'streamAPros',
              'streamATradeoffs',
              'streamBPros',
              'streamBTradeoffs',
              'verdictForStudent',
            ],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (err) {
      handleGeminiError(res, err);
    }
  });

  // Block 4 Enhancement: AI-Assisted Project Blueprint Planner
  app.post('/api/project-plan', async (req, res) => {
    try {
      const {profile, skillGaps, ideaPrompt} = req.body as {
        profile: Record<string, unknown>;
        skillGaps: unknown[];
        ideaPrompt: string;
      };

      if (!profile || !ideaPrompt) {
        res.status(400).json({error: 'Profile and project idea or focus are required.'});
        return;
      }

      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: MODEL_ID,
        contents: `Design a realistic, portfolio-worthy starter project blueprint for this student.
Project Idea or Focus: "${ideaPrompt}"

Student Profile:
${JSON.stringify(profile, null, 2)}

Current Skill Gaps:
${JSON.stringify(skillGaps, null, 2)}`,
        config: {
          systemInstruction:
            'You are Pathcraft, an engineering mentor for school and early-college students. Design a buildable project requiring only free software, browser simulators, or low-cost school lab hardware. Include 3-4 clear steps and a concise GitHub README outline.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              id: {type: Type.STRING},
              title: {type: Type.STRING},
              difficulty: {type: Type.STRING},
              linkedSkill: {type: Type.STRING},
              problemSolved: {type: Type.STRING},
              steps: {type: Type.ARRAY, items: {type: Type.STRING}},
              githubDeliverable: {type: Type.STRING},
              readmeOutline: {type: Type.STRING},
            },
            required: [
              'id',
              'title',
              'difficulty',
              'linkedSkill',
              'problemSolved',
              'steps',
              'githubDeliverable',
              'readmeOutline',
            ],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim()) as Record<string, unknown>;
      res.json({...parsed, completed: false});
    } catch (err) {
      handleGeminiError(res, err);
    }
  });

  // Block 5/6 Enhancement: Opportunity Application & Pitch Brief Drafter
  app.post('/api/opportunity-brief', async (req, res) => {
    try {
      const {profile, opportunity, projects} = req.body as {
        profile: Record<string, unknown>;
        opportunity: {id: string; title: string; kind: string; prepChecklist: string};
        projects: unknown[];
      };

      if (!profile || !opportunity) {
        res.status(400).json({error: 'Profile and opportunity are required.'});
        return;
      }

      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: MODEL_ID,
        contents: `Draft a crisp, authentic entry pitch brief for this student opportunity, grounded in the student's real builds and skills.

Opportunity:
${JSON.stringify(opportunity, null, 2)}

Student Profile:
${JSON.stringify(profile, null, 2)}

Student Builds:
${JSON.stringify(projects, null, 2)}`,
        config: {
          systemInstruction:
            'You are Pathcraft. Write a grounded, non-exaggerated student submission abstract and 3-day preparation plan tailored for a Class 10-12 student.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              opportunityId: {type: Type.STRING},
              pitchTitle: {type: Type.STRING},
              problemStatement: {type: Type.STRING},
              proposedSolution: {type: Type.STRING},
              whyItFitsStudent: {type: Type.STRING},
              threeDayPrepPlan: {type: Type.ARRAY, items: {type: Type.STRING}},
            },
            required: [
              'opportunityId',
              'pitchTitle',
              'problemStatement',
              'proposedSolution',
              'whyItFitsStudent',
              'threeDayPrepPlan',
            ],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json({...parsed, opportunityId: opportunity.id});
    } catch (err) {
      handleGeminiError(res, err);
    }
  });

  // Block 8 Enhancement: Adaptive Weekly Reflection & Check-In
  app.post('/api/weekly-checkin', async (req, res) => {
    try {
      const {profile, roadmap, skillGaps, weeklyPlan, feeling, reflectionNote} = req.body as {
        profile: Record<string, unknown>;
        roadmap: Record<string, unknown>;
        skillGaps: unknown[];
        weeklyPlan: Record<string, unknown>;
        feeling: string;
        reflectionNote: string;
      };

      if (!profile || !weeklyPlan) {
        res.status(400).json({error: 'Profile and weekly plan are required.'});
        return;
      }

      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: MODEL_ID,
        contents: `The student just completed a weekly check-in. Reflect on what they finished and what felt hard, then generate their next adaptive weekly action plan.

Student Energy / Feeling: ${feeling}
Student Reflection Note: "${reflectionNote}"

Student Profile:
${JSON.stringify(profile, null, 2)}

Completed & Remaining Tasks This Week:
${JSON.stringify(weeklyPlan, null, 2)}

Roadmap Context:
${JSON.stringify(roadmap, null, 2)}

Skill Gaps:
${JSON.stringify(skillGaps, null, 2)}`,
        config: {
          systemInstruction:
            'You are Pathcraft, a supportive, adaptive AI career companion. Acknowledge what the student accomplished, directly address any blocker in their reflectionNote, and generate an updated 5-task WeeklyPlan scaled realistically to their weeklyHoursAvailable and energy level.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              mentorFeedback: {type: Type.STRING},
              updatedPlan: {
                type: Type.OBJECT,
                properties: {
                  weekFocus: {type: Type.STRING},
                  rationale: {type: Type.STRING},
                  tasks: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: {type: Type.STRING},
                        day: {type: Type.STRING},
                        block: {type: Type.STRING},
                        title: {type: Type.STRING},
                        durationMinutes: {type: Type.INTEGER},
                        concreteOutput: {type: Type.STRING},
                        completed: {type: Type.BOOLEAN},
                      },
                      required: [
                        'id',
                        'day',
                        'block',
                        'title',
                        'durationMinutes',
                        'concreteOutput',
                        'completed',
                      ],
                    },
                  },
                  decisionCheckpoint: {
                    type: Type.OBJECT,
                    properties: {
                      id: {type: Type.STRING},
                      prompt: {type: Type.STRING},
                      optionA: {type: Type.STRING},
                      optionB: {type: Type.STRING},
                    },
                    required: ['id', 'prompt', 'optionA', 'optionB'],
                  },
                },
                required: ['weekFocus', 'rationale', 'tasks', 'decisionCheckpoint'],
              },
            },
            required: ['mentorFeedback', 'updatedPlan'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (err) {
      handleGeminiError(res, err);
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Pathcraft Career OS listening on http://localhost:${PORT}`);
    });
  } else {
    const vitePromise = import('vite').then(({createServer: createViteServer}) =>
      createViteServer({
        server: {
          middlewareMode: true,
          hmr: false,
        },
        appType: 'spa',
      }),
    );

    app.use(async (req, res, next) => {
      try {
        const vite = await vitePromise;
        vite.middlewares(req, res, next);
      } catch (err) {
        next(err);
      }
    });

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Pathcraft Career OS listening on http://localhost:${PORT}`);
    });
  }
}

startServer();
