export interface ExperienceItem {
  date: string;
  company: string;
  role: string;
  website?: string;
  summary?: string;
  highlights?: string[];
}

/** Single source of truth for roles shown on the home page and /about. */
export const experienceData: ExperienceItem[] = [
  {
    date: "January 2025 - Present",
    company: "DigiXpressions Media Pvt. Ltd.",
    role: "Full Stack Developer (Developer Executive)",
    website: "https://digixpressionsmedia.com/",
    summary:
      "Shipping production web apps for agency teams and clients — from design mockups and data models to deployment.",
    highlights: [
      "Led front-end development in React.js for an internal automation platform (adsxpressions.com) used by SEO, ASO, and content teams; cut manual audit time by 30%.",
      "Built yourcardguide.com end to end with Next.js and MySQL — a credit card checker with an integrated lead form.",
      "Rebuilt digixpressionsmedia.com in-house, delivering 4x faster than vendor estimates at roughly 40% lower cost.",
      "Built a careers page handling 100+ applications per month with an HR admin panel, plus a DA/PA checker that eliminated 85% of manual SEO work.",
    ],
  },
  {
    date: "September 2024 - January 2025",
    company: "DigiXpressions Media Pvt. Ltd.",
    role: "Product Intern",
    website: "https://digixpressionsmedia.com/",
    summary:
      "Worked across product and engineering on client web projects and internal automation.",
    highlights: [
      "Built a blog module for easyhomeloan.in in PHP and MySQL with a CKEditor admin panel for the content team.",
      "Automated HR email workflows with Google Apps Script, cutting manual data entry by 90%.",
      "Introduced Git/GitHub and Jira to the dev team for version control and task tracking.",
    ],
  },
  {
    date: "June 2023 - July 2023",
    company: "Mira Advanced Engineering",
    role: "Java Developer Intern",
    summary:
      "Implemented backend features in Java for internal tools, improving application load time by 15–20%.",
    highlights: [
      "Collaborated on multiple projects using JSP, AWT, and Swing, with regular code reviews.",
    ],
  },
  {
    date: "February 2023 - April 2023",
    company: "Terna Engineering College",
    role: "Flutter Developer Intern",
    website: "https://ternaengg.ac.in/",
    summary:
      "Built Flutter screens and integrated APIs for a college application project.",
  },
];
