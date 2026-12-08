import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import QRCode from "qrcode";
import { STUDIES, TALK, PORTFOLIO, EMAIL, LINKEDIN } from "./data.js";

const BASE = "./";
const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* QR drawn as SVG rects, built synchronously so it prerenders */
function QR({ text, size = 120 }) {
  const q = QRCode.create(text, { errorCorrectionLevel: "M" });
  const n = q.modules.size;
  const d = q.modules.data;
  const cells = [];
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) if (d[y * n + x]) cells.push(<rect key={y * n + x} x={x} y={y} width="1.02" height="1.02" />);
  return (
    <svg width={size} height={size} viewBox={`-2 -2 ${n + 4} ${n + 4}`} shapeRendering="crispEdges" role="img" aria-label="QR code">
      <rect x="-2" y="-2" width={n + 4} height={n + 4} fill="#fff" />
      <g fill="#0a0a0d">{cells}</g>
    </svg>
  );
}

/* One A4 leave-behind, 794 x 1123 */
function Sheet({ s }) {
  return (
    <div className="sheet">
      <div style={{ background: "#0a0a0d", padding: "34px 52px 30px", color: "#fff" }}>
        <div className="flex items-center justify-between">
          <img src={`${BASE}img/logo_white.svg`} alt="Incubyte" style={{ height: 30 }} />
          <div style={{ fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase", color: "#cfeae1" }}>
            Case study · {s.industry}
          </div>
        </div>
        <div style={{ marginTop: 44 }}>
          <span style={{ background: "#d3fe73", color: "#0a0a0d", fontSize: 12, padding: "5px 12px", borderRadius: 999, letterSpacing: "0.08em", textTransform: "uppercase" }}>
            {s.service}
          </span>
          <div style={{ fontSize: 15, color: "#9a9aa3", marginTop: 22 }}>{s.title}</div>
          <h3 style={{ fontSize: 40, lineHeight: 1.06, letterSpacing: "-0.03em", marginTop: 8, maxWidth: 640 }}>{s.headline}</h3>
          <p style={{ fontSize: 16.5, lineHeight: 1.5, color: "#d6d6dc", marginTop: 16, maxWidth: 620 }}>{s.lede}</p>
        </div>
      </div>
      <div style={{ height: 6, background: "#d3fe73" }} />

      <div style={{ padding: "34px 52px 0", flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
          {s.stats.map((st) => (
            <div key={st.l} style={{ border: "1px solid #cfeae1", borderRadius: 14, padding: "18px 18px 16px" }}>
              <div className="tabnum" style={{ fontSize: 40, letterSpacing: "-0.03em", lineHeight: 1 }}>
                <span className="lime-mark">{st.v}</span>
              </div>
              <div style={{ fontSize: 13.5, lineHeight: 1.4, color: "#4a4a52", marginTop: 10 }}>{st.l}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30, marginTop: 34 }}>
          <div>
            <div style={{ fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase", color: "#7a7a84" }}>The problem</div>
            <p style={{ fontSize: 15.5, lineHeight: 1.55, marginTop: 10 }}>{s.challenge}</p>
          </div>
          <div>
            <div style={{ fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase", color: "#7a7a84" }}>What Incubyte built</div>
            <p style={{ fontSize: 15.5, lineHeight: 1.55, marginTop: 10 }}>{s.built}</p>
          </div>
        </div>

        <div style={{ marginTop: 30, background: "#f4faf7", borderLeft: "4px solid #0a0a0d", borderRadius: 10, padding: "20px 24px" }}>
          {s.quote ? (
            <>
              <p style={{ fontSize: 17, lineHeight: 1.5 }}>“{s.quote}”</p>
              <div style={{ fontSize: 13, color: "#5a5a63", marginTop: 10 }}>{s.who}</div>
            </>
          ) : (
            <p style={{ fontSize: 16, lineHeight: 1.5 }}>{s.meta}</p>
          )}
        </div>

        <div style={{ flex: 1 }} />

        <div style={{ display: "flex", alignItems: "center", gap: 22, borderTop: "1px solid #e6efeb", padding: "26px 0 34px" }}>
          <QR text={s.qrUrl} size={112} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 17 }}>Scan to read the full story</div>
            <div style={{ fontSize: 12.5, color: "#6a6a73", marginTop: 6, wordBreak: "break-all" }}>incubyte.co/case-studies/{s.slug.length > 44 ? s.slug.slice(0, 44) + "…" : s.slug}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <img src={`${BASE}img/logo_dark.svg`} alt="" style={{ height: 22, marginLeft: "auto" }} />
            <div style={{ fontSize: 12.5, color: "#4a4a52", marginTop: 10 }}>An AI software factory for US health tech</div>
            <div style={{ fontSize: 14, marginTop: 4 }}>incubyte.co/talk-to-us</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Scales a fixed 794px sheet to its container width */
function Scaled({ s, className = "" }) {
  const ref = useRef(null);
  const [k, setK] = useState(0.5);
  useIso(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setK(el.clientWidth / 794);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className={`sheet-wrap ${className}`} style={{ height: 1123 * k }}>
      <div className="sheet-scale" style={{ transform: `scale(${k})` }}>
        <Sheet s={s} />
      </div>
    </div>
  );
}

function Nav({ onPrint }) {
  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-white/8 bg-ink/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-5 md:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <img src={`${BASE}img/logo_white.svg`} alt="Incubyte" className="h-6 shrink-0" />
          <span className="hidden sm:inline text-mist text-sm truncate">· one-pager kit, a concept by Dhruv Paleja</span>
        </div>
        <button onClick={onPrint} className="shrink-0 rounded-full bg-lime text-ink text-sm px-4 py-2 hover:brightness-95 transition">
          Print all six
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero-bg relative overflow-hidden pt-36 md:pt-44 pb-20 md:pb-28">
      <div className="grid-bg absolute inset-0 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8 grid md:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
        <div>
          <Reveal>
            <div className="eyebrow">For the Marketing Specialist role</div>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="display mt-5 text-[clamp(2.5rem,5.6vw,5rem)]">
              Your case studies,
              <br />
              ready to <span className="text-lime">hand out.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-7 max-w-xl text-lg text-white/75 leading-relaxed">
              Six Incubyte stories, each turned into a one-page leave-behind in your brand, with a code people can scan to
              read the full story. Pick one, print it, take the stack to your next event or attach it to a follow-up.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#kit" className="rounded-full bg-lime text-ink px-6 py-3">See the one-pagers</a>
              <a href="#me" className="rounded-full border border-white/20 px-6 py-3 hover:border-white/50 transition">Who made this</a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="relative">
          <div className="relative mx-auto w-[78%] md:w-full max-w-[420px]">
            <div className="absolute -right-6 top-8 w-full rotate-[5deg] opacity-60">
              <Scaled s={STUDIES[3]} className="paper-shadow rounded-sm overflow-hidden" />
            </div>
            <div className="relative -rotate-[2deg]">
              <Scaled s={STUDIES[1]} className="paper-shadow rounded-sm overflow-hidden" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Kit({ active, setActive, onPrintOne }) {
  const s = STUDIES[active];
  return (
    <section id="kit" className="bg-ink2 border-y border-white/8 py-20 md:py-28 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="eyebrow">The kit</div>
          <h2 className="h2 mt-4 text-[clamp(2rem,4vw,3.4rem)] max-w-3xl">Six one-pagers, one per story on your site.</h2>
          <p className="mt-5 max-w-2xl text-white/70 text-lg">
            Every number and line comes from your own case-study pages. Each code is tagged with its story, so you can see which
            one people actually scanned.
          </p>
        </Reveal>

        <div className="mt-12 grid lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-12 items-start">
          <div className="flex flex-col gap-2.5">
            {STUDIES.map((x, i) => (
              <button
                key={x.id}
                onClick={() => setActive(i)}
                className={`text-left rounded-2xl border px-5 py-4 transition ${
                  i === active ? "border-lime bg-lime/[0.07]" : "border-white/10 hover:border-white/30 bg-ink3/40"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className={`text-[11.5px] uppercase tracking-[0.14em] ${i === active ? "text-lime" : "text-mist"}`}>
                    {x.industry} · {x.service}
                  </span>
                  <span className="tabnum text-mist text-sm">0{i + 1}</span>
                </div>
                <div className="mt-1.5 text-lg leading-snug">{x.headline}</div>
              </button>
            ))}
            <div className="mt-4 flex flex-wrap gap-3">
              <button onClick={onPrintOne} className="rounded-full bg-lime text-ink px-5 py-2.5">Print this one-pager</button>
              <a href={s.url} target="_blank" rel="noreferrer" className="rounded-full border border-white/20 px-5 py-2.5 hover:border-white/50 transition">
                Read it on incubyte.co
              </a>
            </div>
            <p className="mt-2 text-sm text-mist">Printing saves a clean A4 PDF too: choose "Save as PDF" in the print window.</p>
          </div>

          <div className="lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 14, rotate: -0.6 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <Scaled s={s} className="paper-shadow rounded-md overflow-hidden" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

const USE = [
  {
    k: "Before the event",
    t: "Book the meetings",
    d: "Attach the one-pager that matches each prospect to the meeting invite, so they walk in already knowing one story.",
  },
  {
    k: "At the booth",
    t: "Hand over the right page",
    d: "A stack per story. A health tech team stuck on EHR data gets that one, a team going global gets the worldwide one. Each code is tagged with its story.",
  },
  {
    k: "After",
    t: "Follow up on what they scanned",
    d: "Scans land in your analytics with the story name, so the follow-up email talks about the thing they cared about.",
  },
];

function Use() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="eyebrow">How it gets used</div>
          <h2 className="h2 mt-4 text-[clamp(2rem,4vw,3.4rem)] max-w-3xl">One page, three moments in the event playbook.</h2>
        </Reveal>
        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {USE.map((u, i) => (
            <Reveal key={u.k} delay={i * 0.07}>
              <div className="h-full rounded-2xl border border-white/10 bg-ink2 p-7">
                <div className="flex items-center gap-3">
                  <span className="grid place-items-center size-9 rounded-full bg-lime text-ink tabnum">{i + 1}</span>
                  <span className="text-mist text-sm uppercase tracking-[0.14em]">{u.k}</span>
                </div>
                <div className="mt-6 text-2xl leading-tight">{u.t}</div>
                <p className="mt-3 text-white/70 leading-relaxed">{u.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const PLAN = [
  ["Content calendar", "Turn each case study into a blog post, a LinkedIn post and a one-pager the same week it goes live."],
  ["Conferences", "One checklist per event: meetings booked, stacks printed, scans checked, follow-ups sent inside two days."],
  ["Partners and referrals", "One shared tracker so every intro has an owner and a next step."],
  ["Sales collateral", "Decks, one-pagers and case studies kept in one place, with the latest numbers."],
  ["Weekly report", "One page every Friday: what went out, what came back, what's next."],
];

function Plan() {
  return (
    <section className="bg-ink2 border-y border-white/8 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8 grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16">
        <Reveal>
          <div className="eyebrow">If I join</div>
          <h2 className="h2 mt-4 text-[clamp(2rem,4vw,3.2rem)]">What I'd run from your job post, week one.</h2>
          <p className="mt-5 text-white/70 text-lg">Your post says the playbooks are built and the job is the follow-through. This is that follow-through.</p>
        </Reveal>
        <div className="divide-y divide-white/10 border-y border-white/10">
          {PLAN.map(([a, b], i) => (
            <Reveal key={a} delay={i * 0.05}>
              <div className="grid grid-cols-[3rem_1fr] md:grid-cols-[3rem_14rem_1fr] gap-x-4 gap-y-1 py-5">
                <span className="tabnum text-lime">0{i + 1}</span>
                <span className="text-lg">{a}</span>
                <span className="col-start-2 md:col-start-3 text-white/70">{b}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Me() {
  return (
    <section id="me" className="hero-bg relative overflow-hidden py-20 md:py-28 scroll-mt-16">
      <div className="mx-auto max-w-4xl px-5 md:px-8 text-center">
        <Reveal>
          <div className="eyebrow">Who made this</div>
          <h2 className="h2 mt-4 text-[clamp(2rem,4.4vw,3.6rem)]">
            Hi, I'm Dhruv. I'd like to <span className="text-lime">run this for you.</span>
          </h2>
          <p className="mt-6 text-lg text-white/75 leading-relaxed max-w-2xl mx-auto">
            I was Head of Communications at Go Shoonya for almost four years, running comms, events and community outreach, and
            I was part of the team behind six Guinness World Records. Now I co-run Soul Yatri's content, community and YouTube
            while finishing a B.Tech in AI. Remote, and I can join immediately.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${EMAIL}`} className="rounded-full bg-lime text-ink px-6 py-3">{EMAIL}</a>
            <a href={PORTFOLIO} target="_blank" rel="noreferrer" className="rounded-full border border-white/20 px-6 py-3 hover:border-white/50 transition">Portfolio</a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className="rounded-full border border-white/20 px-6 py-3 hover:border-white/50 transition">LinkedIn</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/8 py-8">
      <div className="mx-auto max-w-7xl px-5 md:px-8 flex flex-col md:flex-row gap-3 justify-between text-sm text-mist">
        <span>An unofficial concept by Dhruv Paleja, made for Incubyte's Marketing Specialist opening. Not affiliated with Incubyte.</span>
        <span>Case-study facts from incubyte.co, December 2026.</span>
      </div>
    </footer>
  );
}

export default function App() {
  const [active, setActive] = useState(0);
  const [printSet, setPrintSet] = useState(null);

  useEffect(() => {
    let lenis;
    import("lenis").then(({ default: Lenis }) => {
      lenis = new Lenis({ lerp: 0.1 });
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    });
    return () => lenis && lenis.destroy();
  }, []);

  useEffect(() => {
    if (!printSet) return;
    const t = setTimeout(() => window.print(), 80);
    const done = () => setPrintSet(null);
    window.addEventListener("afterprint", done);
    return () => { clearTimeout(t); window.removeEventListener("afterprint", done); };
  }, [printSet]);

  return (
    <>
      <Nav onPrint={() => setPrintSet(STUDIES)} />
      <main>
        <Hero />
        <Kit active={active} setActive={setActive} onPrintOne={() => setPrintSet([STUDIES[active]])} />
        <Use />
        <Plan />
        <Me />
      </main>
      <Footer />
      <div className="print-root">{(printSet || []).map((s) => <Sheet key={s.id} s={s} />)}</div>
    </>
  );
}
