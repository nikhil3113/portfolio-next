import { ProjectCard } from "@/components/project/ProjectCard";
import { getProjects } from "@/lib/action/projects";
import { Project } from "@/types/projects";
import Link from "next/link";
import type { Metadata } from "next";
import { Calendar, Download, Mail } from "lucide-react";
import { TrackedAnchor } from "@/components/TrackedAnchor";
import { emailHref, profile } from "@/lib/profile";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Full Stack Projects",
  description:
    "Production-ready full stack projects built with Next.js, React, TypeScript, Node.js, MySQL and MongoDB, with live demos and source code.",
  keywords: [
    "full stack projects",
    "next.js projects",
    "react portfolio",
    "typescript projects",
    "node.js projects",
    "nikhil chavan projects",
  ],
  alternates: {
    canonical: absoluteUrl("/projects"),
  },
  openGraph: {
    title: "Full Stack Projects | Nikhil Chavan",
    description:
      "Production-ready full stack projects built with Next.js, React, TypeScript, Node.js, MySQL and MongoDB.",
    url: absoluteUrl("/projects"),
    siteName: "Nikhil Chavan Portfolio",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Nikhil Chavan Projects",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Full Stack Projects | Nikhil Chavan",
    description:
      "Production-ready full stack projects built with Next.js, React, TypeScript, Node.js, MySQL and MongoDB.",
    images: ["/opengraph-image"],
  },
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <div className="px-2 md:mx-32 py-16">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <p className="text-accent-text font-semibold mb-2 tracking-wide">MY WORK</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Projects</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Explore my portfolio of projects that showcase my technical skills and
          problem-solving abilities. Each project represents unique challenges
          I&apos;ve tackled using different technologies.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project: Project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>

      <div className="mx-auto mt-16 max-w-3xl rounded-2xl border border-border bg-card p-6 text-center md:p-8">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          For recruiters
        </p>
        <h2 className="mt-2 text-2xl font-bold text-foreground">
          Hiring a full stack developer?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          I&apos;m open to full-time roles and reply within 24 hours.
        </p>
        <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
          <TrackedAnchor
            href={emailHref}
            event="email_clicked"
            eventProperties={{ source: "projects" }}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Mail className="h-4 w-4" />
            Email me
          </TrackedAnchor>
          <TrackedAnchor
            href={profile.resumePath}
            download={profile.resumeFileName}
            event="resume_downloaded"
            eventProperties={{ source: "projects" }}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-accent-text"
          >
            <Download className="h-4 w-4" />
            Download resume
          </TrackedAnchor>
          <TrackedAnchor
            href={profile.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            event="booking_clicked"
            eventProperties={{ source: "projects" }}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-accent-text"
          >
            <Calendar className="h-4 w-4" />
            Book a call
          </TrackedAnchor>
        </div>
      </div>

      <div className="mt-8 text-center">
        <Link
          href="/"
          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
