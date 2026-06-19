import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import hero from "@/assets/hero.webp";
import about from "@/assets/about.webp";
import investor from "@/assets/investor.webp";
import p1 from "@/assets/p1.webp";
import p2 from "@/assets/p2.webp";
import p2b from "@/assets/p2b.webp";
import p3 from "@/assets/p3.webp";
import p4 from "@/assets/p4.webp";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import hero4 from "@/assets/hero-4.jpg";
import logo from "@/assets/laurel-lodging-logo.png";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "preload", as: "image", href: hero, fetchpriority: "high" }],
  }),
  component: Index,
});

const BRANDS: { name: string; mark: React.ReactNode }[] = [
  {
    name: "HYATT",
    mark: (
      <svg viewBox="0 0 200 60" className="h-10 md:h-12 w-auto" aria-hidden>
        <text
          x="100"
          y="38"
          textAnchor="middle"
          className="fill-stone"
          style={{ fontFamily: "Georgia, serif", fontSize: 34, letterSpacing: 2, fontWeight: 300 }}
        >
          HYATT
        </text>
        <path
          d="M20,50 Q100,72 180,50"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          className="text-stone"
        />
      </svg>
    ),
  },
  {
    name: "HILTON",
    mark: (
      <svg viewBox="0 0 200 60" className="h-10 md:h-12 w-auto" aria-hidden>
        <rect
          x="34"
          y="10"
          width="132"
          height="40"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          className="text-stone"
        />
        <text
          x="100"
          y="38"
          textAnchor="middle"
          className="fill-stone"
          style={{ fontFamily: "Georgia, serif", fontSize: 22, fontWeight: 500 }}
        >
          Hilton
        </text>
      </svg>
    ),
  },
  {
    name: "MARRIOTT",
    mark: (
      <svg viewBox="0 0 200 60" className="h-10 md:h-12 w-auto" aria-hidden>
        <path
          d="M70,8 L100,46 L130,8 L130,46 L122,46 L122,28 L100,55 L78,28 L78,46 L70,46 Z"
          className="fill-stone"
        />
      </svg>
    ),
  },
  {
    name: "WYNDHAM",
    mark: (
      <svg viewBox="0 0 200 60" className="h-10 md:h-12 w-auto" aria-hidden>
        <text
          x="100"
          y="30"
          textAnchor="middle"
          className="fill-stone"
          style={{ fontFamily: "Georgia, serif", fontSize: 22, letterSpacing: 3, fontWeight: 400 }}
        >
          WYNDHAM
        </text>
        <path
          d="M20,40 Q100,56 180,40"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          className="text-stone"
        />
        <text
          x="100"
          y="52"
          textAnchor="middle"
          className="fill-stone"
          style={{ fontFamily: "Helvetica, sans-serif", fontSize: 7, letterSpacing: 2 }}
        >
          HOTELS &amp; RESORTS
        </text>
      </svg>
    ),
  },
  {
    name: "IHG",
    mark: (
      <svg viewBox="0 0 200 60" className="h-10 md:h-12 w-auto" aria-hidden>
        <text
          x="100"
          y="42"
          textAnchor="middle"
          className="fill-stone"
          style={{
            fontFamily: "Helvetica, Arial, sans-serif",
            fontSize: 34,
            letterSpacing: 4,
            fontWeight: 700,
          }}
        >
          IHG
        </text>
      </svg>
    ),
  },
  {
    name: "SONESTA",
    mark: (
      <svg viewBox="0 0 200 60" className="h-10 md:h-12 w-auto" aria-hidden>
        <text
          x="100"
          y="40"
          textAnchor="middle"
          className="fill-stone"
          style={{ fontFamily: "Georgia, serif", fontSize: 26, letterSpacing: 5, fontWeight: 300 }}
        >
          SONESTA
        </text>
      </svg>
    ),
  },
  {
    name: "CHOICE",
    mark: (
      <svg viewBox="0 0 200 60" className="h-10 md:h-12 w-auto" aria-hidden>
        <text
          x="100"
          y="36"
          textAnchor="middle"
          className="fill-stone"
          style={{
            fontFamily: "Helvetica, Arial, sans-serif",
            fontSize: 24,
            letterSpacing: 2,
            fontWeight: 800,
          }}
        >
          CHOICE
        </text>
        <text
          x="100"
          y="50"
          textAnchor="middle"
          className="fill-stone"
          style={{ fontFamily: "Helvetica, Arial, sans-serif", fontSize: 7, letterSpacing: 3 }}
        >
          HOTELS
        </text>
      </svg>
    ),
  },
  {
    name: "ACCOR",
    mark: (
      <svg viewBox="0 0 200 60" className="h-10 md:h-12 w-auto" aria-hidden>
        <path
          d="M100,8 L116,40 L84,40 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          className="text-stone"
        />
        <text
          x="100"
          y="54"
          textAnchor="middle"
          className="fill-stone"
          style={{
            fontFamily: "Helvetica, Arial, sans-serif",
            fontSize: 11,
            letterSpacing: 4,
            fontWeight: 600,
          }}
        >
          ACCOR
        </text>
      </svg>
    ),
  },
  {
    name: "RADISSON",
    mark: (
      <svg viewBox="0 0 200 60" className="h-10 md:h-12 w-auto" aria-hidden>
        <text
          x="100"
          y="38"
          textAnchor="middle"
          className="fill-stone"
          style={{ fontFamily: "Georgia, serif", fontSize: 22, letterSpacing: 4, fontWeight: 400 }}
        >
          RADISSON
        </text>
        <path d="M40,46 L160,46" stroke="currentColor" strokeWidth="0.8" className="text-stone" />
      </svg>
    ),
  },
  {
    name: "BEST WESTERN",
    mark: (
      <svg viewBox="0 0 200 60" className="h-10 md:h-12 w-auto" aria-hidden>
        <text
          x="100"
          y="30"
          textAnchor="middle"
          className="fill-stone"
          style={{
            fontFamily: "Helvetica, Arial, sans-serif",
            fontSize: 16,
            letterSpacing: 3,
            fontWeight: 700,
          }}
        >
          BEST
        </text>
        <text
          x="100"
          y="50"
          textAnchor="middle"
          className="fill-stone"
          style={{
            fontFamily: "Helvetica, Arial, sans-serif",
            fontSize: 16,
            letterSpacing: 3,
            fontWeight: 700,
          }}
        >
          WESTERN
        </text>
      </svg>
    ),
  },
];

const SERVICES = [
  {
    n: "01",
    t: "Hotel Operations",
    d: "Day-to-day operating excellence across fifty-plus branded properties.",
    img: p4,
  },
  {
    n: "02",
    t: "Deal Restructuring",
    d: "Re-engineering distressed capital stacks and lender negotiations.",
    img: p2,
  },
  {
    n: "03",
    t: "Asset Turnaround",
    d: "A ninety-day playbook proven to restore RevPAR and NOI.",
    img: p3,
  },
  {
    n: "04",
    t: "Consulting",
    d: "Advisory for owners, lenders, and institutional capital.",
    img: about,
  },
  { n: "05", t: "Procurement", d: "Volume purchasing power across the portfolio.", img: p1 },
  {
    n: "06",
    t: "Asset Management",
    d: "Institutional-grade oversight for ownership groups.",
    img: hero,
  },
];

const PROPERTIES = [
  {
    name: "DoubleTree Suites by Hilton",
    loc: "Mount Laurel, New Jersey",
    flag: "Hilton · Suites",
    year: "Acquired 2019",
    revpar: "+38%",
    img: p1,
    side: p2b,
    images: [p1, p2b, p3, p4],
    lat: 39.9364,
    lon: -74.9592,
    mapsUrl: "https://share.google/h77sOuU5ulzTlTOT7",
  },
  {
    name: "Holiday Inn Philadelphia–Cherry Hill",
    loc: "Cherry Hill, New Jersey",
    flag: "IHG · Premium",
    year: "Acquired 2017",
    revpar: "+24%",
    img: p3,
    side: p2b,
    images: [p3, p2b, p1, p2],
    lat: 39.9211,
    lon: -75.0414,
    mapsUrl: "https://share.google/olrCuihX99Xkkl2BU",
  },
  {
    name: "SpringHill Suites by Marriott",
    loc: "Plymouth Meeting, Pennsylvania",
    flag: "Marriott · Select Service",
    year: "Acquired 2021",
    revpar: "+41%",
    img: p2,
    side: p2b,
    images: [p2, p2b, p4, p1],
    lat: 40.1135,
    lon: -75.2877,
    mapsUrl: "https://share.google/U2SUpPo9RrjWy8YCm",
  },
  {
    name: "41 Lakefront Hotel",
    loc: "Geneva, New York",
    flag: "Wyndham · Trademark Collection",
    year: "Acquired 2015",
    revpar: "+29%",
    img: p4,
    side: p2b,
    images: [p4, p2b, p1, p3],
    lat: 42.8693,
    lon: -76.9783,
    mapsUrl: "https://share.google/lISNH4zsdDQ45VJCu",
  },
];

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, shown };
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 1.1s cubic-bezier(.2,.7,.2,1) ${delay}ms, transform 1.1s cubic-bezier(.2,.7,.2,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function HeroCarousel({ images, interval = 5000 }: { images: string[]; interval?: number }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % images.length), interval);
    return () => clearInterval(id);
  }, [images.length, interval]);
  return (
    <div className="absolute inset-0">
      {images.map((src, i) => (
        <img
          key={i}
          src={src}
          alt=""
          fetchPriority={i === 0 ? "high" : "low"}
          decoding="async"
          className={`absolute inset-0 w-full h-full object-cover slow-zoom transition-opacity duration-[1800ms] ease-in-out ${i === idx ? "opacity-65" : "opacity-0"}`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/30 to-ink/60 pointer-events-none" />
      <div className="absolute bottom-8 md:bottom-10 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIdx(i)}
            className={`h-[3px] rounded-full transition-all duration-500 ${i === idx ? "w-8 bg-gold" : "w-4 bg-ivory/40 hover:bg-ivory/70"}`}
          />
        ))}
      </div>
    </div>
  );
}

function Index() {
  const [scrollY, setScrollY] = useState(0);
  const [inPinned, setInPinned] = useState(false);
  useEffect(() => {
    let ticking = false;
    const compute = () => {
      ticking = false;
      setScrollY(window.scrollY);
      const vh = window.innerHeight;
      const hide = ["portfolio", "services"].some((id) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.top < vh * 0.5 && r.bottom > vh * 0.3;
      });
      setInPinned(hide);
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <main className="bg-ivory text-ink w-full">
      {/* NAV */}
      {(() => {
        const scrolled = scrollY > 20;
        return (
          <header
            className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,backdrop-filter,border-color,opacity,transform] duration-500 ${scrolled ? "bg-ink/95 backdrop-blur border-b border-ivory/10" : "mix-blend-difference"} ${inPinned ? "opacity-0 -translate-y-full pointer-events-none" : "opacity-100 translate-y-0"}`}
          >
            <div className="relative grid grid-cols-3 items-center gap-4 px-6 md:px-10 lg:px-14 py-6 md:py-7">
              <a
                href="#top"
                className="justify-self-start flex items-center"
                aria-label="Laurel Lodging"
              >
                <img
                  src={logo}
                  alt="Laurel Lodging"
                  className="h-6 md:h-7 w-auto object-contain brightness-0 invert"
                />
              </a>
              <nav className="hidden md:flex items-center justify-center gap-4 lg:gap-6 xl:gap-8 text-[10px] lg:text-[11px] tracking-[0.22em] lg:tracking-[0.26em] uppercase text-ivory justify-self-center whitespace-nowrap [text-shadow:0_1px_2px_rgba(0,0,0,0.55),0_0_14px_rgba(0,0,0,0.35)]">
                <a href="#services" className="hover:text-gold transition-colors">
                  Services
                </a>
                <a href="#portfolio" className="hover:text-gold transition-colors">
                  Portfolio
                </a>
                <a href="#team" className="hover:text-gold transition-colors">
                  Team
                </a>
                <a href="#about" className="hover:text-gold transition-colors">
                  About
                </a>
                <a href="#insights" className="hover:text-gold transition-colors">
                  Insights
                </a>
                <Link to="/careers" className="hover:text-gold transition-colors">
                  Careers
                </Link>
                <a href="#contact" className="hover:text-gold transition-colors">
                  Contact
                </a>
              </nav>
              <a
                href="/investors"
                className="text-[10px] md:text-[11px] tracking-[0.28em] uppercase text-ivory border-b border-ivory/40 pb-1 hover:border-gold hover:text-gold transition-colors whitespace-nowrap justify-self-end col-start-3 [text-shadow:0_1px_2px_rgba(0,0,0,0.55),0_0_14px_rgba(0,0,0,0.35)]"
              >
                Portal
              </a>
            </div>
          </header>
        );
      })()}

      {/* HERO */}
      <section id="top" className="relative min-h-[100vh] w-full overflow-hidden bg-charcoal">
        <div
          className="absolute inset-0"
          style={{
            transform: `scale(${1 + scrollY * 0.0004})`,
            transition: "transform 0.1s linear",
          }}
        >
          <HeroCarousel images={[hero1, hero2, hero3, hero4]} />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-charcoal/10 to-charcoal/70" />
        </div>

        <div className="relative z-10 min-h-[100vh] flex flex-col justify-between pt-32 pb-12 px-6 md:px-14">
          {/* eyebrow row */}
          <div className="flex justify-between items-start text-ivory">
            <div className="reveal">
              <p className="eyebrow text-ivory/70">
                <span className="rule bg-ivory/40" /> Vol. XXX · Est. 1993
              </p>
            </div>
            <div className="reveal hidden md:block text-right text-[11px] tracking-[0.28em] uppercase text-ivory/70">
              A Hospitality
              <br />
              Investment Firm
            </div>
          </div>

          {/* headline */}
          <div className="max-w-[1400px]" style={{ transform: `translateY(${scrollY * -0.15}px)` }}>
            <h1 className="font-serif text-ivory leading-[0.95] tracking-[-0.015em] text-[14vw] md:text-[10vw] reveal">
              Hospitality
              <br />
              <span className="italic font-light text-stone">assets</span> built
              <br />
              to endure.
            </h1>
          </div>

          {/* lower row */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
            <Reveal delay={400} className="max-w-md lg:ml-auto lg:order-2">
              <p className="text-ivory/85 text-[15px] leading-[1.7] font-light">
                Operations, restructuring, and asset turnaround under one accountable roof —
                institutional-grade hospitality for owners, lenders, and investors.
              </p>
              <div className="mt-8 flex items-center gap-8 text-[11px] tracking-[0.28em] uppercase text-ivory">
                <a href="#services" className="border-b border-gold pb-1 text-gold">
                  Disciplines
                </a>
                <a
                  href="/investors"
                  className="border-b border-ivory/40 pb-1 hover:border-gold hover:text-gold transition-colors"
                >
                  Investor Portal
                </a>
              </div>
            </Reveal>

            <Reveal delay={600} className="lg:order-1 grid grid-cols-3 gap-6 md:gap-14 lg:max-w-md">
              {[
                ["50+", "Properties"],
                ["$1.2B", "Transacted"],
                ["12", "States"],
              ].map(([n, l]) => (
                <div key={l}>
                  <div className="font-serif text-ivory text-3xl md:text-5xl leading-none">{n}</div>
                  <div className="mt-2 text-[10px] tracking-[0.28em] uppercase text-ivory/60">
                    {l}
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* BRAND WALL */}
      <section className="bg-ivory border-y border-stone/60 py-16 md:py-20 overflow-hidden">
        <Reveal className="px-6 md:px-14 mb-12 md:mb-16">
          <p className="eyebrow">
            <span className="rule" />
            Operating partners
          </p>
        </Reveal>
        <div className="relative group">
          <div className="flex marquee items-end" style={{ width: "max-content" }}>
            {[...BRANDS, ...BRANDS].map((b, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center gap-5 shrink-0 px-8 md:px-14 text-ink"
                style={{ width: "260px" }}
              >
                <div className="h-14 md:h-16 flex items-end justify-center [&_.fill-stone]:fill-ink [&_.text-stone]:text-ink">
                  {b.mark}
                </div>
                <div className="text-[11px] md:text-xs tracking-[0.32em] text-ink/80 whitespace-nowrap">
                  {b.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section id="about" className="relative bg-ivory py-32 md:py-48 px-6 md:px-14">
        <div className="grid grid-cols-12 gap-6 md:gap-10">
          <Reveal className="col-span-12 md:col-span-2">
            <p className="eyebrow">
              <span className="rule" />
              The Firm
            </p>
          </Reveal>
          <Reveal delay={150} className="col-span-12 md:col-span-9 md:col-start-3">
            <h2 className="font-serif text-[10vw] md:text-[6.5vw] leading-[0.98] tracking-[-0.02em]">
              The future of <span className="italic text-gold">hospitality</span> ownership —
              underwritten, operated, and held with conviction.
            </h2>
          </Reveal>
        </div>

        <div className="relative mt-24 md:mt-40 grid grid-cols-12 gap-6 md:gap-10">
          <Reveal className="col-span-12 md:col-span-7">
            <div className="relative aspect-[4/5] md:aspect-[3/4] overflow-hidden">
              <img
                src={about}
                alt="Laurel Lodging managed property interior"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>

          <div className="col-span-12 md:col-span-5 md:pt-32 relative">
            <Reveal delay={200} className="md:-ml-32 md:relative md:z-10 bg-ivory md:p-10">
              <p className="font-serif italic text-2xl md:text-3xl leading-snug text-ink/90">
                "A single accountable team to underwrite, acquire, stabilize, operate, and exit
                hotel assets — through every cycle since 1993."
              </p>
              <div className="mt-8 eyebrow">
                <span className="rule" />
                Office of the Principals
              </div>
            </Reveal>

            <div className="mt-20 md:mt-32 grid grid-cols-2 gap-y-14 gap-x-6">
              {[
                ["30+", "Years in market"],
                ["$1.2B", "Closed"],
                ["12", "States"],
                ["5", "Brand families"],
              ].map(([n, l], i) => (
                <Reveal key={l} delay={i * 120}>
                  <div className="font-serif text-6xl md:text-7xl leading-none text-ink">{n}</div>
                  <div className="mt-3 text-[10px] tracking-[0.28em] uppercase text-muted-foreground">
                    {l}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES — pinned vertical card-stack */}
      <ServicesPinned />

      {/* PORTFOLIO — pinned horizontal scroll */}
      <PortfolioPinned />

      {/* INVESTORS */}
      <section
        id="investors"
        className="relative bg-charcoal text-ivory py-32 md:py-48 overflow-hidden"
      >
        <div className="absolute inset-0 opacity-30">
          <img
            src={investor}
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/70" />
        </div>

        <div className="relative px-6 md:px-14 grid grid-cols-12 gap-6 md:gap-10">
          <Reveal className="col-span-12 md:col-span-3">
            <p className="eyebrow text-ivory/60">
              <span className="rule bg-ivory/40" />
              Investor Relations
            </p>
          </Reveal>

          <Reveal delay={150} className="col-span-12 md:col-span-9">
            <h2 className="font-serif text-[9vw] md:text-[5vw] leading-[1] tracking-[-0.02em] text-ivory">
              Private capital,
              <br />
              <span className="italic text-gold">institutional</span> reporting.
            </h2>
            <p className="mt-12 max-w-xl text-ivory/70 font-light leading-relaxed">
              P&amp;Ls, K-1 tax forms, and quarterly distributions — organized by property and
              vintage, accessible through a secure principal portal.
            </p>
          </Reveal>

          {/* dashboard mock */}
          <Reveal delay={300} className="col-span-12 md:col-span-10 md:col-start-3 mt-24 md:mt-32">
            <div className="bg-ink/80 backdrop-blur border border-ivory/10 p-8 md:p-12">
              <div className="flex items-baseline justify-between border-b border-ivory/10 pb-6">
                <div>
                  <div className="text-[10px] tracking-[0.28em] uppercase text-ivory/50">
                    Quarterly Distribution
                  </div>
                  <div className="font-serif text-4xl md:text-5xl mt-3 text-ivory">
                    $ 18,420,000
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] tracking-[0.28em] uppercase text-ivory/50">
                    Q4 · MMXXV
                  </div>
                  <div className="font-serif text-2xl mt-3 text-gold">+12.4%</div>
                </div>
              </div>

              {/* chart bars */}
              <div className="mt-10 flex items-end gap-3 h-32">
                {[40, 55, 48, 62, 70, 58, 75, 68, 82, 76, 88, 95].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-gradient-to-t from-gold/60 to-gold/20"
                    style={{
                      height: `${h}%`,
                      animation: `reveal-up 1.4s cubic-bezier(.2,.7,.2,1) ${i * 60}ms both`,
                    }}
                  />
                ))}
              </div>
              <div className="mt-3 flex justify-between text-[10px] tracking-[0.28em] uppercase text-ivory/40">
                <span>Jan</span>
                <span>Apr</span>
                <span>Jul</span>
                <span>Oct</span>
                <span>Dec</span>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-4 sm:gap-8 border-t border-ivory/10 pt-8">
                {[
                  ["NOI", "$ 42.8M"],
                  ["Occupancy", "78.4%"],
                  ["ADR", "$ 214"],
                ].map(([l, v]) => (
                  <div key={l}>
                    <div className="text-[9px] sm:text-[10px] tracking-[0.28em] uppercase text-ivory/50">
                      {l}
                    </div>
                    <div className="font-serif text-xl sm:text-2xl md:text-3xl mt-2 text-ivory whitespace-nowrap">
                      {v}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-8">
              <a
                href="#"
                className="text-[11px] tracking-[0.28em] uppercase text-gold border-b border-gold pb-1"
              >
                Enter the portal →
              </a>
              <a
                href="#"
                className="text-[11px] tracking-[0.28em] uppercase text-ivory/70 border-b border-ivory/30 pb-1 hover:text-gold hover:border-gold transition-colors"
              >
                Request access
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-ivory text-ink py-24 md:py-40 px-6 md:px-14">
        <div className="grid grid-cols-12 gap-6 md:gap-10">
          <div className="col-span-12 md:col-span-6">
            <p className="eyebrow">
              <span className="rule" />
              Colophon
            </p>
            <img
              src={logo}
              alt="Laurel Lodging"
              className="mt-8 w-full max-w-xs md:max-w-sm h-auto object-contain"
            />
            <p className="mt-10 max-w-sm text-sm text-muted-foreground leading-relaxed">
              A vertically integrated hospitality investment and operations firm, held privately
              since 1993.
            </p>
          </div>

          <div className="col-span-6 md:col-span-2 md:col-start-7">
            <p className="eyebrow">
              <span className="rule" />
              Index
            </p>
            <ul className="mt-8 space-y-3 text-sm">
              <li>
                <a href="#about" className="hover:text-gold transition-colors">
                  Firm
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-gold transition-colors">
                  Disciplines
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-gold transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="/investors" className="hover:text-gold transition-colors">
                  Investors
                </a>
              </li>
              <li>
                <Link to="/careers" className="hover:text-gold transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-6 md:col-span-2">
            <p className="eyebrow">
              <span className="rule" />
              Office
            </p>
            <p className="mt-8 text-sm leading-relaxed">
              1100 Lake Drive
              <br />
              Cherry Hill, NJ
            </p>
          </div>

          <div className="col-span-12 md:col-span-3">
            <p className="eyebrow">
              <span className="rule" />
              Contact
            </p>
            <ul className="mt-8 space-y-3 text-sm leading-relaxed">
              <li>
                <a
                  href="tel:+18005551993"
                  className="border-b border-ink/30 hover:text-gold hover:border-gold transition-colors"
                >
                  +1 (800) 555-1993
                </a>
              </li>
              <li>
                <a
                  href="mailto:ir@laurel.co"
                  className="border-b border-ink/30 hover:text-gold hover:border-gold transition-colors"
                >
                  ir@laurel.co
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-32 pt-8 border-t border-stone flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-[10px] tracking-[0.28em] uppercase text-muted-foreground">
          <span>
            © Laurel Lodging | Powered by{" "}
            <a
              href="https://diwizon.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-gold transition-colors"
            >
              Diwizon
            </a>
          </span>
          <span className="font-serif italic normal-case tracking-normal text-sm">
            Hospitality, with conviction.
          </span>
        </div>
      </footer>
    </main>
  );
}

function PropertyGallery({
  images,
  alt,
  eager = false,
}: {
  images: string[];
  alt: string;
  eager?: boolean;
}) {
  const [idx, setIdx] = useState(0);
  const total = images.length;
  const go = (dir: 1 | -1) => (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setIdx((i) => (i + dir + total) % total);
  };
  return (
    <div className="absolute inset-0 overflow-hidden">
      {images.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={`${alt} — image ${i + 1}`}
          loading={eager && i === 0 ? "eager" : "lazy"}
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-out"
          style={{ opacity: i === idx ? 1 : 0 }}
        />
      ))}
      {total > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous image"
            onClick={go(-1)}
            className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 z-20 grid place-items-center h-9 w-9 md:h-11 md:w-11 rounded-full bg-ink/40 hover:bg-ink/70 text-ivory backdrop-blur-sm border border-ivory/20 transition-colors"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={go(1)}
            className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 z-20 grid place-items-center h-9 w-9 md:h-11 md:w-11 rounded-full bg-ink/40 hover:bg-ink/70 text-ivory backdrop-blur-sm border border-ivory/20 transition-colors"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
          <div className="absolute top-0 left-0 right-0 z-20 px-4 md:px-6 pt-4 md:pt-5 flex items-center gap-3">
            <div className="flex-1 flex items-center gap-1.5">
              {images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Show image ${i + 1}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    setIdx(i);
                  }}
                  className="group/seg relative flex-1 h-1 rounded-full bg-ivory/25 overflow-hidden cursor-pointer"
                >
                  <span
                    className="absolute inset-y-0 left-0 bg-gold transition-[width] duration-500 ease-out"
                    style={{ width: i < idx ? "100%" : i === idx ? "100%" : "0%" }}
                  />
                </button>
              ))}
            </div>
            <span className="text-[10px] tracking-[0.28em] uppercase text-ivory/80 whitespace-nowrap tabular-nums">
              {String(idx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          </div>
        </>
      )}
    </div>
  );
}

function MiniMap({
  lat,
  lon,
  label,
  mapsUrl,
}: {
  lat: number;
  lon: number;
  label: string;
  mapsUrl?: string;
}) {
  return (
    <a
      href={mapsUrl ?? `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      aria-label={`Open map for ${label}`}
      className="pointer-events-auto group/map relative block w-28 h-20 md:w-40 md:h-24 overflow-hidden rounded-md border border-ivory/30 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] bg-ink/40 backdrop-blur-sm hover:border-gold/70 transition-colors"
    >
      <iframe
        title={`Map of ${label}`}
        src={`https://maps.google.com/maps?q=${lat},${lon}&z=15&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 w-full h-full pointer-events-none border-0"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent px-2 pt-3 pb-1 flex items-center gap-1">
        <svg
          width="10"
          height="10"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-gold shrink-0"
        >
          <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
        <span className="text-[8px] md:text-[9px] tracking-[0.22em] uppercase text-ivory/90 truncate">
          Map
        </span>
      </div>
    </a>
  );
}

function PortfolioPinned() {
  const isMobile = useIsMobile();
  if (isMobile) return <PortfolioMobile />;
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [x, setX] = useState(0);
  const [maxX, setMaxX] = useState(0);
  const [locked, setLocked] = useState(false);

  // Compute max horizontal distance
  useEffect(() => {
    const calc = () => {
      const track = trackRef.current;
      if (!track) return;
      setMaxX(Math.max(0, track.scrollWidth - window.innerWidth));
    };
    calc();
    const ro = new ResizeObserver(calc);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", calc);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", calc);
    };
  }, []);

  // Lock only when ENTERING the section (crossing its edge), never re-lock after release
  const prevTopRef = useRef<number | null>(null);
  const xLiveRef = useRef(0);
  useEffect(() => {
    xLiveRef.current = x;
  }, [x]);

  useEffect(() => {
    const onScroll = () => {
      const section = sectionRef.current;
      if (!section || locked) {
        prevTopRef.current = null;
        return;
      }
      const rect = section.getBoundingClientRect();
      const prevTop = prevTopRef.current;
      prevTopRef.current = rect.top;
      if (prevTop === null) return;

      // Entering from above (scrolling down) — only if horizontal not yet finished
      if (prevTop > 0 && rect.top <= 0 && xLiveRef.current < maxX) {
        window.scrollTo({ top: window.scrollY + rect.top, behavior: "auto" });
        setLocked(true);
        return;
      }
      // Entering from below (scrolling up) — only if horizontal not already at start
      if (prevTop < 0 && rect.top >= 0 && xLiveRef.current > 0) {
        window.scrollTo({ top: window.scrollY + rect.top, behavior: "auto" });
        setLocked(true);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [locked, maxX]);

  // While locked: hijack wheel/touch to drive horizontal scroll; release at bounds
  useEffect(() => {
    if (!locked) return;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";

    let currentX = x;
    let lastTouchY = 0;

    const release = (direction: 1 | -1) => {
      html.style.overflow = prevOverflow;
      setLocked(false);
      // Nudge the page so the next scroll continues naturally in the same direction
      requestAnimationFrame(() => window.scrollBy({ top: direction * 2, behavior: "auto" }));
    };

    const advance = (delta: number) => {
      const next = Math.min(maxX, Math.max(0, currentX + delta));
      if (next === currentX) {
        if (delta > 0 && currentX >= maxX) release(1);
        else if (delta < 0 && currentX <= 0) release(-1);
        return;
      }
      currentX = next;
      setX(next);
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      advance(e.deltaY || e.deltaX);
    };
    const onTouchStart = (e: TouchEvent) => {
      lastTouchY = e.touches[0].clientY;
    };
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      const y = e.touches[0].clientY;
      advance((lastTouchY - y) * 1.4);
      lastTouchY = y;
    };
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowDown", "PageDown", " "].includes(e.key)) {
        e.preventDefault();
        advance(80);
      } else if (["ArrowUp", "PageUp"].includes(e.key)) {
        e.preventDefault();
        advance(-80);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKey);

    return () => {
      html.style.overflow = prevOverflow;
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
    };
  }, [locked, maxX]);

  const progress = maxX > 0 ? x / maxX : 0;
  const activeIdx = Math.min(PROPERTIES.length - 1, Math.floor(progress * PROPERTIES.length));

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="bg-ivory relative h-screen w-full overflow-hidden flex flex-col"
    >
      {/* Header */}
      <div className="px-6 md:px-14 pt-20 md:pt-24 pb-6 md:pb-8 grid grid-cols-12 gap-6 md:gap-10 shrink-0">
        <div className="col-span-12 md:col-span-3">
          <p className="eyebrow">
            <span className="rule" />
            Portfolio
          </p>
        </div>
        <div className="col-span-12 md:col-span-9 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <h2 className="font-serif text-[7vw] md:text-[3.6vw] leading-[1] tracking-[-0.02em]">
            A collection of <span className="italic text-gold">considered</span> places.
          </h2>
          <p className="max-w-xs text-sm text-muted-foreground">
            Scroll to glide through the portfolio — one property at a time.
          </p>
        </div>
      </div>

      {/* Horizontal track — one slide ≈ one viewport */}
      <div className="relative z-10 flex-1 min-h-0 overflow-hidden">
        <div
          ref={trackRef}
          className="absolute inset-y-0 left-0 flex h-full will-change-transform"
          style={{
            transform: `translate3d(${-x}px,0,0)`,
            transition: "transform 350ms cubic-bezier(.2,.7,.2,1)",
          }}
        >
          {PROPERTIES.map((p, i) => (
            <div
              key={p.name}
              className="relative flex h-full w-screen shrink-0 items-center justify-center px-4 py-4 md:w-[55vw] md:px-8 md:py-8"
            >
              <article className="group relative aspect-[3/4] md:aspect-[16/10] max-h-full w-full overflow-hidden">
                <PropertyGallery images={p.images} alt={p.name} />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent z-10" />
                <div className="pointer-events-none absolute inset-0 flex flex-col justify-end p-5 md:p-10 text-ivory z-10">
                  <p className="eyebrow text-ivory/80">
                    <span className="rule bg-ivory/40" />
                    {String(i + 1).padStart(2, "0")} / {String(PROPERTIES.length).padStart(2, "0")}{" "}
                    · {p.flag}
                  </p>
                  <div className="mt-3 flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="font-serif text-2xl md:text-5xl leading-[1.05] tracking-[-0.01em]">
                        {p.name}
                      </h3>
                      <p className="mt-2 text-xs md:text-base text-ivory/70">{p.loc}</p>
                    </div>
                    <div className="shrink-0">
                      <MiniMap lat={p.lat} lon={p.lon} label={p.name} mapsUrl={p.mapsUrl} />
                    </div>
                  </div>
                </div>
              </article>
            </div>
          ))}
          <div className="flex h-full w-screen md:w-[40vw] shrink-0 items-center justify-center px-6">
            <a
              href="#"
              className="font-serif italic text-3xl md:text-5xl whitespace-nowrap border-b border-ink/30 pb-2 hover:text-gold hover:border-gold transition-colors"
            >
              The full portfolio →
            </a>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="px-6 md:px-14 py-6 md:py-8 flex items-center gap-6 shrink-0">
        <span className="text-[10px] tracking-[0.28em] uppercase text-muted-foreground whitespace-nowrap">
          {String(activeIdx + 1).padStart(2, "0")} / {String(PROPERTIES.length).padStart(2, "0")}
        </span>
        <div className="h-px flex-1 bg-ink/10 relative overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 bg-gold"
            style={{ width: `${Math.min(100, Math.max(0, progress * 100))}%` }}
          />
        </div>
        <span className="text-[10px] tracking-[0.28em] uppercase text-muted-foreground whitespace-nowrap hidden sm:inline">
          Scroll to glide
        </span>
      </div>
    </section>
  );
}

function ServicesPinned() {
  const isMobile = useIsMobile();
  if (isMobile) return <ServicesMobile />;
  const sectionRef = useRef<HTMLElement | null>(null);
  const STEP = 600; // pixels of scroll-gesture per service
  const maxX = (SERVICES.length - 1) * STEP;
  const [x, setX] = useState(0);
  const [locked, setLocked] = useState(false);

  const prevTopRef = useRef<number | null>(null);
  const xLiveRef = useRef(0);
  useEffect(() => {
    xLiveRef.current = x;
  }, [x]);

  useEffect(() => {
    const onScroll = () => {
      const section = sectionRef.current;
      if (!section || locked) {
        prevTopRef.current = null;
        return;
      }
      const rect = section.getBoundingClientRect();
      const prevTop = prevTopRef.current;
      prevTopRef.current = rect.top;
      if (prevTop === null) return;
      if (prevTop > 0 && rect.top <= 0 && xLiveRef.current < maxX) {
        window.scrollTo({ top: window.scrollY + rect.top, behavior: "auto" });
        setLocked(true);
        return;
      }
      if (prevTop < 0 && rect.top >= 0 && xLiveRef.current > 0) {
        window.scrollTo({ top: window.scrollY + rect.top, behavior: "auto" });
        setLocked(true);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [locked, maxX]);

  useEffect(() => {
    if (!locked) return;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";

    let currentX = x;
    let lastTouchY = 0;

    const release = (direction: 1 | -1) => {
      html.style.overflow = prevOverflow;
      setLocked(false);
      requestAnimationFrame(() => window.scrollBy({ top: direction * 2, behavior: "auto" }));
    };
    const advance = (delta: number) => {
      const next = Math.min(maxX, Math.max(0, currentX + delta));
      if (next === currentX) {
        if (delta > 0 && currentX >= maxX) release(1);
        else if (delta < 0 && currentX <= 0) release(-1);
        return;
      }
      currentX = next;
      setX(next);
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      advance(e.deltaY || e.deltaX);
    };
    const onTouchStart = (e: TouchEvent) => {
      lastTouchY = e.touches[0].clientY;
    };
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      const y = e.touches[0].clientY;
      advance((lastTouchY - y) * 1.4);
      lastTouchY = y;
    };
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowDown", "PageDown", " "].includes(e.key)) {
        e.preventDefault();
        advance(80);
      } else if (["ArrowUp", "PageUp"].includes(e.key)) {
        e.preventDefault();
        advance(-80);
      }
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = prevOverflow;
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
    };
  }, [locked, maxX]);

  // Float index 0..N-1 for smooth animation
  // Magnetic easing — cards "stick" near their slot and snap through the gap
  const raw = x / STEP;
  const base = Math.floor(raw);
  const t = raw - base;
  const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const f = base + eased;
  const activeIdx = Math.min(SERVICES.length - 1, Math.round(f));

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative bg-ink text-ivory h-screen w-full overflow-hidden"
    >
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-30 px-6 md:px-14 pt-14 md:pt-20 grid grid-cols-12 gap-4 md:gap-10 pointer-events-none">
        <div className="col-span-12 md:col-span-3">
          <p className="eyebrow text-ivory/60">
            <span className="rule bg-ivory/40" />
            Disciplines
          </p>
        </div>
        <div className="hidden md:block md:col-span-9">
          <h2 className="font-serif text-ivory text-[7vw] md:text-[3.6vw] leading-[1] tracking-[-0.02em] max-w-2xl">
            Operational excellence meets <span className="italic text-gold">investment</span>{" "}
            discipline.
          </h2>
        </div>
      </div>

      {/* Horizontal card carousel */}
      <div className="absolute left-0 right-0 top-[24vh] bottom-[12vh] flex items-center justify-center [perspective:1600px]">
        {SERVICES.map((s, i) => {
          const offset = i - f;
          const abs = Math.abs(offset);
          const visible = abs < 2.2;
          const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
          const translateX = offset * (isMobile ? 92 : 46); // vw — push neighbors further off on mobile
          const scale = 1 - Math.min(0.28, abs * 0.12);
          const opacity = abs > 2 ? 0 : Math.max(0.15, 1 - abs * 0.35);
          const rotateY = Math.max(-22, Math.min(22, -offset * 12));
          const blur = Math.min(6, Math.max(0, abs - 0.2) * 3);
          const z = 100 - Math.round(abs * 10);
          return (
            <article
              key={s.t}
              className="absolute w-[84vw] md:w-[42vw] lg:w-[34vw] h-full max-h-[58vh] md:max-h-[62vh] will-change-transform"
              style={{
                transform: `translate3d(${translateX}vw, 0, 0) scale(${scale}) rotateY(${rotateY}deg)`,
                opacity,
                filter: blur ? `blur(${blur}px)` : "none",
                zIndex: z,
                visibility: visible ? "visible" : "hidden",
                transition:
                  "transform 600ms cubic-bezier(.22,.8,.2,1), opacity 500ms ease, filter 500ms ease",
                pointerEvents: i === activeIdx ? "auto" : "none",
                transformStyle: "preserve-3d",
              }}
            >
              <div className="relative h-full w-full overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
                <img
                  src={s.img}
                  alt={s.t}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                <div className="absolute inset-0 grid grid-cols-12 gap-3 md:gap-10 p-5 md:p-12 content-end">
                  <div className="col-span-12 md:col-span-2">
                    <span className="font-serif text-xl md:text-5xl text-gold/90">{s.n}</span>
                  </div>
                  <div className="col-span-12 md:col-span-10 min-w-0">
                    <h3 className="font-serif leading-[1.05] tracking-[-0.02em] break-words [text-wrap:balance] text-[clamp(1.4rem,5vw,2.6rem)] md:text-[clamp(1.6rem,2.8vw,3rem)]">
                      {s.t}
                    </h3>
                    <p className="mt-3 md:mt-6 max-w-md text-[clamp(0.78rem,3.4vw,0.95rem)] md:text-base text-ivory/80 font-light leading-snug md:leading-relaxed break-words">
                      {s.d}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Progress rail */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3">
        {SERVICES.map((_, i) => (
          <span
            key={i}
            className="h-px transition-all duration-500"
            style={{
              width: i === activeIdx ? 48 : 16,
              backgroundColor: i === activeIdx ? "var(--gold)" : "rgba(246,242,236,0.3)",
            }}
          />
        ))}
      </div>
      <div className="absolute bottom-10 right-6 md:right-14 z-30 text-[10px] tracking-[0.28em] uppercase text-ivory/60">
        {SERVICES[activeIdx].n} / {String(SERVICES.length).padStart(2, "0")}
      </div>
    </section>
  );
}

function PortfolioMobile() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const idx = Math.round(el.scrollLeft / el.clientWidth);
        setActiveIdx(Math.min(PROPERTIES.length - 1, Math.max(0, idx)));
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="portfolio" className="bg-ivory relative w-full py-16">
      <div className="px-6 pb-6">
        <p className="eyebrow">
          <span className="rule" />
          Portfolio
        </p>
        <h2 className="mt-3 font-serif text-[7vw] leading-[1] tracking-[-0.02em]">
          A collection of <span className="italic text-gold">considered</span> places.
        </h2>
        <p className="mt-4 text-sm text-muted-foreground">Swipe to glide through the portfolio.</p>
      </div>
      <div
        ref={scrollerRef}
        className="flex overflow-x-auto snap-x snap-mandatory scrollbar-none"
        style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}
      >
        {PROPERTIES.map((p, i) => (
          <div key={p.name} className="snap-center shrink-0 w-screen px-4">
            <article className="relative aspect-[3/4] w-full overflow-hidden">
              <PropertyGallery images={p.images} alt={p.name} />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent z-10" />
              <div className="pointer-events-none absolute inset-0 flex flex-col justify-end p-5 text-ivory z-10">
                <p className="eyebrow text-ivory/80">
                  <span className="rule bg-ivory/40" />
                  {String(i + 1).padStart(2, "0")} / {String(PROPERTIES.length).padStart(2, "0")} ·{" "}
                  {p.flag}
                </p>
                <div className="mt-3 flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="font-serif text-2xl leading-[1.05] tracking-[-0.01em]">
                      {p.name}
                    </h3>
                    <p className="mt-2 text-xs text-ivory/70">{p.loc}</p>
                  </div>
                  <div className="shrink-0">
                    <MiniMap lat={p.lat} lon={p.lon} label={p.name} mapsUrl={p.mapsUrl} />
                  </div>
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
      <div className="px-6 pt-6 flex items-center gap-6">
        <span className="text-[10px] tracking-[0.28em] uppercase text-muted-foreground whitespace-nowrap">
          {String(activeIdx + 1).padStart(2, "0")} / {String(PROPERTIES.length).padStart(2, "0")}
        </span>
        <div className="h-px flex-1 bg-ink/10 relative overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 bg-gold transition-[width] duration-300"
            style={{ width: `${((activeIdx + 1) / PROPERTIES.length) * 100}%` }}
          />
        </div>
      </div>
    </section>
  );
}

function ServicesMobile() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const idx = Math.round(el.scrollLeft / el.clientWidth);
        setActiveIdx(Math.min(SERVICES.length - 1, Math.max(0, idx)));
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="services" className="relative bg-ink text-ivory w-full py-16">
      <div className="px-6 pb-6">
        <p className="eyebrow text-ivory/60">
          <span className="rule bg-ivory/40" />
          Disciplines
        </p>
        <h2 className="mt-3 font-serif text-ivory text-[7vw] leading-[1] tracking-[-0.02em]">
          Operational excellence meets <span className="italic text-gold">investment</span>{" "}
          discipline.
        </h2>
      </div>
      <div
        ref={scrollerRef}
        className="flex overflow-x-auto snap-x snap-mandatory scrollbar-none"
        style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}
      >
        {SERVICES.map((s) => (
          <div key={s.t} className="snap-center shrink-0 w-screen px-4">
            <article className="relative aspect-[3/4] w-full overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
              <img
                src={s.img}
                alt={s.t}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <div className="absolute inset-0 grid grid-cols-12 gap-3 p-5 content-end">
                <div className="col-span-12">
                  <span className="font-serif text-xl text-gold/90">{s.n}</span>
                </div>
                <div className="col-span-12 min-w-0">
                  <h3 className="font-serif leading-[1.05] tracking-[-0.02em] break-words [text-wrap:balance] text-[clamp(1.4rem,6vw,2.2rem)]">
                    {s.t}
                  </h3>
                  <p className="mt-3 max-w-md text-[clamp(0.8rem,3.6vw,1rem)] text-ivory/80 font-light leading-snug break-words">
                    {s.d}
                  </p>
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
      <div className="mt-8 flex items-center justify-center gap-3">
        {SERVICES.map((_, i) => (
          <span
            key={i}
            className="h-px transition-all duration-500"
            style={{
              width: i === activeIdx ? 48 : 16,
              backgroundColor: i === activeIdx ? "var(--gold)" : "rgba(246,242,236,0.3)",
            }}
          />
        ))}
      </div>
    </section>
  );
}
