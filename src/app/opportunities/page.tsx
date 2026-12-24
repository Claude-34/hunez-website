import Image from "next/image";
import { volunteerBenefits, volunteerRoles } from "@/data/opportunities";
import { siteConfig } from "@/data/site";
import { PioneerGroupMessage } from "@/components/opportunities/PioneerGroupMessage";
import { VolunteerRoleCards } from "@/components/opportunities/VolunteerRoleCards";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { CurvedTransition } from "@/components/ui/CurvedTransition";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Volunteer Opportunities & Open Adverts",
  description:
    "Join HUNEZ: Build Your Future While Building a Sustainable World. Explore volunteer opportunities with Human-Centred Net Zero & Sustainability Solutions Ltd.",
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
            Join Our Pioneer Group • Now Hiring Volunteers
          </span>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Join HUNEZ: Build Your Future While Building a Sustainable World
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Be part of shaping <strong className="text-white">{siteConfig.fullName}</strong>{" "}
            from its foundational stages—contributing real-world solutions across
            sustainability, AI, software, data science, carbon research, and
            human resources.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              href="#open-roles"
              variant="warm"
              className="w-full sm:w-auto shadow-lg shadow-warm/25"
            >
              Explore Open Roles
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
            <span>Formal Attestation Provided</span>
            <span aria-hidden="true">•</span>
            <span>UK &amp; International Applicants</span>
          </div>
        </div>
      </SectionWrapper>

      {/* Flyer & Pioneer Group Narrative Section */}
      <CurvedTransition fillColor="#F5F2EB" variant="smooth-curve" />
      <SectionWrapper id="pioneer-group" className="pt-12 pb-12">
        {/* Centered Large Hiring Flyer */}
        <div className="mx-auto max-w-3xl">
          <div className="overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-executive">
            <Image
              src="/images/volunteer-hiring-flyer.jpg"
              alt="Join Our Pioneer Group - HUNEZ volunteer hiring flyer"
              width={1254}
              height={1254}
              priority
              className="h-auto w-full object-contain"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <a
              href="/images/volunteer-hiring-flyer.jpg"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-forest/25 bg-white px-4 py-2 text-xs font-bold text-forest transition-colors hover:border-forest hover:bg-forest/5"
            >
              View Full-Size Flyer ↗
            </a>
            <a
              href="/images/volunteer-hiring-flyer.jpg"
              download="HUNEZ-Volunteer-Hiring-Flyer.jpg"
              className="inline-flex items-center gap-1.5 rounded-full border border-warm/30 bg-warm/10 px-4 py-2 text-xs font-bold text-warm transition-colors hover:bg-warm hover:text-white"
            >
              Download Flyer ↓
            </a>
          </div>
        </div>

        {/* Minimized Expandable About Our Pioneer Group Card Below the Flyer */}
        <PioneerGroupMessage />
      </SectionWrapper>

      {/* Compact Expandable Role Cards Section */}
      <SectionWrapper id="open-roles" className="pt-4 pb-20">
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
                availability. Your contribution will be formally recognised
                through an attestation acknowledging your involvement.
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
