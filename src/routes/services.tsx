import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { COMPANION_URL, SERVICES } from "@/lib/constants";
import demoVideo from "@/assets/platform-demo.mp4";
import demoPoster from "@/assets/platform-demo-poster.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Products & Services — Student Companion AI" },
      { name: "description", content: "The AI Support Platform, Pathfinder, Career Services, the Resume Builder, free courses, and housing and travel support: how Student Companion AI helps students from their first question to their first job." },
    ],
  }),
  component: Services,
});

const svg = (children: ReactNode) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--paper)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const MORE = [
  {
    anchor: "pathfinder",
    title: "Pathfinder",
    accent: true,
    icon: svg(<><circle cx="12" cy="12" r="10" /><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36z" /></>),
    body:
      "Helps high school students find the universities and programmes that match their skills and learning profile, free and with no account needed.",
    points: [
      "Six short questions about subjects, strengths and plans",
      "Programmes and universities across Africa, with accreditation checks",
      "Students can ask a real adviser, and the universities they choose, for help",
    ],
    links: [{ label: "Start Pathfinder", href: `${COMPANION_URL}/pathfinder` }],
  },
  {
    anchor: "resume-builder",
    title: "Resume Builder",
    accent: true,
    icon: svg(<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /><path d="M8 13h8" /><path d="M8 17h5" /></>),
    body:
      "Turns a student's CV into a clean, professional one. Upload the CV you have or fill in the form, check every detail, preview it and download it as a PDF.",
    points: [
      "Upload a PDF or Word CV and the form fills itself in",
      "Improve makes a point clearer without adding facts",
      "Free to build and preview; a 30-day CV pass (RWF 1,000) to download the PDF",
    ],
    links: [{ label: "Build your CV", href: "https://career.studentcompanionai.rw/resume.html" }],
  },
  {
    anchor: "courses",
    title: "Free Courses",
    accent: false,
    icon: svg(<><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></>),
    body: "Short, practical courses that build the skills students need for study and for work.",
    points: [
      "Self-paced lessons, free to take",
      "Practical digital and career skills",
      "Alongside the opportunities on the career site",
    ],
    links: [{ label: "See the courses", href: "https://career.studentcompanionai.rw/courses.html" }],
  },
  {
    anchor: "student-services",
    title: "Housing & Travel",
    accent: false,
    icon: svg(<><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="M9 22V12h6v10" /></>),
    body:
      "Practical help beyond the classroom, from members of the Student Companion AI team.",
    points: [
      "KigaliHouz: finding a place to live in Kigali",
      "Itike: travel and getting around (Android app)",
    ],
    links: [
      { label: "KigaliHouz", href: "https://www.kigalihouz.com" },
      { label: "Itike", href: "https://play.google.com/store/apps/details?id=rw.itike.app" },
    ],
  },
];

function Services() {
  return (
    <main className="pt-24">
      {/* Header */}
      <section className="imigongo-watermark border-b-[1.5px] border-foreground">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
          <div className="max-w-2xl">
          <p className="section-label mb-3">Products &amp; Services</p>
          <h1 className="text-[clamp(2.25rem,4.4vw,3.4rem)] leading-[1.1] text-foreground">
            Support from the first question to the first job.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft">
            One student support platform: answers about university life, help choosing the right
            university, opportunities and skills for work, and practical help with housing and travel.
          </p>
          <nav aria-label="Our services" className="mt-8 flex flex-wrap gap-2">
            {SERVICES.map((s) => (
              <Link
                key={s.anchor}
                to="/services"
                hash={s.anchor}
                className="rounded-full border border-border px-4 py-2 text-sm text-ink-soft transition-colors hover:border-foreground hover:text-foreground"
              >
                {s.label}
              </Link>
            ))}
          </nav>
        </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-2 mb-16">

          {/* Career Services */}
          <div id="career-services" className="scroll-mt-28 flex flex-col rounded-2xl border border-border bg-card p-8 lg:p-10">
            <div
              className="mb-7 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl"
              style={{ backgroundColor: "var(--ink)" }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--paper)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="7" width="20" height="14" rx="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
              </svg>
            </div>
            <h2 className="font-display text-2xl text-foreground mb-3">Career Services</h2>
            <p className="text-sm leading-relaxed text-ink-soft mb-8">
              We curate opportunities from trusted sources across Africa and globally —
              helping African undergraduate students and recent graduates find
              opportunities that actually match their level. Students can turn their CV into a
              professional one with the Resume Builder.
            </p>
            <ul className="mt-auto space-y-3">
              {[
                "Internships, jobs, fellowships, scholarships, and competitions discovery",
                "CV checker and opportunity matching",
                "Cover letter guidance",
                "Alumni network insights",
                "Career pathway planning",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink-soft">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full" style={{ backgroundColor: "var(--terracotta)" }} />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 pt-6 border-t border-border">
              <a
                href="https://career.studentcompanionai.rw"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all hover:gap-3"
                style={{ backgroundColor: "var(--ink)", color: "var(--paper)" }}
              >
                Browse Opportunities <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Support Platform */}
          <div
            id="support-platform"
            className="scroll-mt-28 flex flex-col rounded-2xl border p-8 lg:p-10 md:order-first"
            style={{ backgroundColor: "var(--ink)", borderColor: "var(--ink)", color: "var(--paper)" }}
          >
            <div
              className="mb-7 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl"
              style={{ backgroundColor: "var(--terracotta)" }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--paper)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <h2 className="font-display text-2xl text-paper mb-3">AI Support Platform</h2>
            <p className="text-sm leading-relaxed mb-8" style={{ color: "oklch(0.985 0.008 80 / 0.65)" }}>
              Student Companion AI is an AI-powered assistant that connects to your
              institution's own systems to answer everyday students' administrative
              questions: deadlines, support forms, office hours, and more — and routes
              to human support when needed. It gives students across Rwandan higher
              education faster, clearer access to the information and opportunities
              they need, while allowing staff to focus on higher priority tasks.
            </p>
            <ul className="mt-auto space-y-3">
              {[
                "Answers from your institution's own documents",
                "Cites chapter and section for every response",
                "Escalates edge cases to staff — never guesses",
                "Available 24 / 7, no booking required",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm" style={{ color: "oklch(0.985 0.008 80 / 0.7)" }}>
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full" style={{ backgroundColor: "var(--terracotta)" }} />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-10 border-t pt-6" style={{ borderColor: "oklch(0.985 0.008 80 / 0.12)" }}>
              <a
                href={COMPANION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium transition-all hover:gap-3"
                style={{ color: "var(--terracotta)" }}
              >
                Try it now <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* More ways we help */}
        <div className="grid gap-6 md:grid-cols-2 mb-16">
          {MORE.map((item) => (
            <div
              key={item.anchor}
              id={item.anchor}
              className="scroll-mt-28 flex flex-col rounded-2xl border border-border bg-card p-8"
            >
              <div
                className="mb-6 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl"
                style={{ backgroundColor: item.accent ? "var(--terracotta)" : "var(--ink)" }}
              >
                {item.icon}
              </div>
              <h2 className="font-display text-2xl text-foreground mb-3">{item.title}</h2>
              <p className="text-sm leading-relaxed text-ink-soft mb-6">{item.body}</p>
              <ul className="space-y-2.5 mb-8">
                {item.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-ink-soft">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full" style={{ backgroundColor: "var(--terracotta)" }} />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-6">
                {item.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium transition-all hover:gap-3"
                    style={{ color: "var(--terracotta)" }}
                  >
                    {link.label} <ArrowUpRight className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Demo video */}
        <div id="demo" className="mb-16 scroll-mt-28 rounded-2xl border border-border bg-card overflow-hidden">
          <div className="px-8 pt-8 pb-6 lg:px-10">
            <p className="section-label mb-3">See it in action</p>
            <h2 className="font-display text-2xl text-foreground">
              Platform demo
            </h2>
            <p className="mt-2 text-sm text-ink-soft max-w-xl">
              Watch a student sign in with their university email, ask about a permit renewal and open scholarships, save an opportunity and connect WhatsApp, all in about two minutes, with narration.
            </p>
          </div>
          <div className="px-8 pb-8 lg:px-10">
            <video
              controls
              preload="metadata"
              poster={demoPoster}
              playsInline
              className="w-full rounded-xl border border-border bg-black"
              style={{ maxHeight: "560px" }}
            >
              <source src={demoVideo} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>

        {/* How it works */}
        <div className="rounded-2xl border border-border bg-card p-8 lg:p-10">
          <p className="text-xs font-semibold uppercase tracking-widest mb-8" style={{ color: "var(--terracotta)" }}>
            How it works
          </p>
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              { n: "01", title: "Connect your documents", body: "A handbook and an academic calendar. Setup takes about a day on our side." },
              { n: "02", title: "Students ask, it answers", body: "Plain-language questions. Answers with the source cited so students can verify before acting." },
              { n: "03", title: "Edge cases go to humans", body: "Appeals, personal circumstances, anything policy can't cover — escalated, not guessed at." },
            ].map(({ n, title, body }) => (
              <div key={n} className="flex gap-5">
                <span className="mt-0.5 flex-shrink-0 font-display text-sm font-semibold" style={{ color: "var(--terracotta)" }}>{n}</span>
                <div>
                  <p className="text-sm font-semibold text-foreground mb-1">{title}</p>
                  <p className="text-sm leading-relaxed text-ink-soft">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
