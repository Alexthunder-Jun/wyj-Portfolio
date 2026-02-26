export interface Profile {
  name: string;
  title: string;
  avatar: string;
  intro: string[];
  social: SocialLink[];
}

export interface SocialLink {
  platform: "linkedin" | "scholar" | "github" | "twitter";
  url: string;
  label: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  icon: string;
  stars: number;
  link: string;
  tags: string[];
}

export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  url: string;
  platform: string;
}
