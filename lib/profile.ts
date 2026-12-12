/**
 * Single source of truth for facts recruiters care about.
 * Update this file when availability or contact details change.
 */
export const profile = {
  name: "Nikhil Chavan",
  role: "Full Stack Developer",
  email: "chavann717@gmail.com",
  availability: "Open to full-time roles",
  experience: "2+ years",
  workPreference: "Remote · Hybrid · On-site",
  responseTime: "Replies within 24 hours",
  bookingUrl: "https://calendly.com/chavann717/15-minute",
  resumePath: "/resume.pdf",
  resumeFileName: "Nikhil_Chavan.pdf",
  github: "https://github.com/nikhil3113",
  githubUsername: "nikhil3113",
  linkedin: "https://www.linkedin.com/in/nikchavan",
  tagline:
    "I build production web apps end to end — from data modeling and APIs to polished interfaces, deployment, and the performance work in between.",
  coreStack: ["Next.js", "React", "TypeScript", "Node.js"],
  dataStack: ["MongoDB", "MySQL", "Prisma"],
} as const;

export const emailHref = `mailto:${profile.email}?subject=${encodeURIComponent(
  "Full Stack role — Nikhil Chavan",
)}`;
