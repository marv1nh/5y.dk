export const site = {
  url: "https://5y.dk",
  name: "marv1nh",
  author: "Marvin Hald",
  description: "CTF writeups and projects by Marvin Hald, a Danish CTF player and challenge developer.",
  email: "contact@marv1nh.dk",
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
  /** Still ongoing, shown with a blue dot on the timeline */
  current?: boolean;
  detail?: string;
  /** One or two sentences on what you did */
  description?: string;
}

export const experience: Role[] = [
  {
    title: "Volunteer at Coding Pirates",
    organization: "Lyngby",
    period: "Jun 2026 – Present",
    current: true,
    description:
      "I volunteer on the hacking team, where I teach basic hacking skills to children aged 7–17. The goal is for them to use white-hat hacking skills responsibly, to protect themselves and others.",
  },
  {
    title: "Student Assistant, Challenge Developer",
    organization: "Campfire Security",
    period: "Nov 2025 – Present",
    current: true,
    detail: "Part-time, Copenhagen",
    description:
      "I create realistic challenges for CTF competitions and course material for cybersecurity courses. I have also assisted in hosting workshops.",
  },
  {
    title: "Cyberlandsholdet",
    organization: "De Danske Cybermesterskaber",
    period: "Jun 2025 – Jun 2026",
    description:
      "I was a member of the Danish national cybersecurity team, where we competed at ECSC 2025 and won a silver medal.",
  },
];

export const education: Role[] = [
  {
    title: "Nærum Gymnasium",
    organization: "Upper secondary education",
    period: "2025 – 2028",
    current: true,
  },
  {
    title: "Student at Coding Pirates",
    organization: "Lyngby",
    period: "2021 – 2025",
    current: false,
  },
  {
    title: "Trongårdsskolen",
    organization: "Primary and lower secondary education",
    period: "2015 – 2025",
    current: false,
  },
];
