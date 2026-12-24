import { volunteerBenefits, volunteerRoles } from "@/data/opportunities";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { CurvedTransition } from "@/components/ui/CurvedTransition";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Volunteer Opportunities & Open Adverts",
  description:
    "Join Human-Centred Net Zero & Sustainability Solutions Ltd. as a volunteer. We are recruiting volunteers in Project Writing and Development of AI Models.",
  path: "/opportunities",
});

export default function OpportunitiesPage() {
  return (
    <>
      {/* Hero Banner */}
      <SectionWrapper className="relative overflow-hidden bg-forest-gradient pt-16 pb-20 text-white md:pt-24 md:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-warm/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-olive-light/20 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-warm-light backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-warm-light animate-pulse" />
            Now Hiring Volunteers
          </span>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Volunteer With HUNEZ &amp; Help Shape Practical Net Zero Action
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            We are inviting passionate, talented volunteers to join{" "}
            {siteConfig.fullName} in two key areas:{" "}
            <strong className="text-white">Project Writing</strong> and{" "}
            <strong className="text-white">Development of AI Models</strong>.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              href="#open-roles"
              variant="warm"
              className="w-full sm:w-auto shadow-lg shadow-warm/25"
            >
              View Open Roles
            </Button>
            <Button
              href="/contact?intent=volunteer"
              variant="outline"
              className="w-full border-white/80 bg-transparent text-white hover:bg-white hover:text-forest sm:w-auto"
            >
              Apply Now
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-white/15 pt-6 text-xs font-medium text-white/80">
            <span>Remote &amp; Flexible</span>
            <span aria-hidden="true">•</span>
            <span>Part-Time Commitment</span>
            <span aria-hidden="true">•</span>
            <span>Interdisciplinary Team</span>
            <span aria-hidden="true">•</span>
            <span>Open Globally</span>
          </div>
        </div>
      </SectionWrapper>

      {/* Open Roles Section */}
      <CurvedTransition fillColor="#F5F2EB" variant="smooth-curve" />
      <SectionWrapper id="open-roles" className="pt-12 pb-20">
        <SectionHeading
          title="Current Volunteer Adverts"
          subtitle="Explore our two open volunteer opportunities below. Select a role to apply directly through our contact form or email your CV and a short note of interest."
          align="center"
        />

        <div className="mx-auto mt-12 grid max-w-6xl gap-8 lg:grid-cols-2">
          {volunteerRoles.map((role, index) => (
            <article
              key={role.id}
              id={role.id}
              className="flex flex-col rounded-[2rem] border border-olive/20 bg-white p-7 shadow-executive transition-all duration-300 hover:-translate-y-1 hover:border-forest/30 hover:shadow-xl sm:p-9"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-forest/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest">
                  {role.category}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-warm/15 px-3 py-1 text-xs font-bold text-warm">
                  <span className="h-1.5 w-1.5 rounded-full bg-warm" />
                  {role.badge}
                </span>
              </div>

              <div className="mt-5 flex items-start gap-4">
                <div
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-forest text-white shadow-md"
                >
                  {index === 0 ? (
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.75}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zM19.5 7.125L16.862 4.487M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.75}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75v10.5a2.25 2.25 0 002.25 2.25zm.75-12h9v9h-9v-9z"
                      />
                    </svg>
                  )}
                </div>
                <div>
                  <h2 className="font-heading text-2xl font-extrabold text-forest">
                    {role.title}
                  </h2>
                  <p className="mt-1 text-xs font-semibold text-charcoal/65">
                    {role.type} • {role.location} • {role.commitment}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-charcoal/80">
                {role.summary}
              </p>

              <div className="mt-6 space-y-5 border-t border-forest/10 pt-5 text-sm">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-forest">
                    Key Responsibilities
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-charcoal/80">
                    {role.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-1 text-forest font-bold">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-forest">
                    What We&apos;re Looking For
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-charcoal/80">
                    {role.requirements.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-warm" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-forest">
                    What You&apos;ll Gain
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-charcoal/80">
                    {role.whatYouGain.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-1 text-olive font-bold">★</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 pt-2 sm:flex-row">
                <Button
                  href={`/contact?intent=volunteer&topic=${encodeURIComponent(role.title)}`}
                  variant="warm"
                  className="flex-1"
                >
                  Apply for This Role →
                </Button>
                <a
                  href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(`Volunteer Application: ${role.title}`)}`}
                  className="inline-flex items-center justify-center rounded-full border-2 border-forest/20 px-5 py-3 text-sm font-bold text-forest transition-colors hover:border-forest hover:bg-forest/5"
                >
                  Email Directly
                </a>
              </div>
            </article>
          ))}
        </div>
      </SectionWrapper>

      {/* Why Volunteer Section */}
      <CurvedTransition fillColor="#E8EFE5" variant="wave" />
      <SectionWrapper variant="muted" className="py-16 md:py-20">
        <SectionHeading
          title="Why Volunteer With Us?"
          subtitle="Be part of a practical, human-centred consultancy bridging environmental science, technology, and real-world SME action."
          align="center"
        />

        <div className="mx-auto mt-10 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {volunteerBenefits.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-3xl border border-forest/10 bg-white p-6 shadow-sm"
            >
              <div className="mb-3 h-2 w-10 rounded-full bg-gradient-to-r from-forest to-warm" />
              <h3 className="text-base font-bold text-forest">{benefit.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* How to Apply Banner */}
      <SectionWrapper className="py-16 md:py-20">
        <div className="mx-auto max-w-4xl rounded-[2.5rem] bg-forest p-8 text-white shadow-2xl sm:p-12">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl space-y-3">
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-warm-light">
                How to Apply
              </span>
              <h2 className="font-heading text-2xl font-extrabold sm:text-3xl">
                Ready to Contribute Your Skills?
              </h2>
              <p className="text-sm leading-relaxed text-white/85 sm:text-base">
                Send us a brief introduction mentioning which role interests you
                (<strong className="text-white">Project Writing</strong> or{" "}
                <strong className="text-white">Development of AI Models</strong>
                ), your background or relevant links (e.g. portfolio, writing
                samples, or GitHub), and your typical availability.
              </p>
              <p className="text-xs text-white/70">
                Or email directly:{" "}
                <a
                  href={`mailto:${siteConfig.email}?subject=Volunteer%20Application`}
                  className="font-bold text-warm-light underline underline-offset-2 hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </p>
            </div>
            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto">
              <Button
                href="/contact?intent=volunteer"
                variant="warm"
                className="w-full sm:w-auto shadow-lg shadow-warm/25"
              >
                Submit Application →
              </Button>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}

