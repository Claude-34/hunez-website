import Link from "next/link";
import { volunteerBenefits, volunteerRoles } from "@/data/opportunities";
import { siteConfig } from "@/data/site";
import { VolunteerRoleCards } from "@/components/opportunities/VolunteerRoleCards";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { CurvedTransition } from "@/components/ui/CurvedTransition";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Volunteer Opportunities & Open Adverts",
  description:
    "Join Human-Centred Net Zero & Sustainability Solutions Ltd. as a volunteer across Project Development & Grant Writing, AI & ML, Software Development, Data Science, Carbon Accounting Research, and Human Resources.",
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
            Now Hiring Volunteers • 6 Open Areas
          </span>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Volunteer With HUNEZ &amp; Help Shape Practical Net Zero Action
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            We are inviting passionate, talented volunteers to join{" "}
            {siteConfig.fullName} across six key areas spanning{" "}
            <strong className="text-white">
              grant writing, AI &amp; ML, software development, data science,
              carbon accounting research, and human resources
            </strong>
            .
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              href="#open-roles"
              variant="warm"
              className="w-full sm:w-auto shadow-lg shadow-warm/25"
            >
              Explore All 6 Roles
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

      {/* Volunteering Areas Summary Table */}
      <CurvedTransition fillColor="#F5F2EB" variant="smooth-curve" />
      <SectionWrapper className="pt-12 pb-8">
        <SectionHeading
          title="Volunteering Areas at a Glance"
          subtitle="A quick overview of our six open volunteering areas, their potential activities, and current recruitment priority. Click any area to jump straight to its role card."
          align="center"
        />

        <div className="mx-auto mt-10 max-w-6xl overflow-hidden rounded-3xl border border-olive/20 bg-white shadow-executive">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-forest text-white">
                <tr>
                  <th className="w-16 px-5 py-4 text-xs font-bold uppercase tracking-wider">
                    No.
                  </th>
                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider">
                    Volunteering Area
                  </th>
                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider">
                    Potential Activities
                  </th>
                  <th className="w-36 px-5 py-4 text-xs font-bold uppercase tracking-wider">
                    Priority
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-forest/10">
                {volunteerRoles.map((role) => (
                  <tr
                    key={role.id}
                    className="transition-colors hover:bg-sage/40"
                  >
                    <td className="px-5 py-4 font-bold text-forest">
                      {role.number}
                    </td>
                    <td className="px-5 py-4 font-bold text-forest">
                      <Link
                        href={`#${role.id}`}
                        className="underline-offset-2 hover:text-warm hover:underline"
                      >
                        {role.title}
                      </Link>
                    </td>
                    <td className="px-5 py-4 text-charcoal/80">
                      {role.potentialActivities}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={
                          role.priority === "Very high"
                            ? "inline-flex items-center gap-1.5 rounded-full bg-warm/15 px-3 py-1 text-xs font-bold text-warm whitespace-nowrap"
                            : "inline-flex items-center gap-1.5 rounded-full bg-forest/10 px-3 py-1 text-xs font-bold text-forest whitespace-nowrap"
                        }
                      >
                        <span
                          className={
                            role.priority === "Very high"
                              ? "h-1.5 w-1.5 rounded-full bg-warm"
                              : "h-1.5 w-1.5 rounded-full bg-forest"
                          }
                        />
                        {role.priority}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SectionWrapper>

      {/* Compact Expandable Role Cards Section */}
      <SectionWrapper id="open-roles" className="pt-10 pb-20">
        <SectionHeading
          title="Detailed Volunteer Role Adverts"
          subtitle="Click View Details on any role to expand its full responsibilities, requirements, and benefits, or apply directly."
          align="center"
        />

        <VolunteerRoleCards roles={volunteerRoles} />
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
                Send us a brief introduction mentioning which volunteering area
                interests you, your background or relevant links (e.g.
                portfolio, writing samples, or GitHub), and your typical
                availability.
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
