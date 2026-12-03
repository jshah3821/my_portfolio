import type { IconName } from "@/components/ui/icons";

export type Link = {
  label: string;
  href: string;
};

export type IconLink = Link & {
  icon: IconName;
};

/** Heading rendered as "{text} {highlight}" where the highlight gets the gradient. */
export type HighlightedText = {
  text: string;
  highlight: string;
};

export type SectionIntro = {
  id: string;
  eyebrow: string;
  heading: HighlightedText;
  description?: string;
};

export type SiteMeta = {
  title: string;
  description: string;
  url: string;
  locale: string;
};

export type NavigationContent = {
  brand: string;
  brandHref: string;
  links: Link[];
  cta: Link;
  menuToggleLabel: string;
};

export type FloatingStat = {
  value: string;
  label: string;
  position: "top-right" | "bottom-left";
};

export type HeroContent = {
  id: string;
  badge: string;
  title: HighlightedText;
  subtitle: string;
  description: string;
  primaryCta: Link;
  secondaryCta: Link;
  socials: IconLink[];
  portrait: { src: string; alt: string };
  floatingStats: FloatingStat[];
  scrollHint: string;
};

export type Stat = {
  value: string;
  label: string;
  icon: IconName;
};

export type AboutContent = SectionIntro & {
  paragraphs: string[];
  techStackTitle: string;
  techStack: string[];
  stats: Stat[];
};

export type Project = {
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
  link?: string;
  github?: string;
};

export type ProjectsContent = SectionIntro & {
  viewProjectLabel: string;
  viewCodeLabel: string;
  items: Project[];
};

export type Skill = {
  name: string;
  level: number;
  category: string;
};

export type SkillsContent = SectionIntro & {
  categories: string[];
  items: Skill[];
};

export type ExperienceType = "work" | "education";

export type ExperienceItem = {
  type: ExperienceType;
  title: string;
  organization?: string;
  period: string;
  location?: string;
  description: string;
  technologies: string[];
};

export type ExperienceContent = SectionIntro & {
  typeLabels: Record<ExperienceType, string>;
  items: ExperienceItem[];
};

export type ContactDetail = IconLink & {
  value: string;
};

export type FormField = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "textarea";
  placeholder: string;
  required: boolean;
  width: "half" | "full";
  rows?: number;
};

export type ContactForm = {
  fields: FormField[];
  submitLabel: string;
  submittingLabel: string;
  success: { title: string; message: string };
  errorMessage: string;
};

export type ContactContent = SectionIntro & {
  details: ContactDetail[];
  socialsTitle: string;
  socials: IconLink[];
  availability: string;
  form: ContactForm;
};

export type FooterContent = {
  name: string;
  role: string;
  copyright: string;
  craftedWith: { before: string; after: string };
};

export type PortfolioData = {
  site: SiteMeta;
  navigation: NavigationContent;
  hero: HeroContent;
  about: AboutContent;
  projects: ProjectsContent;
  skills: SkillsContent;
  experience: ExperienceContent;
  contact: ContactContent;
  footer: FooterContent;
};
