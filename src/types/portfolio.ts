export interface SocialLink {
  label: string;
  url: string;
  iconName: 'github' | 'linkedin' | 'mail' | 'phone' | 'code' | 'external';
  primary?: boolean;
}

export interface OriginPanel {
  panelNumber: string;
  kanji: string;
  tagline: string;
  title: string;
  narrative: string;
  annotation?: string;
  soundEffect?: string;
  detailPoints?: string[];
  layoutSpan?: 'col-span-1' | 'col-span-2' | 'col-span-3' | 'row-span-2';
}

export interface ProjectCaseStudy {
  id: string;
  chapterNumber: string;
  title: string;
  subtitle: string;
  arcName: string;
  category: string;
  summary: string;
  technologies: string[];
  problem: string;
  idea: string;
  architecture: string[];
  theBattle: {
    challenge: string;
    obstacle: string;
  };
  theSolution: string;
  result: string[];
  githubUrl?: string;
  liveUrl?: string;
  disclaimer?: string;
  highlights: string[];
}

export interface FieldExperience {
  id: string;
  missionNumber: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  type: string;
  arcTitle: string;
  summary: string;
  deliverables: string[];
  skillsApplied: string[];
  missions?: {
    code: string;
    title: string;
    detail: string;
    metric?: string;
  }[];
}

export interface SkillCategory {
  category: string;
  kanji: string;
  description: string;
  skills: {
    name: string;
    context: string;
    tier?: 'Core' | 'Advanced' | 'Exploring';
  }[];
}

export interface BattleCase {
  id: string;
  battleCode: string;
  systemName: string;
  opponent: string; // The core engineering obstacle
  problem: string;
  think: string;
  build: string;
  solve: string;
  stack: string[];
  soundEffect: string;
}

export interface VictoryAchievement {
  id: string;
  panelId: string;
  award: string;
  event: string;
  organization: string;
  date: string;
  rankBadge: string;
  projectTeam?: string;
  details: string[];
  certificateImage?: string;
  certificatePdf?: string;
  verificationCode?: string;
  verificationUrl?: string;
  certificateModalData?: {
    presentedTo: string;
    awardTitle: string;
    eventDate: string;
    venue: string;
    recognizedFor: string[];
    signatories: string[];
  };
}

export interface ArchiveRepo {
  name: string;
  description: string;
  language: string;
  url: string;
  tags: string[];
  isCollab?: boolean;
  collabNote?: string;
}

export interface CharacterProfileData {
  name: string;
  alias: string;
  characterClass: string;
  specialization: string;
  currentQuest: string;
  education: {
    institution: string;
    degree: string;
    period: string;
    location: string;
    highlights: string[];
  };
  previousEducation: {
    institution: string;
    degree: string;
    period: string;
    location: string;
  };
  stats: {
    label: string;
    value: string;
    description: string;
  }[];
  attributes: {
    trait: string;
    value: string;
  }[];
  portraitUrl: string;
}

export interface PortfolioData {
  personal: {
    name: string;
    nameJapanese: string;
    tagline: string;
    heroStatement: string;
    heroSecondary: string;
    roles: string[];
    summary: string;
    location: string;
    statusBadge: string;
    volumeNumber: string;
    year: string;
  };
  socials: SocialLink[];
  originPanels: OriginPanel[];
  projects: ProjectCaseStudy[];
  experiences: FieldExperience[];
  arsenal: SkillCategory[];
  battles: BattleCase[];
  victories: VictoryAchievement[];
  archive: {
    githubUsername: string;
    githubProfileUrl: string;
    totalReposLabel: string;
    repos: ArchiveRepo[];
  };
  character: CharacterProfileData;
  finalPanel: {
    chapterTag: string;
    heading: string;
    subheading: string;
    statement: string;
    ctaLabel: string;
    email: string;
  };
}

