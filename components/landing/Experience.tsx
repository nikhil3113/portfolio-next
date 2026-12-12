import { Download } from "lucide-react";
import { TrackedAnchor } from "@/components/TrackedAnchor";
import { experienceData } from "@/lib/experience";
import { profile } from "@/lib/profile";

function CompanyMark({ company }: { company: string }) {
  return (
    <span
      aria-hidden="true"
      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-muted font-mono text-xs font-semibold uppercase text-foreground"
    >
      {company.charAt(0)}
    </span>
  );
}

export function Experience() {
  return (
    <section className="py-0">
      <div className="mx-auto w-full max-w-container">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-2 font-semibold tracking-wide text-accent-text">
            MY JOURNEY
          </p>
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Professional Experience
          </h2>
          <p className="text-muted-foreground max-sm:px-5">
            A look at the teams and roles that have shaped my professional
            journey.
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          {experienceData.map((item) => (
            <article
              key={`${item.company}-${item.role}`}
              className="border-b border-border py-6 last:border-b-0 sm:py-8"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                <div className="flex min-w-0 gap-4">
                  <CompanyMark company={item.company} />

                  <div>
                    <h3 className="text-xl font-bold">
                      {item.website ? (
                        <a
                          href={item.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transition-colors hover:text-accent-text"
                        >
                          {item.company}
                        </a>
                      ) : (
                        item.company
                      )}
                    </h3>
                    <p className="mt-1 font-medium text-accent-text">
                      {item.role}
                    </p>
                  </div>
                </div>

                <p className="text-sm font-medium text-muted-foreground sm:order-2 sm:pt-2 sm:text-right">
                  {item.date}
                </p>
              </div>

              {item.summary ? (
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:pl-10">
                  {item.summary}
                </p>
              ) : null}

              {item.highlights?.length ? (
                <ul className="mt-3 space-y-1.5 sm:pl-10">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-2 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary"
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <TrackedAnchor
            href={profile.resumePath}
            download={profile.resumeFileName}
            event="resume_downloaded"
            eventProperties={{ source: "experience" }}
            className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-accent-text"
          >
            <Download className="h-4 w-4" />
            Download full resume
          </TrackedAnchor>
        </div>
      </div>
    </section>
  );
}
