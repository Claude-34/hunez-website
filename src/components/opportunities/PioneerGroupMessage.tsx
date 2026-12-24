"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function PioneerGroupMessage() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="mx-auto mt-8 max-w-3xl rounded-3xl border border-olive/20 bg-white p-6 shadow-executive sm:p-8">
      <div className="flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-forest/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest">
          About Our Pioneer Group
        </span>
        <h2 className="mt-3 font-heading text-xl font-extrabold leading-tight text-forest sm:text-2xl">
          Join HUNEZ: Build Your Future While Building a Sustainable World
        </h2>
        <p className="mt-2 max-w-2xl text-sm font-semibold italic text-warm">
          Do not just prepare for the future. Be part of building it.
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-forest/20 bg-white px-5 py-2.5 text-xs font-bold text-forest transition-colors hover:border-forest hover:bg-forest/5 sm:text-sm"
          >
            {isExpanded ? "Hide Message" : "Read Full Message"}
            <span
              aria-hidden="true"
              className={cn(
                "inline-block transition-transform duration-200",
                isExpanded && "rotate-180",
              )}
            >
              ▾
            </span>
          </button>
          <Button
            href="/contact?intent=volunteer"
            variant="warm"
            className="px-5 py-2.5 text-xs sm:text-sm"
          >
            Apply to Join →
          </Button>
        </div>
      </div>

      {isExpanded && (
        <div className="mt-6 space-y-4 border-t border-forest/10 pt-6 text-left text-sm leading-relaxed text-charcoal/85 sm:text-[15px]">
          <p>
            Volunteering with{" "}
            <strong className="font-semibold text-forest">
              Human-Centred Net Zero &amp; Sustainability Solutions (HUNEZ) Ltd
            </strong>{" "}
            is more than an opportunity to contribute your time and expertise—it
            is an opportunity to grow professionally, expand your network,
            transform ideas into practical solutions and become part of a
            pioneering initiative committed to addressing some of the most
            pressing environmental and technological challenges of our time.
          </p>

          <p>
            As a member of our pioneer group, you will have the opportunity to
            contribute to real-world projects, collaborate with multidisciplinary
            professionals, develop industry-relevant skills and gain practical
            experience across sustainability, artificial intelligence, data
            science, technological innovation and business development. Whether
            you are a student, recent graduate, researcher, early-career
            professional or an experienced individual seeking to make a
            meaningful contribution, HUNEZ provides a platform to put your
            knowledge into practice, explore new opportunities and strengthen
            your professional portfolio.
          </p>

          <p>
            What makes this opportunity particularly unique is the chance to
            contribute to the development of an emerging UK-based sustainability
            company from its foundational stages. Rather than simply joining an
            established system, you will have the opportunity to influence its
            direction, contribute innovative ideas, develop leadership
            capabilities and help shape solutions that support businesses in
            their transition towards net zero.
          </p>

          <p>
            We welcome passionate and ambitious individuals from the UK and
            across the world who believe in the power of collaboration,
            innovation and human-centred development. Your contribution will be
            formally recognised through an attestation acknowledging your
            involvement.
          </p>

          <blockquote className="rounded-2xl border-l-4 border-warm bg-sage/60 px-5 py-4 font-heading text-base font-bold italic text-forest sm:text-lg">
            Do not just prepare for the future. Be part of building it.
          </blockquote>

          <p>
            Together, we can turn knowledge into action, innovation into
            opportunity, and sustainability ambitions into measurable impact for
            people, businesses and the planet.
          </p>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-center">
            <Button href="/contact?intent=volunteer" variant="warm">
              Apply to Join Our Pioneer Group →
            </Button>
            <Button href="#open-roles" variant="outline">
              Browse Open Roles
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

