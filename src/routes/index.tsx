import { useState, type ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, PlayCircle } from "lucide-react";
import andrewLaptop from "@/assets/andrew-laptop.jpg";
import { ChatPreview, FollowUpPreview, InsightsPreview, OpportunitiesPreview, PathfinderPreview, ResumePreview } from "@/components/ProductPreviews";
import { COMPANION_URL, CONTACT_EMAIL } from "@/lib/constants";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Student Companion AI — The student support platform for African universities" },
      {
        name: "description",
        content:
          "Student Companion AI answers students' questions from their own institution's information, helps school leavers choose the right university, and connects students to opportunities and courses. Built in Kigali.",
      },
      { property: "og:title", content: "Student Companion AI" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Home,
});

const PARTNER_MAIL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Student Companion AI for our institution")}`;

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="section-label mb-3">{children}</p>;
}

const PRODUCTS = [
  {
    tab: "Ask a question",
    eyebrow: "For students and staff",
    title: "Answers from your institution, not the open web",
    body:
      "Students ask in plain language, by text or voice, and can attach a document or photo. The assistant answers from the institution's own handbooks and policies, shows the source, and offers the right team when a person is needed.",
    points: [
      "Every answer shows where it came from",
      "Asks a follow-up question when it needs to",
      "Hands over to the department the question is about",
    ],
    preview: FollowUpPreview,
    cta: { label: "Launch Companion", href: COMPANION_URL },
  },
  {
    tab: "Choose a university",
    eyebrow: "For school leavers",
    title: "Pathfinder: the right university for each student",
    body:
      "Six short questions about subjects, strengths, interests and budget. Pathfinder suggests fields and real universities across Africa that fit, with accreditation checks, and lets students ask an adviser for help.",
    points: ["Free, with no account needed", "27 African countries", "Universities and programmes with verified links"],
    preview: PathfinderPreview,
    cta: { label: "Start Pathfinder", href: `${COMPANION_URL}/pathfinder` },
  },
  {
    tab: "Find opportunities",
    eyebrow: "For graduates and job seekers",
    title: "Opportunities and courses at the student's level",
    body:
      "Internships, jobs, scholarships, fellowships and competitions for African students, filtered by country and year of study, alongside free short courses on practical skills. Each listing links to the organisation's own page.",
    points: ["Verified sources across Africa and globally", "Filter by country, year and remote work", "Free short courses"],
    preview: OpportunitiesPreview,
    cta: { label: "Browse opportunities", href: "https://career.studentcompanionai.rw/opportunities.html" },
  },
  {
    tab: "Build a CV",
    eyebrow: "For students applying",
    title: "Resume Builder: a professional CV in minutes",
    body:
      "Students upload the CV they have, or fill in a short form, and get a clean, professional CV. Improve makes each point clearer without adding facts, and the finished CV downloads as a PDF ready to send.",
    points: [
      "Upload a PDF or Word CV and the form fills itself in",
      "Preview exactly how it will look",
      "Free to build and preview; RWF 1,000 for a 30-day pass to download",
    ],
    preview: ResumePreview,
    cta: { label: "Build your CV", href: "https://career.studentcompanionai.rw/resume.html" },
  },
];

function Products() {
  const [active, setActive] = useState(0);
  const p = PRODUCTS[active];
  const Preview = p.preview;
  return (
    <section id="products" className="border-t border-border bg-sand">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="max-w-2xl">
          <Eyebrow>One platform</Eyebrow>
          <h2 className="text-3xl leading-tight text-foreground md:text-4xl">
            Support from the first question to the first job.
          </h2>
        </div>

        <div role="tablist" aria-label="Products" className="mt-10 flex gap-2 overflow-x-auto pb-1">
          {PRODUCTS.map((item, i) => (
            <button
              key={item.tab}
              role="tab"
              id={`product-tab-${i}`}
              aria-selected={i === active}
              aria-controls="product-panel"
              onClick={() => setActive(i)}
              className="flex-none rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors"
              style={
                i === active
                  ? { backgroundColor: "var(--ink)", borderColor: "var(--ink)", color: "var(--paper)" }
                  : { backgroundColor: "var(--paper)", borderColor: "var(--border)", color: "var(--ink-soft)" }
              }
            >
              {item.tab}
            </button>
          ))}
        </div>

        <div id="product-panel" role="tabpanel" aria-labelledby={`product-tab-${active}`} className="mt-10 grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>{p.eyebrow}</Eyebrow>
            <h3 className="text-2xl font-semibold leading-tight text-foreground md:text-3xl">{p.title}</h3>
            <p className="mt-5 text-base leading-relaxed text-ink-soft">{p.body}</p>
            <ul className="mt-6 space-y-3">
              {p.points.map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-sm text-foreground">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0" style={{ color: "var(--terracotta)" }} />
                  {pt}
                </li>
              ))}
            </ul>
            <a
              href={p.cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
            >
              {p.cta.label} <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
          <div className="lg:col-span-7" key={active}>
            <Preview className="preview-step" />
          </div>
        </div>

        <p className="mt-14 text-sm text-ink-soft">
          Also for students in Kigali: help finding housing and getting around.{" "}
          <Link to="/services" hash="student-services" className="font-semibold text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground">
            Housing &amp; Travel
          </Link>
        </p>
      </div>
    </section>
  );
}

function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="border-b border-border pt-28 pb-16 lg:pt-36 lg:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow>Student support platform · Kigali, Rwanda</Eyebrow>
              <h1 className="text-[clamp(2.1rem,3.9vw,3.1rem)] leading-[1.1] text-foreground">
                The student support platform for African universities.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
                Student Companion AI answers students' questions from their own institution's
                information, helps school leavers choose the right university, and connects
                students to opportunities and courses.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={COMPANION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                  style={{ backgroundColor: "var(--ink)", color: "var(--paper)" }}
                >
                  Launch Companion <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={PARTNER_MAIL}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-foreground"
                >
                  Partner with us
                </a>
              </div>
              <Link
                to="/services"
                hash="demo"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
              >
                <PlayCircle className="h-4 w-4" style={{ color: "var(--terracotta)" }} /> Watch the platform demo
              </Link>
              <p className="mt-8 text-sm text-ink-soft">
                In daily use by more than 500 students at{" "}
                <span className="font-semibold text-foreground">African Leadership University</span>, Kigali.
              </p>
            </div>
            <div className="relative lg:col-span-7">
              <div aria-hidden className="absolute -inset-6 -z-10 rounded-[2rem] bg-sand lg:-inset-10" />
              <ChatPreview className="mx-auto max-w-[600px]" />
            </div>
          </div>
        </div>
      </section>

      {/* Facts */}
      <section className="border-b border-border bg-sand">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 sm:grid-cols-3 lg:px-10">
          {[
            { value: "500+", label: "students using it at African Leadership University" },
            { value: "24/7", label: "answers with the source, including outside office hours" },
            { value: "27", label: "African countries covered by Pathfinder" },
          ].map(({ value, label }) => (
            <div key={value} className="flex items-baseline gap-4">
              <span className="text-3xl font-semibold tracking-tight text-foreground">{value}</span>
              <span className="text-sm leading-snug text-ink-soft">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <Products />

      {/* For institutions */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Eyebrow>For institutions</Eyebrow>
              <h2 className="text-3xl leading-tight text-foreground">
                Set up around your own information.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink-soft">
                Give students one reliable place to ask, and free your staff for the conversations
                that need them.
              </p>
              <a
                href={PARTNER_MAIL}
                className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                style={{ backgroundColor: "var(--ink)", color: "var(--paper)" }}
              >
                Talk to our team <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="lg:col-span-8">
              <ol className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
                {[
                  { n: "1", title: "Share your documents", body: "Your handbook, policies, academic calendar and student life pages. Setup takes about a day on our side." },
                  { n: "2", title: "Students ask, it answers", body: "Plain-language questions, answered with the source cited so students can check before they act." },
                  { n: "3", title: "People handle the rest", body: "Appeals, personal circumstances and anything policy can't cover go to the right department, not to a guess." },
                ].map(({ n, title, body }) => (
                  <li key={n} className="bg-background p-7">
                    <span className="text-sm font-semibold" style={{ color: "var(--terracotta)" }}>Step {n}</span>
                    <p className="mt-3 text-base font-semibold text-foreground">{title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* What institutions see */}
      <section className="border-t border-border">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-12 lg:px-10 lg:py-24">
          <div className="lg:col-span-5">
            <Eyebrow>Insight for your team</Eyebrow>
            <h2 className="text-3xl leading-tight text-foreground">See what your students need.</h2>
            <p className="mt-5 text-base leading-relaxed text-ink-soft">
              Your dashboard shows the topics students ask about, the questions it couldn't answer, and the requests
              sent to each department, with a monthly impact report to share with leadership.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <InsightsPreview />
          </div>
        </div>
      </section>

      {/* Built in Kigali */}
      <section className="border-t border-border bg-sand">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-24">
          <img
            src={andrewLaptop}
            alt="Andrew Steven Boima, founder, working on Student Companion AI on the ALU campus in Kigali"
            loading="lazy"
            className="h-[360px] w-full rounded-xl object-cover lg:h-[420px]"
          />
          <div>
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="text-3xl leading-tight text-foreground">Built by students, for students.</h2>
            <p className="mt-5 text-base leading-relaxed text-ink-soft">
              We are a team of students, graduates and mentors at African Leadership University in Kigali. We
              built Student Companion AI because we know how long it takes to find the right form,
              office or opportunity, and how much it matters when you do.
            </p>
            <div className="mt-8 flex flex-wrap gap-6 text-sm font-semibold">
              <Link to="/about" className="inline-flex items-center gap-2 text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground">
                About us <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/team" className="inline-flex items-center gap-2 text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground">
                Meet the team <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="overflow-hidden" style={{ backgroundColor: "var(--ink)", color: "var(--paper)" }}>
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-16 lg:flex-row lg:items-center lg:px-10">
          <div className="max-w-2xl lg:mr-auto">
            <h2 className="text-3xl leading-tight" style={{ color: "var(--paper)" }}>
              Bring Student Companion AI to your institution.
            </h2>
            <p className="mt-3 text-base" style={{ color: "oklch(1 0 0 / 0.7)" }}>
              Tell us about your students and we will show you what it looks like with your own information.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={PARTNER_MAIL}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              style={{ backgroundColor: "var(--gold)", color: "var(--ink)" }}
            >
              Contact us <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={COMPANION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold"
              style={{ borderColor: "oklch(1 0 0 / 0.3)", color: "var(--paper)" }}
            >
              Try it now <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
