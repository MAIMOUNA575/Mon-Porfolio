export interface Fact { label: string; value: string }
export interface SkillGroup { group: string; items: string }
export interface ContactInfo { email: string; phones: string[]; github: string }

export interface Profile {
  name: string;
  role: string;
  intro: string;
  about: string[];
  facts: Fact[];
  skills: SkillGroup[];
  contact: ContactInfo;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  url: string;
}
