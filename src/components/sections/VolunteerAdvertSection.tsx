import Image from "next/image";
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
          {/* Flyer Preview */}
          <div className="mx-auto w-full max-w-[300px] lg:col-span-4 lg:max-w-none">
            <Link
              href="/opportunities#pioneer-group"
              className="group block overflow-hidden rounded-2xl border-4 border-white/90 bg-white shadow-2xl transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.01]"
            >
              <Image
                src="/images/volunteer-hiring-flyer.jpg"
                alt="Join Our Pioneer Group - HUNEZ volunteer hiring flyer"
                width={1254}
                height={1254}
                className="h-auto w-full object-contain"
                sizes="(max-width: 1024px) 300px, 340px"
              />
            </Link>
          </div>

          {/* Copy + Compact Role Links */}
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-warm-light backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-warm-light animate-pulse" />
              Volunteer Recruitment Open • Pioneer Group
            </span>
            <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Join HUNEZ: Build Your Future While Building a Sustainable World
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
              Be part of building an emerging UK-based sustainability company
              from its foundational stages. Gain practical experience,
              collaborate across disciplines, and receive a{" "}
              <strong className="text-white">formal attestation</strong>{" "}
              recognising your contribution.{" "}
              <em className="text-warm-light">
                Do not just prepare for the future. Be part of building it.
              </em>
            </p>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {volunteerRoles.map((role) => (
                <Link
                  key={role.id}
                  href={`/opportunities#${role.id}`}
                  className="group flex flex-col justify-between rounded-xl border border-white/20 bg-white/10 p-3.5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-warm-light/60 hover:bg-white/15"
                >
                  <div>
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-white/75">
                        #{role.number} • {role.category}
                      </span>
                      <span className="rounded-full bg-warm/30 px-1.5 py-0.5 text-[9px] font-bold text-warm-light">
                        {role.priority}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-xs font-bold leading-snug text-white transition-colors group-hover:text-warm-light sm:text-sm">
                      {role.title}
                    </h3>
                  </div>
                  <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold text-warm-light">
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

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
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
        </div>
      </div>
    </SectionWrapper>
  );
}
