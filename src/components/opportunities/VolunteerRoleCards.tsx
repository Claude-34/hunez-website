"use client";

import { useEffect, useState } from "react";
import type { VolunteerRole } from "@/data/opportunities";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

function RoleIcon({ number }: { number: number }) {
  switch (number) {
    case 1:
      return (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zM19.5 7.125L16.862 4.487M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
        </svg>
      );
    case 2:
      return (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75v10.5a2.25 2.25 0 002.25 2.25zm.75-12h9v9h-9v-9z" />
        </svg>
      );
    case 3:
      return (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
        </svg>
      );
    case 4:
      return (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
        </svg>
      );
    case 5:
      return (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
        </svg>
      );
    default:
      return (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
        </svg>
      );
  }
}

interface VolunteerRoleCardsProps {
  roles: VolunteerRole[];
}

export function VolunteerRoleCards({ roles }: VolunteerRoleCardsProps) {
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

  useEffect(() => {
    const syncFromHash = () => {
      const hashId = window.location.hash.replace("#", "");
      if (hashId && roles.some((role) => role.id === hashId)) {
        setExpandedIds((prev) =>
          prev.includes(hashId) ? prev : [...prev, hashId],
        );
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [roles]);

  const toggleRole = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const allExpanded = expandedIds.length === roles.length;

  const toggleAll = () => {
    setExpandedIds(allExpanded ? [] : roles.map((role) => role.id));
  };

  return (
    <div className="mx-auto mt-8 max-w-6xl">
      <div className="mb-5 flex items-center justify-end">
        <button
          type="button"
          onClick={toggleAll}
          className="inline-flex items-center gap-1.5 rounded-full border border-forest/20 bg-white px-3.5 py-1.5 text-xs font-bold text-forest transition-colors hover:border-forest hover:bg-forest/5"
        >
          {allExpanded ? "Collapse All" : "Expand All"}
        </button>
      </div>

      <div className="grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
        {roles.map((role) => {
          const isExpanded = expandedIds.includes(role.id);

          return (
            <article
              key={role.id}
              id={role.id}
              className={cn(
                "flex scroll-mt-32 flex-col rounded-2xl border border-olive/20 bg-white p-5 shadow-sm transition-all duration-300 hover:border-forest/30 hover:shadow-md",
                isExpanded && "md:col-span-2 lg:col-span-2 shadow-executive",
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full bg-forest/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-forest">
                  #{role.number} • {role.category}
                </span>
                <span
                  className={
                    role.priority === "Very high"
                      ? "inline-flex items-center gap-1 rounded-full bg-warm/15 px-2.5 py-0.5 text-[11px] font-bold text-warm"
                      : "inline-flex items-center gap-1 rounded-full bg-olive/15 px-2.5 py-0.5 text-[11px] font-bold text-forest"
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
              </div>

              <div className="mt-3.5 flex items-start gap-3">
                <div
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest text-white shadow-sm"
                >
                  <RoleIcon number={role.number} />
                </div>
                <div className="min-w-0">
                  <h2 className="font-heading text-base font-extrabold leading-snug text-forest sm:text-lg">
                    {role.title}
                  </h2>
                  <p className="mt-0.5 text-[11px] font-medium text-charcoal/60">
                    {role.location} • {role.commitment}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-charcoal/80">
                {role.potentialActivities}
              </p>

              {isExpanded && (
                <div className="mt-4 space-y-4 border-t border-forest/10 pt-4 text-xs leading-relaxed sm:text-sm">
                  <p className="text-charcoal/85">{role.summary}</p>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <h3 className="text-[11px] font-bold uppercase tracking-wider text-forest">
                        Key Responsibilities
                      </h3>
                      <ul className="mt-2 space-y-1.5 text-charcoal/80">
                        {role.responsibilities.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-0.5 font-bold text-forest">
                              ✓
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-[11px] font-bold uppercase tracking-wider text-forest">
                        What We&apos;re Looking For
                      </h3>
                      <ul className="mt-2 space-y-1.5 text-charcoal/80">
                        {role.requirements.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-warm" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-[11px] font-bold uppercase tracking-wider text-forest">
                      What You&apos;ll Gain
                    </h3>
                    <ul className="mt-2 grid gap-1.5 text-charcoal/80 sm:grid-cols-2">
                      {role.whatYouGain.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-0.5 font-bold text-olive">★</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-forest/10 pt-3.5">
                <button
                  type="button"
                  onClick={() => toggleRole(role.id)}
                  aria-expanded={isExpanded}
                  className="inline-flex items-center gap-1 rounded-full border border-forest/20 px-3 py-1.5 text-xs font-bold text-forest transition-colors hover:border-forest hover:bg-forest/5"
                >
                  {isExpanded ? "Hide Details" : "View Details"}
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
                  href={`/contact?intent=volunteer&topic=${encodeURIComponent(role.title)}`}
                  variant="warm"
                  className="ml-auto px-4 py-1.5 text-xs"
                >
                  Apply →
                </Button>

                {isExpanded && (
                  <a
                    href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(`Volunteer Application: ${role.title}`)}`}
                    className="inline-flex items-center justify-center rounded-full border border-forest/20 px-3.5 py-1.5 text-xs font-bold text-forest transition-colors hover:border-forest hover:bg-forest/5"
                  >
                    Email Directly
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

