import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Lock, FolderOpen, FileText, Receipt, ArrowLeft } from "lucide-react";
import logo from "@/assets/laurel-lodging-logo.png";

export const Route = createFileRoute("/investors")({
  head: () => ({
    meta: [
      { title: "Investor Portal — Laurel Lodging" },
      {
        name: "description",
        content:
          "Secure access to property-level financials, K-1 forms, and quarterly reports for Laurel Lodging investors.",
      },
      { property: "og:title", content: "Investor Portal — Laurel Lodging" },
      {
        property: "og:description",
        content: "Secure access to property-level financials, K-1 forms, and quarterly reports.",
      },
    ],
  }),
  component: InvestorsPage,
});

type Stage = "email" | "code" | "in";

function InvestorsPage() {
  const [stage, setStage] = useState<Stage>("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const sendCode = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setStage("code");
  };

  const verifyCode = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!/^\d{6}$/.test(code)) {
      setError("Enter the 6-digit code we emailed you.");
      return;
    }
    setStage("in");
  };

  return (
    <main className="bg-ivory text-ink w-full min-h-screen">
      {/* HEADER */}
      <header className="bg-ink">
        <div className="grid grid-cols-3 items-center gap-4 px-6 md:px-10 lg:px-14 py-6 md:py-7">
          <Link to="/" className="justify-self-start flex items-center" aria-label="Laurel Lodging">
            <img
              src={logo}
              alt="Laurel Lodging"
              className="h-6 md:h-7 w-auto object-contain brightness-0 invert"
            />
          </Link>
          <nav className="hidden md:flex items-center justify-center gap-6 lg:gap-10 text-[10px] lg:text-[11px] tracking-[0.28em] uppercase text-ivory/90 justify-self-center whitespace-nowrap">
            <Link to="/" hash="about" className="hover:text-gold transition-colors">
              Firm
            </Link>
            <Link to="/" hash="services" className="hover:text-gold transition-colors">
              Disciplines
            </Link>
            <Link to="/" hash="portfolio" className="hover:text-gold transition-colors">
              Portfolio
            </Link>
            <Link to="/investors" className="text-gold">
              Investors
            </Link>
          </nav>
          <Link
            to="/"
            className="text-[10px] md:text-[11px] tracking-[0.28em] uppercase text-ivory/80 hover:text-gold transition-colors justify-self-end inline-flex items-center gap-2"
          >
            <ArrowLeft className="h-3 w-3" /> Home
          </Link>
        </div>
      </header>

      {/* HERO BAND */}
      <section className="bg-ink text-ivory">
        <div className="px-6 md:px-10 lg:px-14 pt-16 md:pt-24 pb-20 md:pb-28 max-w-6xl">
          <p className="eyebrow text-gold mb-6">
            <span className="rule bg-gold" />
            Investor Relations
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.02] tracking-tight">
            Investor Portal
          </h1>
          <p className="mt-6 md:mt-8 max-w-2xl text-base md:text-lg text-ivory/75 font-light leading-relaxed">
            Secure access to property-level financials, K-1 forms, and quarterly reports.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="px-6 md:px-10 lg:px-14 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 max-w-6xl">
          {/* LOGIN CARD */}
          <div className="bg-background border border-border/70 rounded-sm p-8 md:p-10 shadow-[0_30px_80px_-40px_rgba(28,43,58,0.25)]">
            <div className="h-12 w-12 grid place-items-center rounded-sm bg-ink/5 border border-border mb-6">
              <Lock className="h-5 w-5 text-ink/70" />
            </div>

            {stage === "email" && (
              <>
                <h2 className="font-serif text-2xl md:text-3xl text-ink">Sign in to your portal</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  We'll email you a 6-digit code, no password required.
                </p>
                <form onSubmit={sendCode} className="mt-8 space-y-5">
                  <div>
                    <label className="block text-[10px] tracking-[0.28em] uppercase text-ink/60 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="investor@example.com"
                      className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-ink placeholder:text-ink/30 transition-colors"
                    />
                  </div>
                  {error && <p className="text-xs text-destructive">{error}</p>}
                  <button
                    type="submit"
                    className="w-full bg-ink text-ivory text-[11px] tracking-[0.32em] uppercase py-4 rounded-sm hover:bg-gold transition-colors"
                  >
                    Send code
                  </button>
                </form>

                <div className="my-8 flex items-center gap-4">
                  <div className="flex-1 h-px bg-border" />
                  <span className="text-[10px] tracking-[0.32em] uppercase text-ink/40">
                    Testing
                  </span>
                  <div className="flex-1 h-px bg-border" />
                </div>

                <button
                  onClick={() => setStage("in")}
                  className="w-full border border-border text-[11px] tracking-[0.32em] uppercase py-4 rounded-sm text-ink hover:border-ink hover:bg-ink hover:text-ivory transition-colors"
                >
                  Skip login (demo)
                </button>

                <p className="mt-8 text-center text-sm text-muted-foreground">
                  Don't have access?{" "}
                  <a
                    href="#request"
                    className="text-ink underline underline-offset-4 decoration-gold hover:text-gold transition-colors"
                  >
                    Request an account
                  </a>
                </p>
              </>
            )}

            {stage === "code" && (
              <>
                <h2 className="font-serif text-2xl md:text-3xl text-ink">Enter your code</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  We sent a 6-digit code to <span className="text-ink">{email}</span>.
                </p>
                <form onSubmit={verifyCode} className="mt-8 space-y-5">
                  <div>
                    <label className="block text-[10px] tracking-[0.28em] uppercase text-ink/60 mb-2">
                      Verification code
                    </label>
                    <input
                      inputMode="numeric"
                      maxLength={6}
                      value={code}
                      onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                      placeholder="••••••"
                      className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-ink text-center text-2xl tracking-[0.6em] placeholder:text-ink/20 font-serif transition-colors"
                    />
                  </div>
                  {error && <p className="text-xs text-destructive">{error}</p>}
                  <button
                    type="submit"
                    className="w-full bg-ink text-ivory text-[11px] tracking-[0.32em] uppercase py-4 rounded-sm hover:bg-gold transition-colors"
                  >
                    Verify & sign in
                  </button>
                </form>
                <button
                  onClick={() => {
                    setStage("email");
                    setCode("");
                  }}
                  className="mt-6 text-xs tracking-[0.2em] uppercase text-ink/60 hover:text-gold transition-colors"
                >
                  ← Use a different email
                </button>
              </>
            )}

            {stage === "in" && (
              <>
                <h2 className="font-serif text-2xl md:text-3xl text-ink">Welcome back</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  You're signed in to the demo portal. Your documents will appear here as they're
                  released.
                </p>
                <div className="mt-8 space-y-3">
                  {[
                    { t: "Q3 2026 — Portfolio summary", d: "PDF · 2.4 MB" },
                    { t: "K-1 — Tax year 2025", d: "PDF · 480 KB" },
                    { t: "Holiday Inn Cherry Hill — Property report", d: "PDF · 1.1 MB" },
                  ].map((doc) => (
                    <div
                      key={doc.t}
                      className="flex items-center justify-between border border-border rounded-sm px-4 py-3"
                    >
                      <div>
                        <p className="text-sm text-ink">{doc.t}</p>
                        <p className="text-xs text-muted-foreground">{doc.d}</p>
                      </div>
                      <button className="text-[10px] tracking-[0.28em] uppercase text-ink/70 hover:text-gold transition-colors">
                        Download
                      </button>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => {
                    setStage("email");
                    setEmail("");
                    setCode("");
                  }}
                  className="mt-8 text-xs tracking-[0.2em] uppercase text-ink/60 hover:text-gold transition-colors"
                >
                  Sign out
                </button>
              </>
            )}
          </div>

          {/* RIGHT — WHAT'S INSIDE */}
          <div className="lg:pt-4">
            <h3 className="font-serif text-3xl md:text-4xl text-ink">What's inside your portal</h3>
            <div className="mt-10 space-y-8">
              {[
                {
                  icon: FolderOpen,
                  t: "Investment overview",
                  d: "Access information related to the hotels you've invested in.",
                },
                {
                  icon: FileText,
                  t: "Financial reports",
                  d: "Periodic performance summaries kept private to each investor.",
                },
                {
                  icon: Receipt,
                  t: "Tax documents",
                  d: "Year-end tax paperwork available securely when ready.",
                },
              ].map(({ icon: Icon, t, d }) => (
                <div key={t} className="flex gap-5">
                  <div className="h-11 w-11 shrink-0 grid place-items-center rounded-sm bg-ink/5 border border-border">
                    <Icon className="h-5 w-5 text-ink/70" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl text-ink">{t}</h4>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{d}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-14 pt-10 border-t border-border">
              <p className="eyebrow text-ink/60 mb-3">
                <span className="rule" />
                Need help?
              </p>
              <p className="text-sm text-muted-foreground max-w-md">
                For access questions or account requests, reach our investor relations team at{" "}
                <a
                  href="mailto:investors@laurellodging.com"
                  className="text-ink underline underline-offset-4 decoration-gold hover:text-gold transition-colors"
                >
                  investors@laurellodging.com
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER STRIP */}
      <footer className="bg-ink text-ivory/60 text-xs tracking-[0.2em] uppercase px-6 md:px-10 lg:px-14 py-8">
        © {new Date().getFullYear()} Laurel Lodging · Investor Relations
      </footer>
    </main>
  );
}
