import { Suspense } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Calendar,
  Clock,
  Download,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { TrackedAnchor } from "@/components/TrackedAnchor";
import {
  ContributionGraph,
  ContributionGraphSkeleton,
} from "@/components/landing/ContributionGraph";
import { emailHref, profile } from "@/lib/profile";

export function Hero() {
  return (
    <section className="px-gutter pb-16 pt-8 md:pb-24 md:pt-14">
      <div className="mx-auto grid w-full max-w-[80rem] items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {profile.availability}
            </span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-foreground md:text-5xl xl:text-6xl">
            {profile.name}
            <span className="mt-2 block text-accent-text">{profile.role}</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-balance text-base leading-relaxed text-muted-foreground md:text-lg lg:mx-0">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start">
            <TrackedAnchor
              href={emailHref}
              event="email_clicked"
              eventProperties={{ source: "hero" }}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Discuss a role
              <ArrowRight className="h-4 w-4" />
            </TrackedAnchor>
            <TrackedAnchor
              href={profile.resumePath}
              download={profile.resumeFileName}
              event="resume_downloaded"
              eventProperties={{ source: "hero" }}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-accent-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Download className="h-4 w-4" />
              Download resume
            </TrackedAnchor>
          </div>

          <div className="mt-4 flex justify-center lg:justify-start">
            <TrackedAnchor
              href={profile.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              event="booking_clicked"
              eventProperties={{ source: "hero" }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-text hover:underline"
            >
              <Calendar className="h-4 w-4" />
              Prefer a call? Book 30 minutes
              <ArrowUpRight className="h-3.5 w-3.5" />
            </TrackedAnchor>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground lg:justify-start">
            <span className="inline-flex items-center gap-1.5">
              <Briefcase className="h-3.5 w-3.5" />
              {profile.experience} experience
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {profile.responseTime}
            </span>
          </div>

          <div className="mt-7 flex items-center justify-center gap-2 lg:justify-start">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <TrackedAnchor
              href={emailHref}
              event="email_clicked"
              eventProperties={{ source: "hero" }}
              aria-label="Send an email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
            >
              <Mail className="h-4 w-4" />
            </TrackedAnchor>
          </div>
        </div>

        <div className="lg:self-center">
          <Suspense fallback={<ContributionGraphSkeleton />}>
            <ContributionGraph />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
