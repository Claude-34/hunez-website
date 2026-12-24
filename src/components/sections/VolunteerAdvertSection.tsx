import Link from "next/link";
import { volunteerRoles } from "@/data/opportunities";
import { Button } from "@/components/ui/Button";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

export function VolunteerAdvertSection() {
  return (
    <SectionWrapper className="py-12 md:py-16">
      <div className="relative overflow-hidden rounded-[2.25rem] bg-forest-gradient p-7 text-white shadow-executive sm:p-10 lg:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-warm/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-12 h-64 w-64 rounded-full bg-olive-light/20 blur-3xl"
        />

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-warm-light backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-warm-light animate-pulse" />
              Volunteer Recruitment Open
            </span>
            <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
              We&apos;re Hiring Volunteers to Join Our Mission
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
              Gain hands-on experience in practical sustainability and climate
              innovation. We are currently welcoming volunteers across{" "}
              <strong className="text-white">6 open areas</strong> spanning
              grant writing, AI &amp; ML, software development, data science,
              carbon accounting research, and human resources.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Button
                href="/opportunities"
                variant="warm"
                className="w-full sm:w-auto shadow-lg shadow-warm/25"
              >
                View Full Advert &amp; Apply →
              </Button>
              <Button
                href="/contact?intent=volunteer"
                variant="outline"
                className="w-full border-white/80 bg-transparent text-white hover:bg-white hover:text-forest sm:w-auto"
              >
                Get in Touch
              </Button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {volunteerRoles.map((role) => (
              <Link
                key={role.id}
                href={`/opportunities#${role.id}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-warm-light/60 hover:bg-white/15"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-block rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white/90">
                      #{role.number} • {role.category}
                    </span>
                    <span
                      className={
                        role.priority === "Very high"
                          ? "rounded-full bg-warm/30 px-2 py-0.5 text-[10px] font-bold text-warm-light"
                          : "rounded-full bg-olive-light/25 px-2 py-0.5 text-[10px] font-bold text-white/90"
                      }
                    >
                      {role.priority}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-sm font-bold leading-snug text-white transition-colors group-hover:text-warm-light sm:text-[15px]">
                    {role.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-white/75">
                    {role.potentialActivities}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-warm-light">
                  See details
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
