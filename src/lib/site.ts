export const site = {
  url: "https://5y.dk",
  name: "marv1nh",
  author: "Marvin Hald",
  description: "CTF writeups and projects by Marvin Hald, a Danish CTF player and challenge developer.",
  github: "https://github.com/marv1nh",
  linkedin: "https://www.linkedin.com/in/marvin-hald-b284b3380/",
  discord: "marv1nh",
};

export const focusAreas = [
  "web security",
  "Linux",
  "forensics",
  "reverse engineering",
  "cryptography",
];

export interface Role {
  title: string;
  organization: string;
  period: string;
  detail?: string;
}

export const experience: Role[] = [
  {
    title: "Frivillig på hackerholdet",
    organization: "Coding Pirates Lyngby",
    period: "Jun 2026 – Present",
  },
  {
    title: "Student Assistant, Challenge Developer",
    organization: "Campfire Security",
    period: "Nov 2025 – Present",
    detail: "Part-time, Copenhagen",
  },
  {
    title: "Cyberlandsholdet",
    organization: "De Danske Cybermesterskaber",
    period: "Jun 2025 – Jun 2026",
  },
];

export const education: Role[] = [
  {
    title: "Nærum Gymnasium",
    organization: "Upper secondary education",
    period: "2025 – 2028",
  },
];
