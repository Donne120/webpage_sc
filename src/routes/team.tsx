import { createFileRoute } from "@tanstack/react-router";
import teamAndrew  from "@/assets/Andrew.jpg";
import teamNgum    from "@/assets/Ngum.png";
import teamMarvin  from "@/assets/02.-marvin (1).jpg";
import teamNuake   from "@/assets/Nuake.jpg";
import teamDeborah from "@/assets/Deborah.jpg";
import teamGilbert from "@/assets/Gilbert.jpg";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Team — Student Companion AI" },
      { name: "description", content: "Meet the people building Student Companion AI." },
    ],
  }),
  component: Team,
});

const TEAM = [
  {
    name: "Andrew Steven Boima",
    role: "Founder & Project Lead",
    meta: "BSc (Hons) Entrepreneurial Leadership",
    blurb: "Vision, partnerships & overall strategy across all phases.",
    photo: teamAndrew,
    pos: "center 15%",
  },
  {
    name: "Dieudonne Ngum",
    role: "Technical Development Lead",
    meta: "BSc (Hons) Software Engineering",
    blurb: "AI model development, system integration & platform maintenance.",
    photo: teamNgum,
    pos: "center top",
  },
  {
    name: "Marvin Mayonga Ogore",
    role: "Technical Supervisory Coach",
    meta: "Machine Learning Coach",
    blurb: "Strategic oversight, academic alignment & quality assurance.",
    photo: teamMarvin,
    pos: "center top",
  },
  {
    name: "Nuake Justice Tsekpo Jr",
    role: "Growth & Insights Lead",
    meta: "BSc (Hons) International Business & Trade · ALU, Rwanda",
    blurb: "Drives market research and data collection.",
    photo: teamNuake,
    pos: "center 30%",
  },
  {
    name: "Deborah Isimibi",
    role: "Voice & Experience Assistant",
    meta: "BSc (Hons) Entrepreneurial Leadership · ALU, Rwanda",
    blurb: "Voices Student Companion's AI audio and voice persona.",
    photo: teamDeborah,
    pos: "center top",
  },
  {
    name: "Gilbert Muramirabagabo",
    role: "Cloud Architecture, Software Engineering & Cybersecurity Support",
    meta: "BSc (Hons) Software Engineering · ALU, Rwanda",
    blurb: "Cloud Architecture Engineer & Cybersecurity Support.",
    photo: teamGilbert,
    pos: "center top",
  },
];

function Team() {
  return (
    <main className="pt-24">
      {/* Header */}
      <section className="imigongo-watermark border-b-[1.5px] border-foreground">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
          <div className="max-w-2xl">
          <p className="section-label mb-3">Meet the Team</p>
          <h1 className="text-[clamp(2.25rem,4.4vw,3.4rem)] leading-[1.1] text-foreground">
            Meet the team.
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-soft">
            Meet the team working on bridging the information and opportunity gap
            between students and their learning institutions.
          </p>
        </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">

        {/* Team grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((m) => (
            <div
              key={m.name}
              className="overflow-hidden rounded-xl border border-border bg-card"
            >
              <div className="aspect-[4/5] overflow-hidden" style={{ backgroundColor: "var(--sand-deep)" }}>
                <img
                  src={m.photo}
                  alt={m.name}
                  className="h-full w-full object-cover"
                  style={{ objectPosition: m.pos }}
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <p className="text-lg font-semibold leading-snug text-foreground">{m.name}</p>
                <p className="mt-1 text-sm font-medium" style={{ color: "var(--terracotta)" }}>
                  {m.role}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{m.meta}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">{m.blurb}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
