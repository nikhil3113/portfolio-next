import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Download, Mail } from "lucide-react";
import { absoluteUrl, siteUrl } from "@/lib/site";
import { serializeJsonLd } from "@/lib/seo";
import { experienceData } from "@/lib/experience";
import { TrackedAnchor } from "@/components/TrackedAnchor";
import { emailHref, profile } from "@/lib/profile";

export const metadata: Metadata = {
  title: { absolute: "About Nikhil Chavan" },
  description:
    "Nikhil Chavan is a full stack developer building production web apps with Next.js, React, TypeScript and Node.js. Background, approach and contact.",
  alternates: {
    canonical: absoluteUrl("/about"),
  },
  openGraph: {
    title: "About Nikhil Chavan",
    description:
      "Full stack developer building production web apps with Next.js, React, TypeScript and Node.js. Open to full-time roles.",
    url: absoluteUrl("/about"),
    siteName: "Nikhil Chavan Portfolio",
    type: "profile",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Nikhil Chavan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Nikhil Chavan",
    description:
      "Full stack developer building production web apps with Next.js, React, TypeScript and Node.js. Open to full-time roles.",
    images: ["/opengraph-image"],
  },
};

const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Tailwind CSS",
  "Prisma",
  "MongoDB",
  "MySQL",
  "Go",
  "Java",
];

export default function AboutPage() {
  const profileLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": absoluteUrl("/about#profile"),
    url: absoluteUrl("/about"),
    name: "About Nikhil Chavan",
    mainEntity: { "@id": `${siteUrl}/#person` },
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "About",
        item: absoluteUrl("/about"),
      },
    ],
  };

  return (
    <div className="px-4 py-16 md:px-2">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(profileLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbLd) }}
      />
      <article className="mx-auto w-full max-w-3xl">
        <p className="mb-2 font-semibold tracking-wide text-accent-text">
          ABOUT
        </p>
        <h1 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
          About Nikhil Chavan
        </h1>
        <p className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          {profile.availability}
        </p>

        <div className="space-y-6 leading-relaxed text-muted-foreground">
          <p>
            I&apos;m a full stack developer who builds and ships production web
            applications. Most of my work is in TypeScript: Next.js and React on
            the front end, Node.js on the server, with MongoDB or MySQL behind
            it.
          </p>
          <p>
            I care about the parts of a product that are easy to skip: server
            rendering, caching, accessibility, and page weight. The articles on
            this site come from that work, reverse engineering how coding agents
            and chat models actually operate, and rebuilding the ideas in small
            projects to see where they break.
          </p>
        </div>

        <h2 className="mb-4 mt-12 text-2xl font-bold text-foreground">
          What I work with
        </h2>
        <ul className="flex flex-wrap gap-2">
          {stack.map((item) => (
            <li
              key={item}
              className="rounded-full border border-border bg-background px-4 py-1.5 text-sm font-medium text-foreground"
            >
              {item}
            </li>
          ))}
        </ul>

        <h2 className="mb-4 mt-12 text-2xl font-bold text-foreground">
          Background
        </h2>
        <div className="divide-y divide-border">
          {experienceData.map((item) => (
            <div
              key={`${item.company}-${item.role}`}
              className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
            >
              <div>
                <h3 className="font-semibold text-foreground">{item.role}</h3>
                <p className="text-sm text-muted-foreground">{item.company}</p>
              </div>
              <p className="text-sm text-muted-foreground">{item.date}</p>
            </div>
          ))}
        </div>

        <h2 className="mb-4 mt-12 text-2xl font-bold text-foreground">
          Elsewhere
        </h2>
        <ul className="flex flex-wrap gap-6 text-foreground">
          <li>
            <a
              href="https://github.com/nikhil3113"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-border underline-offset-4 transition-colors hover:text-accent-text"
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/nikchavan"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-border underline-offset-4 transition-colors hover:text-accent-text"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href="mailto:chavann717@gmail.com"
              className="underline decoration-border underline-offset-4 transition-colors hover:text-accent-text"
            >
              Email
            </a>
          </li>
        </ul>

        <p className="mt-12 text-muted-foreground">
          See what I&apos;ve built on{" "}
          <Link
            href="/projects"
            className="underline decoration-border underline-offset-4 transition-colors hover:text-accent-text"
          >
            the projects page
          </Link>
          , or read{" "}
          <Link
            href="/blogs"
            className="underline decoration-border underline-offset-4 transition-colors hover:text-accent-text"
          >
            the blog
          </Link>
          .
        </p>

        <div className="mt-12 rounded-2xl border border-border bg-card p-6">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            For recruiters
          </p>
          <h2 className="mt-2 text-xl font-bold text-foreground">
            Hiring a full stack developer?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            I&apos;m open to full-time roles. Send the role details and
            I&apos;ll reply within 24 hours.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <TrackedAnchor
              href={emailHref}
              event="email_clicked"
              eventProperties={{ source: "about" }}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Mail className="h-4 w-4" />
              Email me
            </TrackedAnchor>
            <TrackedAnchor
              href={profile.resumePath}
              download={profile.resumeFileName}
              event="resume_downloaded"
              eventProperties={{ source: "about" }}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-background px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-accent-text"
            >
              <Download className="h-4 w-4" />
              Download resume
            </TrackedAnchor>
            <TrackedAnchor
              href={profile.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              event="booking_clicked"
              eventProperties={{ source: "about" }}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-background px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-accent-text"
            >
              <Calendar className="h-4 w-4" />
              Book a call
            </TrackedAnchor>
          </div>
        </div>
      </article>
    </div>
  );
}
