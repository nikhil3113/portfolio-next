import type { ReactNode } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Calendar, Download, Github, Linkedin, Mail } from "lucide-react";
import { BlogCard } from "@/components/blog/BlogCard";
import { ContactForm } from "@/components/landing/Contact";
import { CopyEmail } from "@/components/landing/CopyEmail";
import { Experience } from "@/components/landing/Experience";
import { Hero } from "@/components/landing/Hero";
import { FeaturedProjectCard } from "@/components/project/FeaturedProjectCard";
import { Skills } from "@/components/landing/Skills";
import { TrackedAnchor } from "@/components/TrackedAnchor";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { getLatestBlogs } from "@/lib/action/blogs";
import { getProjects } from "@/lib/action/projects";
import { emailHref, profile } from "@/lib/profile";
import { Project } from "@/types/projects";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: absoluteUrl("/"),
  },
};

const secondaryActionClass =
  "inline-flex items-center justify-center gap-2 rounded-md border border-border bg-background px-3 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-accent-text";

function GlanceRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="shrink-0 text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium text-foreground">{children}</dd>
    </div>
  );
}

export default async function Home() {
  const [project, blogs] = await Promise.all([getProjects(), getLatestBlogs()]);
  return (
    <div>
      <Hero />

      <section className="mx-auto w-full max-w-container px-gutter py-section-mobile md:py-section-desktop">
        <div className="space-y-section-mobile md:space-y-section-desktop">
          {/* Work */}
          <div id="projects">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="text-accent-text font-semibold mb-2 tracking-wide">
              Proof Of Work
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Projects</h2>
            <p className="text-muted-foreground max-sm:px-5">
              Explore a selection of my projects that showcase my technical
              skills and problem-solving abilities.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 p-0 lg:grid-cols-2">
            {project.slice(0, 2).map((items: Project) => (
              <FeaturedProjectCard
                key={items.id}
                title={items.title}
                description={items.description}
                image={items.image}
                tags={items.tags}
                siteLink={items.siteLink}
                githubLink={items.githubLink}
              />
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <Link href="/projects" prefetch={true}>
              <InteractiveHoverButton text="More" />
            </Link>
          </div>
        </div>

          <div id="experience">
            <Experience />
          </div>

          {/* Skills */}
          <div id="skills">
            <Skills />
          </div>

          {blogs.length > 0 && (
            <div id="blogs">
              <div className="mx-auto mb-12 max-w-3xl text-center">
                <p className="text-accent-text font-semibold mb-2 tracking-wide">
                  LATEST WRITING
                </p>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Blogs</h2>
                <p className="text-muted-foreground max-sm:px-5">
                  Articles on web development, tools, and lessons learned from
                  building real projects.
                </p>
              </div>
              <BlogCard blogs={blogs} />
              <div className="mt-8 flex justify-center">
                <Link href="/blogs" prefetch={true}>
                  <InteractiveHoverButton text="More" />
                </Link>
              </div>
            </div>
          )}

          <div id="contact">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <p className="text-accent-text font-semibold mb-2 tracking-wide">
                FOR RECRUITERS
              </p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Hiring? Let&apos;s talk.
              </h2>
              <p className="text-muted-foreground max-sm:px-5">
                Tell me about the role, the team, and the timeline. I reply
                within 24 hours — or reach me directly.
              </p>
            </div>

            <div className="mx-auto grid max-w-4xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <ContactForm compact />

              <div className="flex flex-col gap-6">
                <div className="rounded-2xl border border-border bg-card p-6">
                  <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    Direct line
                  </p>
                  <div className="mt-4 space-y-3">
                    <CopyEmail />
                    <TrackedAnchor
                      href={profile.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      event="booking_clicked"
                      eventProperties={{ source: "contact" }}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                      <Calendar className="h-4 w-4" />
                      Book a 15-min call
                    </TrackedAnchor>
                    <div className="grid grid-cols-2 gap-2">
                      <TrackedAnchor
                        href={emailHref}
                        event="email_clicked"
                        eventProperties={{ source: "contact" }}
                        className={secondaryActionClass}
                      >
                        <Mail className="h-4 w-4" />
                        Email me
                      </TrackedAnchor>
                      <TrackedAnchor
                        href={profile.resumePath}
                        download={profile.resumeFileName}
                        event="resume_downloaded"
                        eventProperties={{ source: "contact" }}
                        className={secondaryActionClass}
                      >
                        <Download className="h-4 w-4" />
                        Resume
                      </TrackedAnchor>
                      <a
                        href={profile.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={secondaryActionClass}
                      >
                        <Linkedin className="h-4 w-4" />
                        LinkedIn
                      </a>
                      <a
                        href={profile.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={secondaryActionClass}
                      >
                        <Github className="h-4 w-4" />
                        GitHub
                      </a>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-card p-6">
                  <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    At a glance
                  </p>
                  <dl className="mt-4 space-y-3 text-sm">
                    <GlanceRow label="Availability">
                      {profile.availability}
                    </GlanceRow>
                    <GlanceRow label="Experience">{profile.experience}</GlanceRow>
                    <GlanceRow label="Work mode">
                      {profile.workPreference}
                    </GlanceRow>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
