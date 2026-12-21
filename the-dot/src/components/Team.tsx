"use client";

import { TeamShowcase } from "./TeamShowcase";

export function Team() {
  return (
    <section
      id="team"
      className="
        relative
        min-h-[100svh]
        w-full
        bg-white
        px-4
        md:px-8
        lg:h-[100svh]
        lg:overflow-hidden
      "
    >
      <TeamShowcase />
    </section>
  );
}
