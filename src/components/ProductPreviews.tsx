/**
 * Product previews drawn in code instead of screenshots: each shows one
 * moment of the product at a readable size, in the site's own type and
 * colours, so it stays sharp on every screen. The content mirrors what the
 * product really does; nothing here is a live number.
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Briefcase,
  Check,
  FileText,
  GraduationCap,
  MapPin,
  Send,
  UserRound,
} from "lucide-react";
import logoImg from "@/assets/logo-new.png";
import splashMark from "@/assets/splash-mark.png";

/** A light app window: title bar, then content. */
export function AppWindow({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-border bg-background shadow-[0_24px_60px_-28px_oklch(0.2_0.01_70/0.35)] ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-border bg-sand px-4 py-3">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-sand-deep" />
          <span className="h-2.5 w-2.5 rounded-full bg-sand-deep" />
          <span className="h-2.5 w-2.5 rounded-full bg-sand-deep" />
        </span>
        <img src={logoImg} alt="" aria-hidden className="h-4 w-4 rounded" />
        <span className="truncate text-xs font-medium text-ink-soft">{title}</span>
      </div>
      {children}
    </div>
  );
}

function Chip({ children, icon }: { children: ReactNode; icon?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-ink-soft">
      {icon}
      {children}
    </span>
  );
}

/** The assistant answering one question with its sources and a person to ask. */
export function ChatPreview({ className = "" }: { className?: string }) {
  return (
    <AppWindow title="chat.studentcompanionai.rw" className={className}>
      <div className="space-y-4 p-5 sm:p-6">
        <div className="preview-step flex justify-end" style={{ animationDelay: "0.1s" }}>
          <p
            className="max-w-[80%] rounded-2xl rounded-br-md px-4 py-2.5 text-sm"
            style={{ backgroundColor: "var(--ink)", color: "var(--paper)" }}
          >
            How do I renew my student permit?
          </p>
        </div>

        <div className="preview-step flex gap-3" style={{ animationDelay: "0.6s" }}>
          <img src={logoImg} alt="" aria-hidden className="mt-0.5 h-7 w-7 flex-none rounded-lg" />
          <div className="min-w-0 flex-1 text-sm leading-relaxed text-foreground">
            <p>
              Start <strong>three months before it expires</strong>, so you're never without a valid
              permit:
            </p>
            <ol className="mt-2 space-y-1.5">
              {[
                "Download the recommendation letter from the Student Portal.",
                "Apply for renewal on Irembo and pay the fee.",
                "Upload the new permit to the Student Portal.",
              ].map((s, i) => (
                <li key={s} className="flex gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-sand text-[11px] font-semibold text-ink-soft">
                    {i + 1}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
            <div className="mt-3 flex flex-wrap gap-2">
              <Chip icon={<FileText className="h-3 w-3" />}>Immigration support guide</Chip>
              <Chip icon={<FileText className="h-3 w-3" />}>Student handbook</Chip>
            </div>
          </div>
        </div>

        <div
          className="preview-step ml-10 flex flex-wrap items-center gap-2 border-t border-dashed border-border pt-4"
          style={{ animationDelay: "1.1s" }}
        >
          <span
            className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold"
            style={{ backgroundColor: "var(--butter)", color: "var(--ink)" }}
          >
            <UserRound className="h-3.5 w-3.5" /> Talk to the Immigration Office team
          </span>
          <span className="text-xs text-ink-soft">when a person is needed</span>
        </div>
      </div>
      <div className="mx-5 mb-5 flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 sm:mx-6 sm:mb-6">
        <span className="flex-1 text-sm text-ink-soft/70">Ask a question…</span>
        <Send className="h-4 w-4 text-ink-soft" />
      </div>
    </AppWindow>
  );
}

/** The assistant asking a follow-up before it answers, with one-tap replies. */
export function FollowUpPreview({ className = "" }: { className?: string }) {
  return (
    <AppWindow title="chat.studentcompanionai.rw" className={className}>
      <div className="space-y-4 p-5 sm:p-6">
        <div className="flex justify-end">
          <p
            className="max-w-[80%] rounded-2xl rounded-br-md px-4 py-2.5 text-sm"
            style={{ backgroundColor: "var(--ink)", color: "var(--paper)" }}
          >
            When is the last day to drop a course?
          </p>
        </div>
        <div className="flex gap-3">
          <img src={logoImg} alt="" aria-hidden className="mt-0.5 h-7 w-7 flex-none rounded-lg" />
          <div className="text-sm leading-relaxed text-foreground">
            <p>The deadline is different on each campus. Which campus are you on?</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {["Rwanda", "Mauritius", "I'm not sure"].map((c, i) => (
                <span
                  key={c}
                  className="rounded-full border px-3 py-1.5 text-xs font-medium"
                  style={
                    i === 0
                      ? {
                          borderColor: "var(--ink)",
                          backgroundColor: "var(--ink)",
                          color: "var(--paper)",
                        }
                      : { borderColor: "var(--border)", color: "var(--ink-soft)" }
                  }
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="flex gap-3 border-t border-dashed border-border pt-4">
          <img src={logoImg} alt="" aria-hidden className="mt-0.5 h-7 w-7 flex-none rounded-lg" />
          <div className="text-sm leading-relaxed text-foreground">
            <p>
              On the Rwanda campus you drop a course on the Student Portal during the{" "}
              <strong>add and drop period</strong> at the start of term. This term's dates are in
              the academic calendar.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Chip icon={<FileText className="h-3 w-3" />}>Academic calendar</Chip>
              <Chip icon={<FileText className="h-3 w-3" />}>Registration policy</Chip>
            </div>
          </div>
        </div>
      </div>
    </AppWindow>
  );
}

/** Pathfinder: one question, then the universities it suggests. */
export function PathfinderPreview({ className = "" }: { className?: string }) {
  return (
    <AppWindow title="Pathfinder · free, no account needed" className={className}>
      <div className="grid gap-px bg-border sm:grid-cols-2">
        <div className="bg-background p-5 sm:p-6">
          <p
            className="text-[11px] font-semibold uppercase tracking-widest"
            style={{ color: "var(--terracotta)" }}
          >
            Question 3 of 6
          </p>
          <div className="mt-2 h-1 rounded-full bg-sand">
            <div className="h-1 w-1/2 rounded-full" style={{ backgroundColor: "var(--gold)" }} />
          </div>
          <p className="mt-4 text-base font-semibold text-foreground">
            Which subjects do you enjoy most?
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              ["Mathematics", true],
              ["Computer science", true],
              ["Biology", false],
              ["Economics", false],
              ["Literature", false],
            ].map(([label, on]) => (
              <span
                key={label as string}
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium"
                style={
                  on
                    ? {
                        borderColor: "var(--ink)",
                        backgroundColor: "var(--ink)",
                        color: "var(--paper)",
                      }
                    : { borderColor: "var(--border)", color: "var(--ink-soft)" }
                }
              >
                {on ? <Check className="h-3 w-3" /> : null}
                {label as string}
              </span>
            ))}
          </div>
        </div>
        <div className="bg-sand p-5 sm:p-6">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-soft">
            Suggested for you
          </p>
          <ul className="mt-3 space-y-2.5">
            {[
              { field: "Software Engineering", where: "Kigali, Rwanda" },
              { field: "Data Science", where: "Nairobi, Kenya" },
              { field: "Computer Engineering", where: "Accra, Ghana" },
            ].map((u) => (
              <li key={u.field} className="rounded-xl border border-border bg-background p-3">
                <p className="text-sm font-semibold text-foreground">{u.field}</p>
                <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-soft">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {u.where}
                  </span>
                  <span
                    className="inline-flex items-center gap-1"
                    style={{ color: "var(--terracotta)" }}
                  >
                    <BadgeCheck className="h-3 w-3" />
                    Accreditation checked
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AppWindow>
  );
}

/** Opportunities: a short filtered list. */
export function OpportunitiesPreview({ className = "" }: { className?: string }) {
  const rows = [
    {
      kind: "Scholarship",
      icon: GraduationCap,
      title: "Mastercard Foundation Scholars Program",
      org: "Partner universities in Africa",
      tag: "Year 1 to final year",
    },
    {
      kind: "Internship",
      icon: Briefcase,
      title: "Software engineering internship",
      org: "Remote · Africa",
      tag: "Final year",
    },
    {
      kind: "Course",
      icon: BookOpen,
      title: "CV and cover letter basics",
      org: "Free · 45 minutes",
      tag: "Any year",
    },
  ];
  return (
    <AppWindow title="Opportunities" className={className}>
      <div className="flex flex-wrap gap-2 border-b border-border px-5 py-3 sm:px-6">
        {["All", "Internships", "Jobs", "Scholarships", "Courses"].map((t, i) => (
          <span
            key={t}
            className="rounded-full px-3 py-1 text-xs font-medium"
            style={
              i === 0
                ? { backgroundColor: "var(--ink)", color: "var(--paper)" }
                : { color: "var(--ink-soft)" }
            }
          >
            {t}
          </span>
        ))}
        <span className="ml-auto hidden rounded-full border border-border px-3 py-1 text-xs text-ink-soft sm:inline">
          Rwanda · Year 3
        </span>
      </div>
      <ul className="divide-y divide-border">
        {rows.map(({ kind, icon: Icon, title, org, tag }) => (
          <li key={title} className="flex items-center gap-4 px-5 py-4 sm:px-6">
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-sand">
              <Icon className="h-4 w-4 text-ink-soft" />
            </span>
            <div className="min-w-0 flex-1">
              <p
                className="text-[11px] font-semibold uppercase tracking-wider"
                style={{ color: "var(--terracotta)" }}
              >
                {kind}
              </p>
              <p className="truncate text-sm font-semibold text-foreground">{title}</p>
              <p className="truncate text-xs text-ink-soft">
                {org} · {tag}
              </p>
            </div>
            <span className="hidden items-center gap-1 text-xs font-semibold text-foreground sm:inline-flex">
              Apply <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </li>
        ))}
      </ul>
    </AppWindow>
  );
}

/** Resume Builder: the form beside the finished CV. */
export function ResumePreview({ className = "" }: { className?: string }) {
  return (
    <AppWindow title="Resume Builder" className={className}>
      <div className="grid gap-px bg-border sm:grid-cols-2">
        <div className="bg-background p-5 sm:p-6">
          <p
            className="text-[11px] font-semibold uppercase tracking-widest"
            style={{ color: "var(--terracotta)" }}
          >
            Check your details
          </p>
          <p className="mt-3 text-xs font-medium text-ink-soft">Experience</p>
          <div className="mt-1.5 rounded-xl border border-border p-3 text-xs leading-relaxed text-foreground">
            Led a team of 5 students to run a campus career fair for 300 attendees.
          </div>
          <span
            className="mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold"
            style={{ backgroundColor: "var(--butter)", color: "var(--ink)" }}
          >
            ✨ Improve
          </span>
          <p className="mt-3 text-[11px] leading-relaxed text-ink-soft">
            Makes a point clearer. It never adds facts.
          </p>
        </div>
        <div className="bg-sand p-5 sm:p-6">
          <div className="rounded-lg bg-background p-4 shadow-sm">
            <p className="text-sm font-semibold text-foreground">Amina Uwase</p>
            <p className="text-[10px] text-ink-soft">Kigali, Rwanda · Business student</p>
            <div className="mt-3 h-px bg-border" />
            <p
              className="mt-3 text-[10px] font-semibold uppercase tracking-wider"
              style={{ color: "var(--terracotta)" }}
            >
              Experience
            </p>
            <p className="mt-1 text-[11px] font-semibold text-foreground">
              Career fair lead, student council
            </p>
            <p className="mt-1 text-[10px] leading-relaxed text-ink-soft">
              Led a five-person team to plan and run a campus career fair for 300 students.
            </p>
            <p
              className="mt-3 text-[10px] font-semibold uppercase tracking-wider"
              style={{ color: "var(--terracotta)" }}
            >
              Education
            </p>
            <div className="mt-1.5 space-y-1">
              <div className="h-1.5 w-4/5 rounded-full bg-sand-deep" />
              <div className="h-1.5 w-3/5 rounded-full bg-sand-deep" />
            </div>
          </div>
          <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-foreground">
            <FileText className="h-3.5 w-3.5" /> Download PDF
          </span>
        </div>
      </div>
    </AppWindow>
  );
}

/** What an institution sees: topics students ask about, and what went to which team. */
export function InsightsPreview({ className = "" }: { className?: string }) {
  const topics = [
    { label: "Fees and payments", w: 78 },
    { label: "Immigration and permits", w: 62 },
    { label: "Courses and registration", w: 54 },
    { label: "Internships and careers", w: 41 },
  ];
  return (
    <AppWindow title="Institution dashboard · example" className={className}>
      <div className="p-5 sm:p-6">
        <p className="text-sm font-semibold text-foreground">
          What students asked about this month
        </p>
        <ul className="mt-4 space-y-3">
          {topics.map((t) => (
            <li key={t.label}>
              <div className="flex justify-between text-xs text-ink-soft">
                <span>{t.label}</span>
              </div>
              <div className="mt-1.5 h-2 rounded-full bg-sand">
                <div
                  className="h-2 rounded-full"
                  style={{ width: `${t.w}%`, backgroundColor: "var(--gold)" }}
                />
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-6 rounded-xl border border-border bg-sand p-4">
          <p className="text-xs font-semibold text-foreground">Questions it couldn't answer</p>
          <p className="mt-1 text-xs leading-relaxed text-ink-soft">
            Listed for your team, so you can add the missing information. Requests for a person go
            to the department the question is about.
          </p>
        </div>
      </div>
    </AppWindow>
  );
}

/**
 * The hero showcase: the whole app as a student sees it on a computer
 * (sidebar with services, a conversation, the opportunities panel), on a
 * desktop monitor standing on a dark stage framed by Imigongo diamonds.
 * The app is laid out at 1040px and scaled to fit the screen, so it reads
 * as a real desktop view at any size. The student and chat titles are
 * sample content.
 */
const APP_WIDTH = 1040;

/* The monitor plays the chat app as a student meets it: the loading intro
   (Imigongo diamonds, the book flipping, the logo and "Welcome to Student
   Companion AI", the same as chat.studentcompanionai.rw), then the app,
   where a question is typed, sent and answered step by step. Times are in
   ms from the start of each loop. */
const QUESTION = "How do I renew my student permit?";
const T = {
  splashHide: 6800, // the app's own intro length
  splashGone: 7400,
  typeStart: 7900,
  perChar: 45,
  sent: 7900 + QUESTION.length * 45 + 400,
};
const ANSWER_START = T.sent + 1400; // thinking dots until then
const STEPS = [0, 450, 850, 1250, 1750, 2250].map((d) => ANSWER_START + d);
const LOOP = STEPS[5] + 6000;
const WELCOME = "Welcome to Student Companion AI";

function SplashIntro({ hiding }: { hiding: boolean }) {
  let n = 0;
  return (
    <div className={`pcs${hiding ? " pcs-hide" : ""}`}>
      <div className="pcs-stage">
        {[5, 4, 3, 2, 1].map((d) => <div key={d} className={`pcs-dia d${d}`} />)}
        <div className="pcs-book">
          <div className="pcs-page l"><span className="pcs-txt">Every answer</span></div>
          <div className="pcs-page r"><span className="pcs-txt">Always <em>with you.</em></span></div>
          <div className="pcs-spine" />
          {[
            ["a", <>from your <em>university</em></>, "Courses & deadlines"],
            ["b", "Policies & handbooks", "Campus life"],
            ["c", "Opportunities", "Careers & scholarships"],
            ["d", "Your next step", <>In <em>seconds.</em></>],
          ].map(([k, f, b]) => (
            <div key={k as string} className={`pcs-leaf ${k}`}>
              <div className="f"><span className="pcs-txt">{f}</span></div>
              <div className="b"><span className="pcs-txt">{b}</span></div>
            </div>
          ))}
        </div>
      </div>
      <div className="pcs-end">
        <img src={splashMark} alt="" />
        <p className="pcs-welcome">
          {WELCOME.split(" ").map((w, wi, all) => (
            <span key={wi}>
              <span className="w">
                {[...w].map((ch) => {
                  const i = n++;
                  return <i key={i} className={wi === all.length - 1 ? "g" : ""} style={{ "--n": i } as CSSProperties}>{ch}</i>;
                })}
              </span>
              {wi < all.length - 1 && <i style={{ "--n": n++ } as CSSProperties}> </i>}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}

export function DesktopAppPreview({ className = "" }: { className?: string }) {
  const screenRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  // Where the story is: ms into the current loop, and which loop (to restart the intro).
  const [t, setT] = useState(LOOP - 1);
  const [loop, setLoop] = useState(0);

  useEffect(() => {
    const el = screenRef.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / APP_WIDTH);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = screenRef.current;
    // Visitors who ask for less motion see the finished answer, still.
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    let start = 0;
    let shown = 0;
    const run = () => {
      start = performance.now();
      shown = 0;
      setLoop((l) => l + 1);
      setT(0);
      timer = setInterval(() => {
        const e = performance.now() - start;
        const k = Math.floor(e / LOOP);
        if (k !== shown) { shown = k; setLoop((l) => l + 1); }
        setT(e % LOOP);
      }, 50);
    };
    // Play only while the monitor is on screen, and from the start each time it comes into view.
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !timer) run();
      if (!entry.isIntersecting && timer) { clearInterval(timer); timer = undefined; }
    }, { threshold: 0.25 });
    io.observe(el);
    return () => { io.disconnect(); if (timer) clearInterval(timer); };
  }, []);

  const typed = t < T.typeStart ? "" : QUESTION.slice(0, Math.floor((t - T.typeStart) / T.perChar));
  const sent = t >= T.sent;
  const step = STEPS.filter((s) => t >= s).length; // 0 = thinking, 1..6 = parts of the answer shown
  const show = (i: number) => (step >= i ? "pc-in" : "pc-wait");

  return (
    <div className={`pc-stage ${className}`} aria-hidden>
      <i style={{ "--s": "140%", "--b": "16px", "--c": "var(--gold)" } as CSSProperties} />
      <i style={{ "--s": "112%", "--b": "9px", "--c": "var(--paper)" } as CSSProperties} />
      <i style={{ "--s": "86%", "--b": "18px", "--c": "var(--terracotta)" } as CSSProperties} />
      <div className="pc">
        <div className="pc-bezel">
          <div className="pc-screen" ref={screenRef}>
            <div className="pc-app" style={{ transform: `scale(${scale})`, visibility: scale ? "visible" : "hidden" }}>
              {t < T.splashGone && <SplashIntro key={loop} hiding={t >= T.splashHide} />}
              <div className="top">
                <div className="tl"><img src={logoImg} alt="" />Student Companion</div>
                <div className="tt">{sent ? "Permit renewal" : "New conversation"}</div>
                <div className="tr">Opportunities</div>
              </div>
              <div className="imigongo-band" style={{ flex: "none" }} />
              <div className="body">
                <div className="sb">
                  <span className="newc">+ New chat</span>
                  <span className="lab">Recent</span>
                  {sent && <span className="it on pc-in">Permit renewal</span>}
                  <span className={`it${sent ? "" : " on"}`}>Internship CV feedback</span>
                  <span className="it">Fees deadline</span>
                  <span className="lab">Services</span>
                  <span className="sv" style={{ background: "#E1E6EE", color: "#23395B" }}><b>Careers</b> · opportunities</span>
                  <span className="sv" style={{ background: "#F2DED6", color: "#7E2F1E" }}><b>Resume builder</b> · write your CV</span>
                  <span className="sv" style={{ background: "#F3E4C6", color: "#7A4F0E" }}><b>KigaliHouz</b> · housing</span>
                  <span className="sv" style={{ background: "#E0E8D6", color: "#2F5428" }}><b>Itike</b> · travel</span>
                  <span className="grow" />
                  <span className="it">Settings</span>
                  <span className="me"><i>AK</i><span>Amina K.<small>Student</small></span></span>
                </div>
                <div className="mn">
                  <div className="conv">
                    {!sent && <div className="pc-hello"><b>Good afternoon.</b><span>Ask about courses, deadlines, campus services or opportunities.</span></div>}
                    {sent && <div className="q pc-in">{QUESTION}</div>}
                    {sent && (
                      <div className="a pc-in">
                        <img src={logoImg} alt="" />
                        {step === 0 ? (
                          <div className="pc-dots"><i /><i /><i /></div>
                        ) : (
                          <div>
                            <p className={show(1)}>Start <b>three months before it expires</b>, so you're never without a valid permit:</p>
                            <ol>
                              <li className={show(2)}><b>1</b><span>Download the recommendation letter from the Student Portal.</span></li>
                              <li className={show(3)}><b>2</b><span>Apply for renewal on Irembo and pay the fee.</span></li>
                              <li className={show(4)}><b>3</b><span>Upload the new permit to the Student Portal.</span></li>
                            </ol>
                            <div className={`src ${show(5)}`}><span>Immigration support guide</span><span>Student handbook</span></div>
                            <div className={`human ${show(6)}`}><b>Talk to the Immigration Office team</b>when a person is needed</div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="comp">
                    <span className={typed && !sent ? "pc-typed" : ""}>{typed && !sent ? <>{typed}<i className="pc-caret" /></> : "Ask a question..."}</span>
                    <span className={`send${typed.length === QUESTION.length && !sent ? " pc-ready" : ""}`}><Send className="h-[18px] w-[18px]" /></span>
                  </div>
                  <p className="disc">Answers can be wrong. Check important details with the relevant office.</p>
                </div>
                <div className="op">
                  <div className="tabs"><b>Latest</b><span>Saved</span></div>
                  <div className="chips"><b>All</b><span>Scholarship</span><span>Internship</span><span>Job</span></div>
                  {[
                    ["17", "JAN", "CEGA Fellowship Program 2027-2028", "UC Berkeley · Fellowship"],
                    ["8", "JAN", "IsDB Scholarship Programs", "Islamic Development Bank · Scholarship"],
                    ["2", "FEB", "Young Africa Works Internship", "Kigali · Internship"],
                  ].map(([d, m, t, w]) => (
                    <div className="oi" key={t}>
                      <div className="dt">{d}<small>{m}</small></div>
                      <div><b>{t}</b><p>{w}</p><span className="vd">View details ↗</span></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="pc-neck" />
        <div className="pc-base" />
      </div>
    </div>
  );
}
