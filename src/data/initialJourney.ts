import type {
  CareerRoadmap,
  ChatMessage,
  DiscoveryResult,
  MiniBuildProject,
  SkillGapItem,
  StudentOpportunity,
  StudentProfile,
  WeeklyPlan,
} from '../types/career';

export const HERO_BANNER_URL = '/src/assets/images/banner_career_compass_1796291691237.jpg';
export const AARAV_AVATAR_URL = '/src/assets/images/avatar_student_aarav_1796291690427.jpg';

export const INITIAL_STUDENT_PROFILE: StudentProfile = {
  id: 'aarav-nair',
  name: 'Aarav Nair',
  age: 15,
  city: 'Kochi, Kerala',
  avatarUrl: AARAV_AVATAR_URL,
  stage: 'Just Completed Class 10',
  boardOrStream: 'CBSE Class 10 Completed · Choosing Class 11 Stream',
  favoriteSubjects: ['Physics', 'Mathematics', 'Computer Applications'],
  weeklyHoursAvailable: 8,
  careerGoalHeadline: 'Embedded AI & Robotics Engineer',
  personalNote:
    'I scored 91% in Class 10 boards and built a line-following car in my school tinkering lab. I am unsure whether to join an intense JEE coaching batch or balance MPC boards with hands-on electronics and coding.',
  interests: {
    analyticalMath: 84,
    handsOnBuilding: 92,
    creativeDesign: 68,
    peopleAndImpact: 72,
  },
  constraints: '8 hrs/week outside school · Prefers affordable online tools & school lab hardware',
};

export const SECONDARY_PRESET_PROFILE: StudentProfile = {
  id: 'diya-menon',
  name: 'Diya Menon',
  age: 17,
  city: 'Bengaluru, Karnataka',
  avatarUrl: AARAV_AVATAR_URL,
  stage: 'Class 12 / Intermediate Year 2',
  boardOrStream: 'PCMB (Physics, Chemistry, Math, Biology)',
  favoriteSubjects: ['Biology', 'Chemistry', 'Mathematics'],
  weeklyHoursAvailable: 6,
  careerGoalHeadline: 'Computational Biology & Health Tech',
  personalNote:
    'I enjoy genetics and data patterns, but I do not want a traditional clinical MBBS route. Looking for interdisciplinary engineering and biotech paths.',
  interests: {
    analyticalMath: 80,
    handsOnBuilding: 62,
    creativeDesign: 58,
    peopleAndImpact: 90,
  },
  constraints: '6 hrs/week during Class 12 board prep · Wants scholarship-friendly college options',
};

export const INITIAL_DISCOVERY: DiscoveryResult = {
  synthesis:
    'Aarav pairs strong mathematical reasoning with an unusually high drive for physical prototyping. Rather than locking into pure theory or pure coding, he thrives where physics, sensors, and software meet.',
  recommendedStream: 'MPC (Mathematics, Physics, Chemistry) + Computer Science',
  streamRationale:
    'Keeping Mathematics and Physics preserves eligibility for Robotics, Mechatronics, CS, and Design degrees while giving you the exact mechanics and electricity foundation needed for hardware systems.',
  clarifyingQuestion:
    'Would you prefer spending weekends building physical sensor prototypes for competitions, or focusing 80% of extra hours on competitive exam problem sets?',
  pathways: [
    {
      id: 'embedded-ai-robotics',
      title: 'Embedded AI & Robotics Engineer',
      streamRequired: 'MPC + Computer Science (Class 11–12)',
      fitReason:
        'Directly unites your love for Physics circuits, Math logic, and tinkering-lab builds.',
      dayInLife:
        'Write C++/Python control loops, test microcontroller sensor fusion on lab benches, and deploy lightweight vision models onto edge hardware.',
      emergingDemand:
        'High growth across drone autonomy, EV powertrains, agricultural robotics, and medical devices.',
      subjectBridge:
        'Class 10 Ohm’s law & trigonometry scale directly into Class 11 vectors, kinematics, and circuit analysis.',
      pivotSafety:
        'Keeps Software Engineering, Data Science, Electronics, and Mechanical Design fully open after Class 12.',
    },
    {
      id: 'human-centered-hardware',
      title: 'Assistive Hardware & Product Technologist',
      streamRequired: 'MPC + Computer Science or Engineering Graphics',
      fitReason:
        'Matches your 92% hands-on building score with strong empathy for real-world impact.',
      dayInLife:
        'Interview users, CAD-model enclosures, wire low-cost sensors, and iterate functional prototypes.',
      emergingDemand:
        'Growing demand in med-tech startups, climate hardware, and accessible consumer devices.',
      subjectBridge:
        'Connects Class 10 light/electricity chapters and coordinate geometry to 3D CAD and optics.',
      pivotSafety:
        'Supports B.Des (Industrial Design via UCEED) as well as B.Tech Mechatronics.',
    },
    {
      id: 'spatial-simulation-eng',
      title: 'Autonomous Systems & Simulation Engineer',
      streamRequired: 'MPC + Computer Science',
      fitReason:
        'Strong fit if you enjoy mathematical modeling and virtual physics environments more than soldering.',
      dayInLife:
        'Build digital twins of robots, simulate trajectories using Python and linear algebra, and validate safety before real-world tests.',
      emergingDemand:
        'Critical across space tech, industrial automation, and autonomous mobility.',
      subjectBridge:
        'Turns Class 10 quadratic equations and motion graphs into differential calculus and physics engines.',
      pivotSafety:
        'Transitions smoothly into AI Research, Game Physics, or Aerospace Engineering.',
    },
  ],
};

export const INITIAL_ROADMAP: CareerRoadmap = {
  pathwayTitle: 'Embedded AI & Robotics Engineer',
  agentNote:
    'Structured to protect your Class 11–12 board grades while building 2 verifiable hardware-software projects before college entrance season.',
  alternativePathway: {
    title: 'Portfolio-First & State/IIIT Route (Low Coaching Burnout)',
    description:
      'Focus deeply on NCERT fundamentals + Python/Arduino portfolio instead of 6-hour daily coaching drills. Target state engineering CETs, IIITs via Olympiad/coding merit, or B.Tech Robotics at reputed private/central universities.',
    entryRoute: 'Class 12 Boards (85%+) + State CET / CUET / UCEED / National Tinkering Awards',
  },
  stages: [
    {
      id: 'stage-1',
      stageTitle: '01. Class 11 Stream Lock & Core Foundations',
      horizon: 'Months 1–12 (Class 11)',
      summary:
        'Anchor Mathematics and Physics concepts without burning out, while learning Python fundamentals alongside schoolwork.',
      milestones: [
        {
          id: 'm-1',
          title: 'Finalize MPC + Computer Science subject combination',
          timeframe: 'Month 1',
          category: 'Academics',
          whyItMatters:
            'Secures eligibility for all engineering, robotics, and computer science degrees.',
          deliverable: 'School subject enrollment confirmed with balanced weekly study timetable',
          completed: true,
        },
        {
          id: 'm-2',
          title: 'Master Python basics & sensor logic via 30-min evening sprints',
          timeframe: 'Months 2–5',
          category: 'Skill',
          whyItMatters:
            'Turns abstract math into working code and prepares you for microcontroller logic.',
          deliverable: '12 small Python scripts committed to a clean GitHub repository',
          completed: false,
        },
        {
          id: 'm-3',
          title: 'Build Smart Classroom Energy Monitor prototype',
          timeframe: 'Months 6–9',
          category: 'Project',
          whyItMatters:
            'Proves you can bridge real hardware sensors with data logging before Class 12 starts.',
          deliverable: 'Working prototype + 2-minute demo video + circuit schematic',
          completed: false,
        },
      ],
    },
    {
      id: 'stage-2',
      stageTitle: '02. Class 12 Portfolio & Entrance Bridge',
      horizon: 'Months 13–24 (Class 12)',
      summary:
        'Shift 75% focus to Class 12 boards and entrance problem solving while entering one flagship national student competition.',
      milestones: [
        {
          id: 'm-4',
          title: 'Submit hardware-AI project to INSPIRE-MANAK or CBSE Science Exhibition',
          timeframe: 'Month 15',
          category: 'Opportunity',
          whyItMatters:
            'National recognition strengthens college interviews, scholarships, and early confidence.',
          deliverable: 'Competition abstract, test metrics, and regional pitch deck',
          completed: false,
        },
        {
          id: 'm-5',
          title: 'Lock Calculus, Electromagnetism & Entrance Mock Rhythm',
          timeframe: 'Months 16–22',
          category: 'Academics',
          whyItMatters:
            'Keeps top-tier B.Tech Robotics, ECE, and Mechatronics programs within reach.',
          deliverable: 'Consistent 85%+ in NCERT & timed mock benchmarks',
          completed: false,
        },
      ],
    },
    {
      id: 'stage-3',
      stageTitle: '03. Undergraduate Launch & Robotics Labs',
      horizon: 'Years 3–6 (B.Tech ECE / Mechatronics / CS)',
      summary:
        'Join campus robotics teams in Semester 1, learn C++ and ROS2, and complete two hardware-software internships.',
      milestones: [
        {
          id: 'm-6',
          title: 'Join college Robotics Club & ship first ROS2 autonomous rover task',
          timeframe: 'Year 1 Sem 2',
          category: 'Project',
          whyItMatters:
            'Peer teams accelerate practical debugging far faster than solo coursework.',
          deliverable: 'Open-source navigation module & rover field log',
          completed: false,
        },
        {
          id: 'm-7',
          title: 'Complete Summer Embedded Systems Internship',
          timeframe: 'Year 3 Summer',
          category: 'Opportunity',
          whyItMatters:
            'Converts academic knowledge into production firmware and team review experience.',
          deliverable: 'Verified internship evaluation + production pull requests',
          completed: false,
        },
      ],
    },
    {
      id: 'stage-4',
      stageTitle: '04. First Industry Role',
      horizon: 'Graduation & Beyond',
      summary:
        'Step into an Embedded AI / Robotics Engineer role with a portfolio spanning school tinkering to production firmware.',
      milestones: [
        {
          id: 'm-8',
          title: 'Publish Capstone Edge-AI Prototype & Target Graduate Roles',
          timeframe: 'Final Semester',
          category: 'Opportunity',
          whyItMatters:
            'Hardware hiring teams value demonstrated system debugging over generic resumes.',
          deliverable: 'Live portfolio site, documented GitHub repos, and 3 targeted applications',
          completed: false,
        },
      ],
    },
  ],
};

export const INITIAL_SKILL_GAPS: SkillGapItem[] = [
  {
    id: 'sk-1',
    skill: 'Python Logic & Control Flow',
    currentLevel: 42,
    targetLevel: 80,
    whyNeeded: 'Core language for robotics logic, sensor data processing, and AI prototyping.',
    nextResource: 'CS50P Week 0–2: Functions, Conditionals & Loops',
    resourceType: 'Interactive Course',
    estimatedMinutes: 45,
  },
  {
    id: 'sk-2',
    skill: 'Applied Vectors & Trigonometry',
    currentLevel: 65,
    targetLevel: 85,
    whyNeeded: 'Essential bridge from Class 10 math to Class 11 Physics mechanics and robot kinematics.',
    nextResource: 'Visualizing 2D Vectors & Component Resolution Practice Set',
    resourceType: 'Concept Bridge',
    estimatedMinutes: 35,
  },
  {
    id: 'sk-3',
    skill: 'Microcontroller & Sensor Wiring',
    currentLevel: 50,
    targetLevel: 75,
    whyNeeded: 'Lets you move beyond basic line-followers to closed-loop feedback systems.',
    nextResource: 'Wokwi Browser Simulator: Ultrasonic + Servo Calibration Lab',
    resourceType: 'Browser Lab (No Hardware Needed)',
    estimatedMinutes: 40,
  },
  {
    id: 'sk-4',
    skill: 'Engineering Logs & Git Basics',
    currentLevel: 20,
    targetLevel: 70,
    whyNeeded: 'Documents every build step so competitions and mentors can verify your work.',
    nextResource: 'Create your first README build log for your line-follower',
    resourceType: 'Guided Assignment',
    estimatedMinutes: 25,
  },
];

export const INITIAL_PROJECTS: MiniBuildProject[] = [
  {
    id: 'proj-1',
    title: 'Line-Follower Build Log & PID Upgrade',
    difficulty: 'Starter · Weekend',
    linkedSkill: 'Microcontroller & Sensor Wiring',
    problemSolved:
      'Turns Aarav’s existing Class 10 line-following car into a documented portfolio piece with smoother cornering.',
    steps: [
      'Photograph wiring and draw a clean pinout diagram',
      'Tune proportional steering weights in simulation or lab',
      'Publish a 1-page build log explaining what failed first and how you fixed it',
    ],
    githubDeliverable: 'README.md + circuit diagram + 45s test run clip',
    completed: false,
  },
  {
    id: 'proj-2',
    title: 'Study Desk Posture & Light Alert (Python + Webcam/Sensor)',
    difficulty: 'Intermediate · 2 Weeks',
    linkedSkill: 'Python Logic & Control Flow',
    problemSolved:
      'Helps students detect dim lighting or slouching during evening study sessions without expensive sensors.',
    steps: [
      'Capture ambient brightness threshold in Python',
      'Log daily focus intervals into a simple CSV file',
      'Trigger a gentle desktop reminder when light drops below safe reading levels',
    ],
    githubDeliverable: 'Python script + sample session chart',
    completed: false,
  },
];

export const INITIAL_OPPORTUNITIES: StudentOpportunity[] = [
  {
    id: 'opp-1',
    title: 'INSPIRE Awards – MANAK (DST Govt. of India)',
    kind: 'National Innovation Grant',
    eligibility: 'Classes 6–10 & Early High School · ₹10,000 prototype award',
    deadlineLabel: 'School Nomination Window · Next 6 Weeks',
    whyGoodFit:
      'Rewards practical everyday problem solving with simple electronics—ideal next step after your line-follower.',
    prepChecklist: '1-page problem statement, cost estimate under ₹1,500, and working sketch.',
    saved: true,
  },
  {
    id: 'opp-2',
    title: 'Atal Tinkering Lab (ATL) Tinkerpreneur Bootcamp',
    kind: 'Virtual Summer Buildathon',
    eligibility: 'Class 9–12 Students across India · Free entry',
    deadlineLabel: 'Opens May Cohort · 9 Weeks',
    whyGoodFit:
      'Pairs hands-on prototyping with clear product storytelling without disrupting Class 11 school hours.',
    prepChecklist: 'Pick 1 community problem in Kochi (e.g. monsoon drainage sensor) and form a 2-student team.',
    saved: false,
  },
  {
    id: 'opp-3',
    title: 'CBSE Regional Science & Tech Exhibition',
    kind: 'Academic Showcase',
    eligibility: 'CBSE Class 11 Students · Team of 2',
    deadlineLabel: 'Term 1 Registration · 10 Weeks',
    whyGoodFit:
      'Directly reinforces Physics mechanics while giving you live jury Q&A experience.',
    prepChecklist: 'Working model + printed principle poster + 3-minute clear explanation.',
    saved: false,
  },
];

export const INITIAL_WEEKLY_PLAN: WeeklyPlan = {
  weekFocus: 'Bridge Class 10 Tinkering into Class 11 Math & Python',
  rationale:
    'Scaled strictly to 8 hours/week so your Class 11 transition stays calm. Balances 2 school bridge sessions, 2 coding sprints, and 1 build log.',
  tasks: [
    {
      id: 'wt-1',
      day: 'Monday',
      block: 'School Bridge',
      title: 'Visualizing 2D Vectors from Class 10 Trigonometry',
      durationMinutes: 45,
      concreteOutput: '6 solved vector decomposition problems in notebook',
      completed: true,
    },
    {
      id: 'wt-2',
      day: 'Wednesday',
      block: 'Learning',
      title: 'CS50P Week 0: Functions & Variables Practice',
      durationMinutes: 50,
      concreteOutput: '2 working CLI scripts (unit converter + voltage calculator)',
      completed: false,
    },
    {
      id: 'wt-3',
      day: 'Thursday',
      block: 'Learning',
      title: 'Wokwi Virtual Ultrasonic Sensor Simulation',
      durationMinutes: 40,
      concreteOutput: 'Simulated distance-alert circuit saved with clean comments',
      completed: false,
    },
    {
      id: 'wt-4',
      day: 'Saturday',
      block: 'Project Build',
      title: 'Document Class 10 Line-Follower into GitHub Build Log',
      durationMinutes: 75,
      concreteOutput: 'Clear pinout photo + 3-paragraph troubleshooting summary',
      completed: false,
    },
    {
      id: 'wt-5',
      day: 'Sunday',
      block: 'Opportunity',
      title: 'Draft 150-word INSPIRE-MANAK Idea Note',
      durationMinutes: 35,
      concreteOutput: 'Short problem & sensor sketch ready to show your physics teacher',
      completed: false,
    },
  ],
  decisionCheckpoint: {
    id: 'dc-1',
    prompt:
      'How should we allocate your extra 3 weekend hours during Class 11 Term 1?',
    optionA: '60% NCERT Physics/Math depth + 40% hands-on Python & Robotics builds',
    optionB: '80% Competitive Entrance Problem Sets + 20% light weekend builds',
  },
};

export const INITIAL_CHAT: ChatMessage[] = [
  {
    id: 'msg-1',
    role: 'agent',
    timestamp: 'Just now',
    text: 'Welcome back, Aarav. Congratulations on your 91% in Class 10. Before jumping into heavy coaching routines, I mapped your MPC + Computer Science path so you can protect board fundamentals while turning your tinkering-lab car into your first real engineering portfolio piece.',
    suggestedAction: {
      type: 'add_task',
      label: 'Add 20-min Physics Teacher Check-In to Week',
      payloadTitle: 'Ask Physics teacher about ATL / INSPIRE-MANAK school nomination',
      payloadDetail: '15-minute conversation after class with your 1-paragraph sensor idea',
      payloadBlock: 'Opportunity',
    },
  },
];
