export type AccentColor =
  | "blue"
  | "indigo"
  | "green"
  | "red"
  | "purple"
  | "yellow";

export type ProjectIcon = "web" | "pdf" | "money" | "psychology";

export interface ColorClasses {
  bg: string;
  text: string;
  textLight: string;
  border: string;
  bgLight: string;
  dot: string;
  shadow: string;
}

export interface EducationEntry {
  id: number;
  period: string;
  institution: string;
  degree: string;
  majors?: string[];
  minors?: string[];
  relevantCoursework: string[];
  awardsAndActivities?: string[];
  color: AccentColor;
}

export interface ExperienceEntry {
  id: number;
  period: string;
  company: string;
  position: string;
  description: string;
  additionalDescription?: string;
  thirdDescription?: string;
  fourthDescription?: string;
  fifthDescription?: string;
  sixthDescription?: string;
  techStack?: string[];
  /** Featured roles are shown in full; the rest collapse under "Earlier experience". */
  featured?: boolean;
  color: AccentColor;
  category: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface AwardEntry {
  title: string;
  description: string;
  techStack: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectEntry {
  name: string;
  description: string;
  techStack: string[];
  /** Primary destination for the card title. */
  url: string;
  /** Labelled links shown at the bottom of the card (e.g. Live, Code, Write-up). */
  links: ProjectLink[];
  icon: ProjectIcon;
  /** Featured projects get the full-width product showcase. */
  featured?: boolean;
  /** Featured only: one-line pitch shown as the showcase headline. */
  tagline?: string;
  /** Featured only: short facts shown in a ledger-style list. */
  highlights?: ProjectHighlight[];
  /** Featured only: screenshot path (under /public) or URL; a placeholder is shown when absent. */
  image?: string;
}

export interface ProjectHighlight {
  label: string;
  value: string;
}

export interface IntroLink {
  url: string;
  label: string;
}

export interface IntroResume extends IntroLink {
  filename: string;
}

export interface IntroSection {
  title: string;
  paragraphs: string[];
}

export interface IntroData {
  name: string;
  title: string;
  graduation: string;
  email: string;
  linkedin: IntroLink;
  github: IntroLink;
  resume: IntroResume;
  aboutMe: IntroSection;
  beyondTheCode: IntroSection;
}
