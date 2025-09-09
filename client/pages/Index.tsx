function PixelTree() {
  // Simple pixel tree using CSS grid
  const blocks = [
    // y rows top to bottom; each is array of x positions to paint
    [3, 4, 5, 6, 7],
    [2, 3, 4, 5, 6, 7, 8],
    [3, 4, 5, 6, 7],
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
    [2, 3, 4, 5, 6, 7, 8],
    [3, 4, 5, 6, 7],
    [4, 5, 6],
    // trunk
    [5],
    [5],
    [5],
  ];
  return (
    <div className="mx-auto w-full max-w-xl">
      <div className="grid grid-cols-11 gap-1">
        {blocks.map((row, y) => (
          <div key={y} className="contents">
            {Array.from({ length: 11 }).map((_, x) => {
              const isLeaf = row.includes(x);
              const isTrunk = y >= 7 && x === 5;
              return (
                <div
                  key={x}
                  className={
                    isLeaf
                      ? "h-6 w-6 rounded-sm bg-emerald-500 shadow-[2px_2px_0px_#14532d]"
                      : isTrunk
                        ? "h-6 w-6 rounded-sm bg-amber-800 shadow-[2px_2px_0px_#451a03]"
                        : "h-6 w-6"
                  }
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function HeroTree() {
  return (
    <svg viewBox="0 0 300 360" className="w-[520px] max-w-[40vw] h-auto origin-bottom scale-y-150 drop-shadow-[0_8px_24px_rgba(16,185,129,0.35)]">
      <defs>
        <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
        <linearGradient id="trunk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#92400e" />
        </linearGradient>
      </defs>
      <g>
        <rect x="138" y="190" width="24" height="110" rx="8" fill="url(#trunk)" />
        <rect x="120" y="280" width="60" height="18" rx="9" fill="#78350f" opacity="0.45" />
        <rect x="60" y="80" width="180" height="70" rx="20" fill="url(#leaf)" />
        <rect x="30" y="120" width="240" height="70" rx="24" fill="url(#leaf)" />
        <rect x="85" y="50" width="130" height="50" rx="18" fill="url(#leaf)" />
      </g>
    </svg>
  );
}

import { useState } from "react";
import { Instagram, Mail, Youtube, Play } from "lucide-react";
import { Link } from "react-router-dom";

export default function Index() {
  const [theme, setTheme] = useState<"pixel" | "sunburst" | "forest" | "aqua" | "earth">("pixel");
  const heroBg = theme === "pixel" ? "pixel-hero" : theme === "sunburst" ? "sunburst" : theme === "forest" ? "forest-hero" : theme === "aqua" ? "aqua-hero" : "earth-hero";
  const titleColor = theme === "sunburst" || theme === "pixel" ? "text-emerald-950" : "text-white";

  return (
    <div>
      {/* Hero */}
      <section className={`relative ${heroBg}`}>
        <div className="pointer-events-none absolute right-10 top-1/2 hidden -translate-y-1/2 md:block float-slow">
          <HeroTree />
        </div>
        <div className="absolute left-6 bottom-6 z-10 flex gap-3">
          <a href="#" aria-label="Instagram" className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-black/10 text-white backdrop-blur hover:bg-black/20 transition">
            {/* icons injected below */}
            <Instagram className="h-5 w-5" />
          </a>
          <a href="mailto:greenxp@gmail.com" aria-label="Email" className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-black/10 text-white backdrop-blur hover:bg-black/20 transition">
            <Mail className="h-5 w-5" />
          </a>
          <a href="#" aria-label="YouTube" className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-black/10 text-white backdrop-blur hover:bg-black/20 transition">
            <Youtube className="h-5 w-5" />
          </a>
        </div>
        <div className="absolute inset-x-0 top-4 z-10 flex justify-center">
          <div className="flex gap-2 rounded-full bg-black/5 p-1 backdrop-blur-md supports-[backdrop-filter]:bg-black/10">
            {(["pixel","sunburst","forest","aqua","earth"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTheme(t)}
                className={`rounded-full px-3 py-1 text-xs font-semibold ${theme === t ? "bg-white text-emerald-700" : "bg-black/10 text-white/80"}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="container">
          <div className="min-h-[85svh] grid items-center md:grid-cols-2 gap-10 py-24">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <div className={`uppercase tracking-wide font-semibold ${theme === "sunburst" || theme === "pixel" ? "text-emerald-900" : "text-emerald-200"} text-base md:text-lg`}>
                  Play • Protect • Preserve
                </div>
              </div>
              <h1 className={`mt-3 text-[clamp(2.4rem,6vw,5rem)] font-black leading-[0.9] ${titleColor} animate-in slide-in-from-left-8 fade-in-0`}>
                balance of learning and impact
              </h1>
              <div className="mt-6 flex gap-3 animate-in fade-in-0 slide-in-from-bottom-6">
                <Link to="/games" className="inline-flex items-center rounded-full bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white shadow transition-transform duration-200 hover:scale-105 hover:shadow-[0_0_28px_rgba(16,185,129,0.55)] focus:outline-none focus:ring-2 focus:ring-emerald-300 font-arcade">
                  Start Your Adventure
                </Link>
              </div>
            </div>
            <div className="md:block hidden" />
          </div>
        </div>
      </section>

      <section id="about" className="bg-neutral-50 border-t border-b scroll-mt-24">
        <div className="container py-24">
          <div className="mx-auto max-w-4xl rounded-2xl border bg-white p-8">
            <h2 className="text-2xl font-bold text-emerald-900">About GreenXP</h2>
            <p className="mt-3 text-foreground/70">
              GreenXP blends a side‑scrolling game with in‑play environmental quizzes. Students earn points for correct
              answers and real‑world eco actions validated through photo checks – encouraging learning and impact across India.
            </p>
          </div>
        </div>
      </section>

      <section id="contributions" className="bg-neutral-50 border-b scroll-mt-24">
        <div className="container py-24">
          <h2 className="text-2xl font-bold text-emerald-900">Contributions</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border bg-white p-6">
              <div className="text-sm font-semibold">Cleanups Organized</div>
              <div className="mt-2 text-3xl font-extrabold text-emerald-700">120+</div>
              <p className="mt-1 text-sm text-foreground/70">Across cities and towns in India</p>
            </div>
            <div className="rounded-xl border bg-white p-6">
              <div className="text-sm font-semibold">Saplings Planted</div>
              <div className="mt-2 text-3xl font-extrabold text-emerald-700">15k+</div>
              <p className="mt-1 text-sm text-foreground/70">With schools and NGOs</p>
            </div>
            <div className="rounded-xl border bg-white p-6">
              <div className="text-sm font-semibold">Quiz Participants</div>
              <div className="mt-2 text-3xl font-extrabold text-emerald-700">50k+</div>
              <p className="mt-1 text-sm text-foreground/70">Students learning by playing</p>
            </div>
          </div>
        </div>
      </section>

      <section id="games" className="bg-neutral-50 border-b scroll-mt-24">
        <div className="container py-24">
          <h2 className="text-2xl font-bold text-emerald-900 font-arcade">Games</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {[
              { title: "Eco‑Sort", img: "https://images.pexels.com/photos/33194532/pexels-photo-33194532.jpeg?auto=compress&cs=tinysrgb&w=900&h=675", href: "/play?game=Eco%E2%80%91Sort" },
              { title: "Cleaning Champs", img: "https://images.pexels.com/photos/2990641/pexels-photo-2990641.jpeg?auto=compress&cs=tinysrgb&w=900&h=675", href: "/play?game=Cleaning%20Champs" },
              { title: "Man vs Trash", img: "https://images.pexels.com/photos/18069362/pexels-photo-18069362.png?auto=compress&cs=tinysrgb&w=900&h=675", href: "/play?game=Man%20vs%20Trash", viewMore: true },
            ].map((g) => (
              <div key={g.title} className="group relative overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-xl hover:rotate-1">
                <img src={g.img} alt={g.title} className="h-full w-full object-cover aspect-[4/3] transition-transform duration-300 group-hover:scale-105 pixelate" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 flex items-center justify-center p-4">
                  {g.title === "Eco‑Sort" ? (
                    <a href="https://ecosp.netlify.app/" target="_blank" rel="noopener" aria-label="Play Eco‑Sort" className="absolute inset-0 cursor-pointer pointer-events-auto" />
                  ) : (
                    <Link to={g.href} target="_blank" rel="noopener" className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-emerald-700 shadow-lg">
                      <Play className="h-4 w-4" />
                      <span>Play {g.title}</span>
                    </Link>
                  )}
                </div>
                <div className="absolute left-3 bottom-3 font-arcade text-[10px] uppercase tracking-wide text-white [text-shadow:0_1px_2px_rgba(0,0,0,.9)]">{g.title}</div>
                {g.viewMore && (
                  <Link to="/games" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-emerald-700 shadow hover:bg-white">
                    View more →
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="quizzes-home" className="bg-neutral-50 border-b scroll-mt-24">
        <div className="container py-24">
          <h2 className="text-2xl font-bold text-emerald-900 font-arcade">Quizzes</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {[
              { title: "Waste Basics", img: "https://images.pexels.com/photos/19835567/pexels-photo-19835567.jpeg?auto=compress&cs=tinysrgb&w=900&h=675", href: "/quizzes" },
              { title: "Water & Sanitation", img: "https://images.pexels.com/photos/9246491/pexels-photo-9246491.jpeg?auto=compress&cs=tinysrgb&w=900&h=675", href: "/quizzes" },
              { title: "Energy & Climate", img: "https://images.pexels.com/photos/18328908/pexels-photo-18328908.jpeg?auto=compress&cs=tinysrgb&w=900&h=675", href: "/quizzes", viewMore: true },
            ].map((q) => (
              <div key={q.title} className="group relative overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-xl hover:-rotate-1">
                <img src={q.img} alt={q.title} className="h-full w-full object-cover aspect-[4/3] transition-transform duration-300 group-hover:scale-105 pixelate" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 flex items-center justify-center p-4">
                  <Link to={q.href} className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-emerald-700 shadow-lg">
                    Take Quiz {q.title}
                  </Link>
                </div>
                <div className="absolute left-3 bottom-3 font-arcade text-[10px] uppercase tracking-wide text-white [text-shadow:0_1px_2px_rgba(0,0,0,.9)]">{q.title}</div>
                {q.viewMore && (
                  <Link to="/quizzes" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-emerald-700 shadow hover:bg-white">
                    View more →
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="bg-neutral-100 border-b scroll-mt-24">
        <div className="container py-24">
          <h2 className="text-2xl font-bold text-emerald-900">Services</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border bg-white p-6 transition hover:shadow-md">
              <div className="text-sm font-semibold">Gamified Learning</div>
              <p className="mt-2 text-sm text-foreground/70">Curriculum‑aligned quizzes embedded into gameplay for Grades 4–10.</p>
            </div>
            <div className="rounded-xl border bg-white p-6 transition hover:shadow-md">
              <div className="text-sm font-semibold">Impact Verification</div>
              <p className="mt-2 text-sm text-foreground/70">Photo/location checks and partner logs for cleanups and plantation drives.</p>
            </div>
            <div className="rounded-xl border bg-white p-6 transition hover:shadow-md">
              <div className="text-sm font-semibold">Rewards & Leaderboards</div>
              <p className="mt-2 text-sm text-foreground/70">Surya redemptions and district/school leaderboards to motivate participation.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="faqs" className="bg-neutral-50 border-b scroll-mt-24">
        <div className="container py-24">
          <h2 className="text-2xl font-bold text-emerald-900">FAQs</h2>
          <div className="mt-6 max-w-3xl space-y-3">
            <details className="rounded-lg border bg-white p-4">
              <summary className="cursor-pointer font-medium">What age groups is GreenXP for?</summary>
              <p className="mt-2 text-sm text-foreground/70">Designed for Grades 4–10 with adaptive difficulty.</p>
            </details>
            <details className="rounded-lg border bg-white p-4">
              <summary className="cursor-pointer font-medium">How are Surya/Neer points used?</summary>
              <p className="mt-2 text-sm text-foreground/70">Surya points are personal rewards; Neer points unlock community drives at milestones.</p>
            </details>
            <details className="rounded-lg border bg-white p-4">
              <summary className="cursor-pointer font-medium">Do we need high internet speed?</summary>
              <p className="mt-2 text-sm text-foreground/70">No. The web build is optimized and quizzes work on low bandwidth.</p>
            </details>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-neutral-100 border-b scroll-mt-24">
        <div className="container py-24">
          <h2 className="text-2xl font-bold text-emerald-900">Contact</h2>
          <div className="mt-6 max-w-4xl rounded-xl border bg-white p-6">
            <p className="text-sm text-foreground/70">For partnerships and schools onboarding:</p>
            <p className="mt-1 font-semibold text-emerald-800">greenxp@gmail.com</p>
          </div>
        </div>
      </section>
    </div>
  );
}
