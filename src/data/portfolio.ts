import type { PortfolioData } from '../types/portfolio';

export const portfolioData: PortfolioData = {
  personal: {
    name: 'KANISHK GIRI',
    nameJapanese: 'カニシュク・ギリ',
    tagline: 'THE BUILDER // AI × WEB × DESIGN',
    heroStatement: 'I BUILD WHAT I CAN IMAGINE.',
    heroSecondary: "I'm Kanishk — a Computer Science student exploring the intersection of AI, web development, and digital experiences.",
    roles: [
      'Full Stack Developer',
      'Software Development Engineer (SDE)',
      'Flutter Engineer',
      'AI/ML Explorer',
      'Computer Science Student',
    ],
    summary:
      'Full Stack Developer and Flutter Engineer experienced in building real-time web platforms, cross-platform applications, REST APIs, and ML systems. Strong foundation in DSA, OOP, system design, backend development, database modeling, concurrency, and scalable application architecture.',
    location: 'Bhopal / Varanasi, India',
    statusBadge: 'AVAILABLE FOR COMMISSIONS & ROLES',
    volumeNumber: 'VOLUME 01',
    year: '2026',
  },

  socials: [
    {
      label: 'Email',
      url: 'mailto:kanishk4020@gmail.com',
      iconName: 'mail',
      primary: true,
    },
    {
      label: 'GitHub',
      url: 'https://github.com/kani2304',
      iconName: 'github',
      primary: true,
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/kanishk-giri-5b601128b/',
      iconName: 'linkedin',
      primary: true,
    },
    {
      label: 'LeetCode',
      url: 'https://leetcode.com/u/_Kanishk__234/',
      iconName: 'code',
    },
    {
      label: '+91 6306869833',
      url: 'tel:+916306869833',
      iconName: 'phone',
    },
  ],

  originPanels: [
    {
      panelNumber: 'PANEL 01',
      kanji: '発想',
      tagline: 'GENESIS OF CURIOSITY',
      title: 'CURIOUS MIND',
      narrative:
        'It started with questions about what operates beneath the polished surface of screens. How does a piece of software listen, reason, and answer at the speed of light? The curiosity to understand logic became the catalyst to build.',
      annotation: 'Varanasi, India // Foundational years',
      soundEffect: 'DOKI...',
      detailPoints: [
        'Fascination with logic gates & software behavior',
        'Exploring computing foundations beyond surface tutorials',
        'Building initial scripts to automate repetitive tasks',
      ],
      layoutSpan: 'col-span-1',
    },
    {
      panelNumber: 'PANEL 02',
      kanji: '鍛錬',
      tagline: 'DISCIPLINED FOUNDATIONS',
      title: 'LEARNING TO BUILD',
      narrative:
        'Curiosity demanded discipline. Diving deep into Data Structures, Object-Oriented Programming, and algorithmic efficiency in Java and C++. Transforming raw concepts into repeatable, performant building blocks.',
      annotation: 'DSA repository: Daily problem solving',
      soundEffect: 'KACHI!',
      detailPoints: [
        'Mastery of core algorithmic paradigms & time complexity',
        'Object-Oriented Design principles and memory management',
        'Daily LeetCode & competitive programming practice',
      ],
      layoutSpan: 'col-span-1',
    },
    {
      panelNumber: 'PANEL 03',
      kanji: '構造',
      tagline: 'THE EXPANSION ARC',
      title: 'THE WEB CANVAS',
      narrative:
        'The leap from terminal screens to interactive web spaces. Crafting reactive interfaces with React, Next.js, and Tailwind CSS, focusing on fast render pipelines, component modularity, and accessible user flows.',
      annotation: 'Production React & Next.js builds',
      soundEffect: 'SHWAAA!',
      detailPoints: [
        'Component modularity and reactive state synchronization',
        'Tailwind CSS design systems with dark/light ergonomics',
        'Production asset optimization and responsive typography',
      ],
      layoutSpan: 'col-span-1',
    },
    {
      panelNumber: 'PANEL 04',
      kanji: '知性',
      tagline: 'ALGORITHMIC REASONING',
      title: 'AI & MACHINE LEARNING',
      narrative:
        'Venturing into statistical modeling and intelligent inference. Leveraging Python, scikit-learn, and pandas to build recommendation engines filtering 10,000+ entries and classifiers tuned through cross-validated pipelines.',
      annotation: 'Model accuracy tuned up to 85%',
      soundEffect: 'ZUUUN...',
      detailPoints: [
        'Supervised learning, classification & regression',
        'Multi-parameter content-based recommendation systems',
        'Data preprocessing, normalization & feature engineering',
      ],
      layoutSpan: 'col-span-1',
    },
    {
      panelNumber: 'PANEL 05',
      kanji: '実戦',
      tagline: 'HIGH-STAKES ENGINEERING',
      title: 'REAL-WORLD MISSIONS',
      narrative:
        'Stepping beyond academic sandboxes into mission-critical engineering. Tuning PID controllers for autonomous drone flight at India Space Lab, analyzing locomotive software at Banaras Locomotive Works, and engineering research at IIT (BHU).',
      annotation: 'Aerospace · Locomotive · Research',
      soundEffect: 'DOOOOM!',
      detailPoints: [
        'Tuned PID drone navigation to mitigate real-time deviation',
        'CanSat Ground Control System telemetry integration',
        '1st Place at IIT (BHU) Exhibits Utthan 2026',
      ],
      layoutSpan: 'col-span-2',
    },
    {
      panelNumber: 'PANEL 06',
      kanji: '未来',
      tagline: 'THE ROAD AHEAD',
      title: 'WHAT COMES NEXT',
      narrative:
        'The journey is only starting. Developing scalable distributed applications, resilient microservices, and AI-assisted interfaces that solve tangible human challenges. The next quest is waiting.',
      annotation: 'Ready for new challenges & engineering teams',
      soundEffect: 'DON!!',
      detailPoints: [
        'Designing resilient, concurrent distributed systems',
        'Bridging intelligence with intuitive UX design',
        'Open to internships, full-stack roles, and collaborations',
      ],
      layoutSpan: 'col-span-1',
    },
  ],

  projects: [
    {
      id: 'argument-mentor',
      chapterNumber: 'QUEST 01',
      title: 'Argument Mentor',
      subtitle: 'Real-Time Debate & Discourse Platform',
      arcName: 'THE DEBATE ARENA',
      category: 'Full-Stack Web / Real-Time Systems',
      summary:
        'A real-time debate platform supporting concurrent multi-user discussion rooms with race-condition-free state transitions and optimized MongoDB modeling.',
      technologies: ['Next.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
      problem:
        'During active discussions, concurrent participants casting votes, submitting counter-points, and alternating speaker turns caused severe race conditions and database latency spikes under peak concurrency.',
      idea:
        'Architect an idempotent backend API protocol paired with lean, atomic MongoDB document operations to guarantee state consistency across concurrent multi-user discussion rooms.',
      architecture: [
        'Next.js client interface with optimistic UI rendering',
        'Express.js REST middleware with idempotent state-transition validation',
        'MongoDB schema design leveraging atomic $inc and $push operators',
        'Low-overhead query restructuring reducing API response latency',
      ],
      theBattle: {
        challenge: 'High concurrency state mutation and race conditions',
        obstacle:
          'Concurrent voting and rebuttal streams collided, creating state desynchronization and sluggish API turnaround.',
      },
      theSolution:
        'Resolved race conditions through idempotent API design and atomic MongoDB modeling. Restructured query workflows and streamlined middleware logic, sharply reducing backend response latency under multi-user stress.',
      result: [
        'Eliminated race conditions across concurrent multi-user debate rooms',
        'Reduced API response latency through query restructuring and middleware optimization',
        'Structured MongoDB document schemas for rapid room state retrieval',
      ],
      highlights: [
        'Idempotent API Design',
        'Structured MongoDB Modeling',
        'Concurrent Multi-User Rooms',
        'Optimized Response Latency',
      ],
      githubUrl: 'https://github.com/Anuraagsingh132/Argumentor',
    },
    {
      id: 'predictx',
      chapterNumber: 'QUEST 02',
      title: 'PredictX',
      subtitle: 'Cross-Platform Predictive Maintenance Engine',
      arcName: 'THE PREDICTION ARC',
      category: 'Mobile & Cloud / IoT Telemetry',
      summary:
        'Cross-platform predictive maintenance application using Firebase Realtime Database for live sensor streaming and FCM push alerts across Android and Web.',
      technologies: ['Flutter', 'Dart', 'Firebase Realtime DB', 'FCM', 'REST APIs'],
      problem:
        'Industrial sensor telemetry generates a non-stop stream of fluctuating metrics. Unbuffered live updates caused UI frame stuttering and delayed critical threshold alerts.',
      idea:
        'Design a strictly decoupled modular widget architecture separating live dashboards, alert notification streams, and data access layers for predictable performance on mobile and web.',
      architecture: [
        'Flutter cross-platform client (Android & Web)',
        'Firebase Realtime Database live telemetry listeners',
        'Firebase Cloud Messaging (FCM) automated push alert pipeline',
        'Three-tier modular layer: UI Presentation / Alert Dispatch / Sensor Data',
      ],
      theBattle: {
        challenge: 'Real-time telemetry streaming without UI thread blockage',
        obstacle:
          'High-frequency sensor updates can easily trigger cascading widget rebuilds and miss time-critical equipment alerts.',
      },
      theSolution:
        'Architected a modular widget hierarchy with dedicated state containers. Separated real-time telemetry streaming from UI rendering, and integrated FCM for reliable background notifications when values breach operating thresholds.',
      result: [
        'Flawless real-time sensor metric streaming with responsive frame rates',
        'Automated instant threshold notifications dispatched via FCM',
        'Unified Dart codebase running on Android and web clients',
      ],
      githubUrl: 'https://github.com/kani2304/predictx',
      highlights: [
        'Live Sensor Ingestion',
        'Firebase Realtime Database',
        'FCM Push Alerts',
        'Modular Widget Architecture',
      ],
    },
    {
      id: 'bhaukaalflix',
      chapterNumber: 'QUEST 03',
      title: 'BhaukaalFlix',
      subtitle: 'Multi-Parameter Movie Recommendation Engine',
      arcName: 'THE RECOMMENDATION ARC',
      category: 'Machine Learning / Web Microservice',
      summary:
        'A Flask recommendation engine processing 10,000+ entries using multi-parameter content-based filtering across genre, rating, and popularity.',
      technologies: ['Python', 'Flask', 'Machine Learning', 'pandas', 'HTML5'],
      problem:
        'Standard naive recommendation scripts struggle when scaling past a few hundred items, resulting in slow similarity computations and uninspiring uniform results.',
      idea:
        'Implement an efficient content-based filtering pipeline that weights genre taxonomy, viewer ratings, and popularity metrics over a curated 10,000+ movie corpus.',
      architecture: [
        'Flask microservice serving REST recommendation endpoints',
        'pandas vectorized dataframe transformations and matrix calculations',
        'Content-based similarity weighting (genre, rating, popularity)',
        'Lightweight web interface for instant interactive queries',
      ],
      theBattle: {
        challenge: 'Computing multi-factor similarity across 10,000+ entries rapidly',
        obstacle:
          'Iterative loops over large tabular datasets lead to multi-second delays before delivering recommendation results.',
      },
      theSolution:
        'Employed vectorized pandas operations and pre-computed content feature matrices to deliver instant recommendations based on multi-parameter filtering.',
      result: [
        'Engineered recommendation pipeline processing 10,000+ dataset entries',
        'Multi-factor scoring balancing genre affinity, critic ratings, and user popularity',
        'Clean Flask web application providing fast lookup feedback',
      ],
      githubUrl: 'https://github.com/kani2304/bhaukaalflix',
      highlights: [
        '10,000+ Entries Processed',
        'Multi-Parameter Filtering',
        'Vectorized pandas Pipeline',
        'Flask Microservice Serving',
      ],
    },
    {
      id: 'diabetes-predictor',
      chapterNumber: 'QUEST 04',
      title: 'Diabetes Predictor',
      subtitle: 'Binary Classification ML Model & Evaluation',
      arcName: 'THE CLASSIFICATION ARC',
      category: 'Machine Learning / Data Science',
      summary:
        'A binary classification model achieving 85% accuracy through feature engineering, normalization, and cross-validated hyperparameter tuning.',
      technologies: ['Python', 'scikit-learn', 'Machine Learning', 'NumPy', 'pandas'],
      problem:
        'Imbalanced feature scales and noisy tabular records in biological datasets can cause classification estimators to overfit or yield unreliable probabilistic boundaries.',
      idea:
        'Build a rigorous end-to-end ML training workflow: data cleaning, robust feature normalization, outlier handling, and hyperparameter cross-validation.',
      architecture: [
        'scikit-learn predictive modeling pipeline',
        'Statistical feature normalization and imputation',
        'Cross-validated grid search for optimal hyperparameter configuration',
        'Confusion matrix, precision, recall, and ROC-AUC evaluation metrics',
      ],
      theBattle: {
        challenge: 'Generalization on constrained tabular datasets',
        obstacle:
          'High variance between training splits threatened predictive stability without systematic regularization and tuning.',
      },
      theSolution:
        'Designed an exploratory binary classification pipeline with feature scaling, cross-validation, and hyperparameter tuning, attaining 85% verified validation accuracy.',
      result: [
        'Achieved 85% accuracy on benchmark test evaluation',
        'Structured preprocessing, normalization, and imputation pipeline',
        'Documented precision and recall trade-offs across validation folds',
      ],
      githubUrl: 'https://github.com/kani2304/diabetes-predictor',
      disclaimer:
        'Notice: This project is an exploratory machine-learning research exercise designed for algorithmic evaluation; it is strictly not intended for medical diagnosis or clinical use.',
      highlights: [
        '85% Accuracy Verified',
        'Cross-Validated Tuning',
        'Feature Normalization',
        'Research ML Exploration',
      ],
    },
  ],

  experiences: [
    {
      id: 'india-space-lab',
      missionNumber: 'MISSION 01',
      organization: 'India Space Lab',
      role: 'Summer Intern — Aerospace & Embedded Systems',
      period: 'May 2026',
      location: 'Remote',
      type: 'Internship',
      arcTitle: 'THE AEROSPACE TELEMETRY ARC',
      summary:
        'Engineered autonomous drone navigation controls, CanSat Ground Control System telemetry, and rocket fin FEA simulations under extreme aerodynamic loads.',
      deliverables: [
        'Engineered and tuned a PID controller for autonomous drone navigation, optimizing parameters to minimize real-time flight deviation error.',
        'Designed a Ground Control System (GCS) for a CanSat project, integrating telemetry pipelines for real-time deployment monitoring.',
        'Validated rocket fin structural integrity through FEA simulations in SimScale under thrust and drag load conditions.',
      ],
      skillsApplied: ['PID Tuning', 'SimScale FEA', 'Ground Control Systems', 'Telemetry Pipelines', 'Aerospace Simulation'],
      missions: [
        {
          code: 'MISSION 01',
          title: 'PID DRONE NAVIGATION',
          detail: 'Engineered and tuned a PID controller for autonomous drone navigation, optimizing parameters to minimize real-time flight deviation error.',
          metric: 'Flight Error Minimized',
        },
        {
          code: 'MISSION 02',
          title: 'CANSAT GROUND CONTROL SYSTEM',
          detail: 'Designed a Ground Control System (GCS) for a CanSat project, integrating telemetry pipelines for real-time deployment monitoring.',
          metric: 'Real-Time Pipelines',
        },
        {
          code: 'MISSION 03',
          title: 'ROCKET FIN FEA',
          detail: 'Validated rocket fin structural integrity through FEA simulations in SimScale under thrust and drag load conditions.',
          metric: 'SimScale Validated',
        },
      ],
    },
    {
      id: 'banaras-locomotive-works',
      missionNumber: 'MISSION 02',
      organization: 'Banaras Locomotive Works, Indian Railways',
      role: 'Summer Intern — Software & EDP Systems',
      period: 'June 2026',
      location: 'Varanasi, India',
      type: 'Enterprise Internship',
      arcTitle: 'THE INDUSTRIAL EDP WORKFLOW ARC',
      summary:
        'Analyzed locomotive software and electronic data processing (EDP) workflows within a mission-critical enterprise manufacturing environment.',
      deliverables: [
        'Analyzed locomotive software and EDP workflows within a mission-critical enterprise environment, gaining exposure to large-scale operational systems.',
        'Evaluated software-driven manufacturing workflows to identify system interactions, operational dependencies, and reliability requirements.',
        'Documented architecture bottlenecks and data dependency mapping across high-reliability railway manufacturing divisions.',
      ],
      skillsApplied: ['Enterprise Systems', 'EDP Workflows', 'System Reliability', 'Operational Architecture', 'Industrial Software'],
      missions: [
        {
          code: 'MISSION 01',
          title: 'LOCOMOTIVE SOFTWARE & EDP SYSTEMS',
          detail: 'Analyzed locomotive software and EDP workflows within a mission-critical enterprise environment, studying large-scale operational systems.',
          metric: 'Enterprise Architecture',
        },
        {
          code: 'MISSION 02',
          title: 'SOFTWARE-DRIVEN MANUFACTURING ANALYSIS',
          detail: 'Evaluated software-driven manufacturing workflows to identify system interactions, operational dependencies, and reliability requirements.',
          metric: 'Workflow Reliability',
        },
      ],
    },
    {
      id: 'iit-bhu-training',
      missionNumber: 'MISSION 03',
      organization: 'IIT (BHU), Varanasi',
      role: 'Summer Training Program Participant',
      period: 'May – July 2026',
      location: 'Varanasi, India',
      type: 'Academic Training & Research',
      arcTitle: 'THE RESEARCH & PROTOCOL ARC',
      summary:
        'Rigorous technical training program focused on structured problem-solving, algorithmic analysis, and software engineering documentation.',
      deliverables: [
        'Completed advanced technical training focused on structured problem-solving, technical analysis, and software-oriented research.',
        'Authored a structured technical project report translating research findings and analytical results into clear engineering documentation.',
        'Earned 1st Place at "The Exhibits" UTTHAN, Institute Day 2026 for DORO (Precision Hub).',
      ],
      skillsApplied: ['Technical Analysis', 'Structured Problem-Solving', 'Engineering Documentation', 'Research Methodology'],
      missions: [
        {
          code: 'MISSION 01',
          title: 'ADVANCED TECHNICAL TRAINING',
          detail: 'Completed advanced technical training focused on structured problem-solving, technical analysis, and software-oriented research.',
          metric: 'Algorithmic Research',
        },
        {
          code: 'MISSION 02',
          title: 'ENGINEERING DOCUMENTATION & EXHIBITS',
          detail: 'Authored structured technical project reports and documentation; presented engineering solutions securing 1st Place at The Exhibits UTTHAN 2026 for DORO (Precision Hub).',
          metric: '1st Place Podium',
        },
      ],
    },
    {
      id: 'remote-contract-dev',
      missionNumber: 'MISSION 04',
      organization: 'Remote Contract',
      role: 'Web Designer & Frontend Developer',
      period: '2024 – Present',
      location: 'Remote',
      type: 'Contract / Independent',
      arcTitle: 'THE PRODUCTION WEB DISPATCH',
      summary:
        'Built and optimized responsive web applications using React and Tailwind CSS, focusing on asset delivery pipelines, component modularity, and accessible UI.',
      deliverables: [
        'Built and optimized responsive web applications using React and Tailwind CSS, focusing on component modularity and accessibility.',
        'Improved page load speed by implementing lazy loading and optimized asset delivery pipelines.',
        'Collaborated with clients to translate functional requirements into pixel-perfect UI components.',
      ],
      skillsApplied: ['React', 'Tailwind CSS', 'Asset Optimization', 'Lazy Loading', 'Responsive UI/UX'],
      missions: [
        {
          code: 'DISPATCH 01',
          title: 'RESPONSIVE WEB ARCHITECTURE',
          detail: 'Built modern web interfaces using React and Tailwind CSS with accessible semantic layouts and modular state management.',
          metric: 'Modular React',
        },
        {
          code: 'DISPATCH 02',
          title: 'ASSET PIPELINES & PERFORMANCE',
          detail: 'Engineered asset delivery pipelines, code splitting, and lazy loading strategies to maximize rendering efficiency.',
          metric: 'Optimized Delivery',
        },
      ],
    },
  ],

  arsenal: [
    {
      category: 'Languages',
      kanji: '言語',
      description: 'Core programming tongues powering logic, systems, and algorithms',
      skills: [
        { name: 'JavaScript', context: 'Web frontend & backend runtime development', tier: 'Core' },
        { name: 'Python', context: 'Machine learning, data transformation, Flask APIs', tier: 'Core' },
        { name: 'Java', context: 'DSA, object-oriented design, competitive coding', tier: 'Core' },
        { name: 'C++', context: 'Algorithmic problem solving & systems foundation', tier: 'Core' },
        { name: 'Dart', context: 'Cross-platform mobile applications in Flutter', tier: 'Advanced' },
      ],
    },
    {
      category: 'Frontend',
      kanji: '前端',
      description: 'User interface architecture, reactive state, and design systems',
      skills: [
        { name: 'React', context: 'Component-driven web applications and hooks', tier: 'Core' },
        { name: 'Next.js', context: 'Full-stack SSR, API routes, and modern web architectures', tier: 'Core' },
        { name: 'Tailwind CSS', context: 'Utility-first responsive layouts, tokens, and themes', tier: 'Core' },
        { name: 'HTML5 / CSS3', context: 'Semantic layout hierarchy, accessibility, and animations', tier: 'Core' },
      ],
    },
    {
      category: 'Backend & APIs',
      kanji: '後端',
      description: 'Server architectures, microservices, and network communication',
      skills: [
        { name: 'Node.js', context: 'Non-blocking asynchronous server runtime', tier: 'Core' },
        { name: 'Express.js', context: 'RESTful API routing and custom middleware pipelines', tier: 'Core' },
        { name: 'Flask', context: 'Python microservice serving recommendation models', tier: 'Advanced' },
        { name: 'REST APIs', context: 'Stateless contracts, idempotent mutations, and caching', tier: 'Core' },
      ],
    },
    {
      category: 'Databases & Storage',
      kanji: '蓄積',
      description: 'Persistent data stores, real-time sync, and document modeling',
      skills: [
        { name: 'MongoDB', context: 'Document modeling, aggregation pipelines, lean queries', tier: 'Core' },
        { name: 'SQL', context: 'Relational queries, schema constraints, normalization', tier: 'Advanced' },
        { name: 'Firebase Realtime DB', context: 'Low-latency live telemetry sync & stream listeners', tier: 'Advanced' },
      ],
    },
    {
      category: 'AI & Machine Learning',
      kanji: '人工知能',
      description: 'Algorithmic inference, data munging, and predictive modeling',
      skills: [
        { name: 'scikit-learn', context: 'Classification algorithms, hyperparameter tuning', tier: 'Core' },
        { name: 'pandas', context: 'Tabular data cleaning, feature extraction, filtering', tier: 'Core' },
        { name: 'NumPy', context: 'Vectorized mathematical arrays & matrix operations', tier: 'Core' },
        { name: 'Classification', context: 'Binary predictive modeling with cross-validation', tier: 'Advanced' },
        { name: 'Recommendation Systems', context: 'Content-based multi-parameter filtering', tier: 'Advanced' },
      ],
    },
    {
      category: 'Core Engineering',
      kanji: '基盤工学',
      description: 'Architectural paradigms, software patterns, and system design',
      skills: [
        { name: 'DSA', context: 'Data structures & algorithmic optimization', tier: 'Core' },
        { name: 'OOP', context: 'Encapsulation, inheritance, modular class hierarchies', tier: 'Core' },
        { name: 'System Design', context: 'Scalable data flow, modular separation of concerns', tier: 'Advanced' },
        { name: 'Concurrency', context: 'Mitigating race conditions & managing async pipelines', tier: 'Advanced' },
        { name: 'Agile', context: 'Iterative sprint workflows and product delivery', tier: 'Core' },
      ],
    },
    {
      category: 'Developer Tools',
      kanji: '道具',
      description: 'Workstation tools, version control, and debugging environments',
      skills: [
        { name: 'Git', context: 'Branching, commit history, merge conflict resolution', tier: 'Core' },
        { name: 'GitHub', context: 'Code hosting, collaboration, issue tracking, CI/CD', tier: 'Core' },
        { name: 'Postman', context: 'API endpoint testing, contract validation, automation', tier: 'Core' },
        { name: 'Linux', context: 'Bash scripting, server navigation, environment setups', tier: 'Advanced' },
      ],
    },
    {
      category: 'Engineering Simulation',
      kanji: '模擬',
      description: 'Physical modeling, finite element analysis, and aerodynamic stress',
      skills: [
        { name: 'SimScale', context: 'FEA stress simulations under aerodynamic loads', tier: 'Advanced' },
        { name: 'Abaqus/CAE', context: 'Finite element structural analysis & deformation testing', tier: 'Exploring' },
      ],
    },
  ],

  battles: [
    {
      id: 'battle-01',
      battleCode: 'CLASH 01',
      systemName: 'Argument Mentor',
      opponent: 'The Concurrency Collisions & Race Conditions',
      problem:
        'In live multi-user debate rooms, simultaneous participant votes and rapid turn-taking produced state inconsistencies and spiked backend response latency.',
      think:
        'Instead of blindly modifying shared room documents with non-atomic updates, enforce an idempotent state machine with atomic database operators.',
      build:
        'Designed idempotent REST endpoints with express validation middleware and restructured MongoDB schemas using atomic operations ($inc, $push).',
      solve:
        'Resolved race conditions through idempotent API design and atomic operators, stabilizing latency and preserving consistency under high concurrency.',
      stack: ['Next.js', 'Express.js', 'MongoDB', 'Idempotent APIs'],
      soundEffect: 'BZZZZT!',
    },
    {
      id: 'battle-02',
      battleCode: 'CLASH 02',
      systemName: 'PredictX',
      opponent: 'High-Frequency Sensor Stutter & Alert Latency',
      problem:
        'Industrial machine sensors broadcast rapid telemetry streams. Direct unbuffered UI updates caused flutter frame drops and delayed critical maintenance notifications.',
      think:
        'Decouple telemetry ingestion from the visual layer by segregating data streams, alert dispatchers, and view components into isolated reactive tiers.',
      build:
        'Constructed a three-tier Flutter architecture communicating with Firebase Realtime Database for live sensor streaming and Firebase Cloud Messaging for instant push notifications.',
      solve:
        'Achieved real-time sensor metric streaming on Android and web with automated threshold alerts via FCM and isolated reactive layers.',
      stack: ['Flutter', 'Dart', 'Firebase Realtime DB', 'FCM'],
      soundEffect: 'DODODODO!',
    },
    {
      id: 'battle-03',
      battleCode: 'CLASH 03',
      systemName: 'India Space Lab',
      opponent: 'Drone Flight Trajectory Error & Wind Drift',
      problem:
        'Autonomous drone navigation systems suffered real-time trajectory deviation errors when subjected to transient atmospheric gusts and actuator lag.',
      think:
        'A finely tuned PID loop can damp positional oscillations if proportional, integral, and derivative parameters are calibrated precisely against flight telemetry.',
      build:
        'Engineered and tuned a custom PID control loop, evaluating deviation metrics across test flight matrices and adjusting damping coefficients.',
      solve:
        'Minimized real-time flight deviation error, securing stable autonomous trajectory tracking under aerodynamic disturbances.',
      stack: ['PID Tuning', 'Telemetry Pipelines', 'SimScale FEA', 'Ground Control Systems'],
      soundEffect: 'KABOOOM!',
    },
  ],

  victories: [
    {
      id: 'iit-bhu-1st-place',
      panelId: 'VICTORY 01',
      award: '1ST PLACE // WINNER',
      event: "THE EXHIBITS' UTTHAN — Institute Day 2026",
      organization: 'IIT (BHU), Varanasi',
      date: '29 June 2026',
      rankBadge: '1ST PLACE',
      projectTeam: 'DORO (Precision Hub) — Stall No. 65',
      details: [
        'Secured 1st Place at "The Exhibits" UTTHAN, Institute Day 2026, held at Indian Institute of Technology (BHU), Varanasi.',
        'Recognized for innovation, technological excellence, entrepreneurial vision, and potential for societal and industrial impact.',
        'Presented technology-driven solutions strengthening the nation\'s scientific, technological, and entrepreneurial ecosystem.',
        'Certificate verified and signed by Prof. Rajesh Kumar (Dean R&D) and Prof. Amit Patra (Director, IIT BHU).',
      ],
      certificateImage: '/assets/iit-bhu-certificate.png',
      certificateModalData: {
        presentedTo: 'DORO (Precision Hub) (Stall no. 65)',
        awardTitle: "1st in 'The EXHIBITS' UTTHAN — Institute Day 2026",
        eventDate: '29 June 2026',
        venue: 'IIT (BHU), Varanasi, Bharat',
        recognizedFor: [
          'Innovation and technological excellence',
          'Entrepreneurial vision and potential for societal/industrial impact',
          'Advancing technology-driven solutions strengthening the national ecosystem',
        ],
        signatories: [
          'Prof. Rajesh Kumar — Dean (Research & Development), IIT (BHU), Varanasi',
          'Prof. Amit Patra — Director, IIT (BHU), Varanasi',
        ],
      },
    },
    {
      id: 'mern-ai-hackathon',
      panelId: 'VICTORY 02',
      award: 'TOP 7 FINALIST',
      event: 'MERN × AI Hackathon',
      organization: 'VIT Bhopal University',
      date: 'Hackathon Arc',
      rankBadge: 'TOP 7 FINALIST',
      details: [
        'Built and presented a full-stack AI-integrated application under strict time constraints.',
        'Engineered responsive web frontend integrated with machine learning API endpoints.',
        'Demonstrated working prototype to industry and academic judges, securing a Top 7 ranking among dozens of teams.',
      ],
    },
    {
      id: 'summer-of-codefest',
      panelId: 'VICTORY 03',
      award: 'TOP 10 FINALIST',
      event: "Summer of Codefest'25",
      organization: 'VIT Bhopal University',
      date: "Codefest'25 Arc",
      rankBadge: 'TOP 10 FINALIST',
      details: [
        'Selected among top teams in an intensive, competitive product-building and engineering challenge.',
        'Collaborated on rapid prototyping, software architecture design, and final presentation defense.',
      ],
    },
    {
      id: 'google-arcade-winner',
      panelId: 'VICTORY 04',
      award: 'WINNER — MILESTONE ACHIEVER',
      event: 'Google Arcade Swags Campaign',
      organization: 'Google Cloud Arcade',
      date: 'Program Milestones',
      rankBadge: 'WINNER',
      details: [
        'Completed all Google Arcade program milestones and hands-on cloud labs.',
        'Demonstrated practical proficiency in cloud computing tasks, containerization, and data pipelines.',
      ],
    },
    {
      id: 'accenture-forage',
      panelId: 'VICTORY 05',
      award: 'CERTIFICATE OF COMPLETION',
      event: 'Data Analytics and Visualization Job Simulation',
      organization: 'Accenture (via Forage)',
      date: 'November 30, 2024',
      rankBadge: 'VERIFIED CERTIFICATION',
      details: [
        'Completed practical tasks in Project Understanding, Data Cleaning & Modeling, Data Visualization & Storytelling, and Client Presentation.',
        'Enrolment Verification Code: Nyc9DYpRj2JnNGRWi | User Verification Code: admcpQtKGLto8ZD4n.',
        'Issued by Caroline Dudley (MD North America Recruiting) and Tom Brunskill (CEO & Co-Founder, Forage).',
      ],
      certificateImage: '/assets/accenture-certificate.png',
      verificationCode: 'Nyc9DYpRj2JnNGRWi',
    },
    {
      id: 'google-it-support',
      panelId: 'VICTORY 06',
      award: 'PROFESSIONAL CERTIFICATE',
      event: 'Google IT Support Certificate',
      organization: 'Google Career Certificates',
      date: '02 March 2026',
      rankBadge: 'VERIFIED CREDENTIAL',
      details: [
        'Issued to Kanishk Giri (23bai11017) by Google Career Certificates.',
        'Demonstrated practical mastery across computer networking, operating systems, systems administration, security defense, and enterprise IT troubleshooting.',
        'Official digital credential authenticated and verified via Credly.',
      ],
      certificateImage: '/assets/google-it-support-certificate.png',
      certificatePdf: '/assets/google-it-support-certificate.pdf',
      verificationUrl: 'https://www.credly.com/go/Eio48YRR',
      certificateModalData: {
        presentedTo: 'Kanishk Giri 23bai11017',
        awardTitle: 'Google IT Support Certificate',
        eventDate: '02 MAR 2026',
        venue: 'Google Career Certificates via Credly',
        recognizedFor: [
          'Computer Networking & Systems Administration',
          'Operating Systems & Command-Line Troubleshooting',
          'IT Security, Network Protocols & Infrastructure Diagnostics',
        ],
        signatories: ['Google Career Certificates'],
      },
    },
    {
      id: 'michigan-machine-learning',
      panelId: 'VICTORY 07',
      award: 'COURSE CERTIFICATE',
      event: 'Applied Machine Learning in Python',
      organization: 'University of Michigan (Coursera)',
      date: '23 December 2025',
      rankBadge: 'ACADEMIC CERTIFICATION',
      details: [
        'Authorized by University of Michigan and offered through Coursera, completed by KANISHK GIRI.',
        'Under academic instruction of Kevyn Collins-Thompson, PhD (Associate Professor of Information & EECS, School of Information).',
        'Demonstrated applied proficiency in scikit-learn pipelines, model evaluation metrics, supervised/unsupervised machine learning, and feature analysis.',
      ],
      certificateImage: '/assets/michigan-machine-learning-certificate.png',
      certificatePdf: '/assets/michigan-machine-learning-certificate.pdf',
      verificationUrl: 'https://coursera.org/verify/PUFC582RRDUY',
      certificateModalData: {
        presentedTo: 'KANISHK GIRI',
        awardTitle: 'Applied Machine Learning in Python',
        eventDate: 'Dec 23, 2025',
        venue: 'University of Michigan via Coursera',
        recognizedFor: [
          'Supervised & Unsupervised Machine Learning in Python',
          'Scikit-Learn Workflows, Model Validation & Tuning',
          'Feature Engineering & Performance Metrics Evaluation',
        ],
        signatories: [
          'Kevyn Collins-Thompson, PhD — Associate Professor of Information and EECS, School of Information',
        ],
      },
    },
  ],

  archive: {
    githubUsername: 'kani2304',
    githubProfileUrl: 'https://github.com/kani2304',
    totalReposLabel: '11+ PUBLIC REPOSITORIES',
    repos: [
      {
        name: 'printvision-ai',
        description: 'AI Powered Smart 3D Printing Intelligence Platform — Collaborative AI system for automated print monitoring and computer vision inspection.',
        language: 'JavaScript / AI',
        url: 'https://github.com/eshita2311/printvision-ai',
        tags: ['AI', 'Collaborative', '3D Printing', 'Computer Vision'],
        isCollab: true,
        collabNote: 'Collab with @eshita2311',
      },
      {
        name: 'cortex-content-agent',
        description: 'AI-powered Content Agent backend for the CORTEX hackathon using Google Gemini models.',
        language: 'Python / Gemini',
        url: 'https://github.com/eshita2311/cortex-content-agent',
        tags: ['Google Gemini', 'Hackathon Collab', 'AI Agent', 'Python'],
        isCollab: true,
        collabNote: 'Hackathon Collab',
      },
      {
        name: 'food-analyzer',
        description: 'Smart Hostel Food Analyzer — Collaborative mess nutrition analysis interface delivering personalized meal suggestions and responsive tracking.',
        language: 'HTML / JS / Tailwind',
        url: 'https://github.com/kani2304/food-analyzer',
        tags: ['Tailwind CSS', 'JavaScript', 'Collaborative', 'Nutrition'],
        isCollab: true,
        collabNote: 'Campus Collab',
      },
      {
        name: 'localfit',
        description: 'Interactive fitness and workout companion web application with clean scheduling and activity tracking.',
        language: 'JavaScript',
        url: 'https://github.com/kani2304/localfit',
        tags: ['Web Application', 'JavaScript', 'Frontend'],
      },
      {
        name: 'luma-house',
        description: 'Real estate and architectural showcase interface featuring dynamic property exploration and clean typography.',
        language: 'HTML / CSS',
        url: 'https://github.com/kani2304/luma-house',
        tags: ['Editorial Design', 'HTML5', 'UI/UX'],
      },
      {
        name: 'Quickserve',
        description: 'Fast service booking and task coordination prototype with clean state workflows.',
        language: 'JavaScript',
        url: 'https://github.com/kani2304/Quickserve',
        tags: ['JavaScript', 'Prototype', 'Service Flow'],
      },
      {
        name: 'Recona',
        description: 'Web utility experiment exploring data visualization and lightweight tooling.',
        language: 'JavaScript',
        url: 'https://github.com/kani2304/Recona',
        tags: ['Web Utility', 'Frontend', 'Tools'],
      },
    ],
  },

  character: {
    name: 'Kanishk Giri',
    alias: 'THE BUILDER // 創造者',
    characterClass: 'Software Development Engineer (SDE) & Full-Stack Developer',
    specialization: 'AI × Web × Scalable Systems',
    currentQuest: 'Building better digital experiences and intelligent systems.',
    education: {
      institution: 'VIT Bhopal University',
      degree: 'B.Tech in Computer Science',
      period: '2023 – 2027',
      location: 'Bhopal, India',
      highlights: [
        'Pursuing Computer Science with focus on full-stack web, machine learning, and DSA',
        'Top 7 Finalist in MERN × AI Hackathon & Top 10 in Summer of Codefest 2025',
        'Active participant in technical symposiums and engineering challenges',
      ],
    },
    previousEducation: {
      institution: 'Little Flower House',
      degree: 'Class XII – Senior Secondary',
      period: '2021 – 2023',
      location: 'Varanasi, India',
    },
    stats: [
      { label: 'Core Focus', value: 'Web & AI', description: 'Full-stack platforms & intelligent systems' },
      { label: 'ML Accuracy', value: '85%', description: 'Achieved in verified classification models' },
      { label: 'Hackathon Podiums', value: '3+', description: 'Top finalist finishes in competitive hackathons' },
      { label: 'Graduation Year', value: '2027', description: 'VIT Bhopal University Computer Science' },
    ],
    attributes: [
      { trait: 'Primary Element', value: 'Full-Stack Web (React, Next.js, Node)' },
      { trait: 'Secondary Element', value: 'Mobile Telemetry (Flutter, Dart, Firebase)' },
      { trait: 'Third Element', value: 'Data & ML (Python, scikit-learn, pandas)' },
      { trait: 'Engineering Style', value: 'Idempotent, Performant, Accessible' },
      { trait: 'Status', value: 'Ready for Quest // Open for Opportunities' },
    ],
    portraitUrl: '/assets/kanishk.jpg',
  },

  finalPanel: {
    chapterTag: 'CHAPTER 06',
    heading: 'FINAL PANEL',
    subheading: 'WHAT\'S YOUR NEXT MOVE?',
    statement: 'EVERY STORY NEEDS A NEXT CHAPTER.',
    ctaLabel: 'START A PROJECT →',
    email: 'kanishk4020@gmail.com',
  },
};
