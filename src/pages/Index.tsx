import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Box, Check, Github, Globe, Play, RotateCcw } from "lucide-react";
import { api, hosted } from "@/lib/atlas";
import { frameworkGroups } from "@/lib/frameworks";
import { defaultPrices, monthlyPrice, suggestedPricingRegion, type MonthlyPrices, type PricingRegion } from "@/lib/pricing";
import { IncludedServices } from "./PricingDetails";
import "./landing.css";

const consoleOrigin = hosted ? "https://app.runatlas.tech" : "";
const consolePath = consoleOrigin + "/dashboard";
const features = [
  { icon: Github, title: "Connect GitHub Actions", copy: "Link your GitHub repository and publish a versioned container image with zero server setup." },
  { icon: Box, title: "ARM64 Native & Verified", copy: "runatlas pulls your container onto Mumbai ARM64 compute and verifies HTTP health checks before routing traffic." },
  { icon: Globe, title: "Instant HTTPS & Domains", copy: "Go live immediately on a .runatlas.tech subdomain or attach a custom domain with automatic SSL." },
];

const stages = ["GitHub Connected", "ARM64 Container Verified", "Live in Mumbai (HTTPS)"];
const footerLinks = [
  ["Docs", "/docs/"], ["Compare hosting", "/compare/"], ["Pricing", "#pricing"],
  ["Example Repo", "https://github.com/jeganath18/portfolio"],
  ["Live Demo ↗", "https://jeganath.runatlas.tech"],
];

function Action({ href, children, primary = false, arrow = false }: {
  href: string;
  children: ReactNode;
  primary?: boolean;
  arrow?: boolean;
}) {
  return <a className={primary ? "landing-button landing-primary" : "landing-button"} href={href}>
    {children}{arrow && <ArrowRight size={16} aria-hidden="true" />}
  </a>;
}

function DeployPreview() {
  const reducedMotion = useReducedMotion();
  const [completed, setCompleted] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (completed === stages.length) {
      setRunning(false);
      return;
    }
    const timeout = window.setTimeout(() => setCompleted(completed + 1), 550);
    return () => window.clearTimeout(timeout);
  }, [completed, running]);

  const finished = completed === stages.length;
  function simulate() {
    setCompleted(reducedMotion ? stages.length : 0);
    setRunning(!reducedMotion);
  }

  return <div className="deploy-preview text-left">
    <div className="preview-header">
      <span aria-hidden="true" className="preview-dots"><i /><i /><i /></span>
      <span>Deploy preview</span>
      <button type="button" onClick={simulate} disabled={running}>
        {finished ? <RotateCcw size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
        {running ? "Simulating…" : finished ? "Replay" : "Simulate deploy"}
      </button>
    </div>
    <ol aria-label="Deployment stages">
      {stages.map((stage, index) => <li key={stage} data-complete={index < completed}>
        <span className="preview-indicator" aria-hidden="true">{index < completed ? <Check size={13} /> : "·"}</span>
        {stage}
      </li>)}
    </ol>
    <p className="sr-only" role="status">{completed ? stages[completed - 1] : running ? "Simulation started" : ""}</p>
  </div>;
}

function RevealCard({ children, order }: { children: ReactNode; order: number }) {
  const reducedMotion = useReducedMotion();
  return <motion.article
    className="landing-card"
    initial={import.meta.env.SSR || reducedMotion ? false : { opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: reducedMotion ? 0 : 0.4, delay: reducedMotion ? 0 : order * 0.085 }}
  >{children}</motion.article>;
}

export default function Index() {
  const [plan, setPlan] = useState<MonthlyPrices>(defaultPrices);
  const [region, setRegion] = useState<PricingRegion>();
  useEffect(() => {
    setRegion(suggestedPricingRegion());
    if (hosted) api<MonthlyPrices>("/plans").then(setPlan).catch(() => {});
  }, []);

  const tiers = [
    { name: "Free Trial", price: "₹0", period: "/ 7 days", features: ["1 active app", "Trial starts at the repo’s first successful launch", "No payment required"], label: "Start Free", href: consolePath },
    { name: "Monthly", price: region ? monthlyPrice(plan, region) : `${monthlyPrice(plan, "india")} / ${monthlyPrice(plan, "international")}`, period: "/ month", features: ["Up to 3 active apps", "One calendar month from payment approval", "UPI in India · Contact us for international payments"], label: "View Checkout", href: consoleOrigin + "/pricing" },
    { name: "Bulk", price: "Custom", period: "", features: ["4+ containers", "Higher capacity by arrangement"], label: "Contact Us", href: `mailto:${plan?.contact || "jeganathb2004@gmail.com"}?subject=runatlas%20bulk%20hosting` },
  ];

  return <div className="landing">
    <header className="landing-header">
      <nav className="landing-shell landing-nav" aria-label="Main navigation">
        <a href="/" className="landing-brand"><img src="/runatlas-white.png" alt="runatlas" width="112" height="31" /></a>
        <div className="landing-nav-links"><a href="#features">Features</a><a href="#pricing">Pricing</a><a href="/docs/">Docs</a></div>
        <div className="landing-nav-actions"><a href={consoleOrigin + "/login"}>Sign In</a><Action href={consolePath} primary>Open Console</Action></div>
      </nav>
    </header>
    <main>
      <section className="landing-hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-spotlight" aria-hidden="true" />
        <div className="landing-shell hero-content">
          <p className="hero-badge">1-Click GitHub Deploy · Mumbai ARM64 · Instant SSL</p>
          <h1>Connect GitHub.<br /> Go live in one click.</h1>
          <p className="hero-copy">Turn your GitHub repositories into production containers in seconds. Built via GitHub Actions, verified on high-speed ARM64 servers, and served with automatic HTTPS.</p>
          <div className="landing-actions">
            <Action href={consoleOrigin + "/repositories"} primary arrow>Deploy in One Click</Action>
            <Action href="/docs/">View Documentation</Action>
          </div>
          <DeployPreview />
        </div>
      </section>
      <section id="features" className="landing-shell landing-section">
        <h2>From Repo to Production</h2>
        <div className="landing-cards">
          {features.map(({ icon: Icon, title, copy }, index) => <RevealCard key={title} order={index}>
            <Icon size={22} aria-hidden="true" />
            <h3>{title}</h3><p>{copy}</p>
          </RevealCard>)}
        </div>
      </section>
      <section id="frameworks" className="landing-shell landing-section">
        <h2>Supported frameworks</h2>
        <p className="spec-note">Generate a container recipe for supported project layouts, or bring your own Dockerfile.</p>
        <div className="grid gap-3 sm:grid-cols-2 mt-6">
          {frameworkGroups.map(({ title, names }, index) => <RevealCard key={title} order={index}>
            <h3>{title}</h3>
            <ul className="flex flex-wrap gap-2">
              {names.map((name) => <li className="rounded-md border border-[#303030] px-2.5 py-1 text-sm" key={name}>{name}</li>)}
            </ul>
          </RevealCard>)}
        </div>
        <a href="/docs/#frameworks" className="inline-flex items-center gap-2 mt-4 text-sm underline underline-offset-4">Framework requirements <ArrowRight size={14} aria-hidden="true" /></a>
        <a href="/compare/" className="ml-5 inline-block text-sm underline underline-offset-4">Compare deployment platforms</a>
      </section>
      <section id="pricing" className="landing-shell landing-section">
        <h2>Simple, Transparent Compute</h2>
        <p className="spec-note">Start with one app for seven days or run up to three on the monthly plan.</p>
        <div className="landing-cards landing-pricing">
          {tiers.map(({ name, price, period, features, label, href }, index) => <RevealCard key={name} order={index}>
            <h3 className="tier-name">{name}</h3>
            <p className="tier-price">{price} <span>{period}</span></p>
            <Action href={href} primary={index === 1} arrow>{label}</Action>
            <ul className="space-y-2 border-t border-white/10 pt-4 text-sm text-zinc-300">
              {features.map(feature=><li key={feature} className="flex gap-2"><span aria-hidden="true">✓</span>{feature}</li>)}
            </ul>
          </RevealCard>)}
        </div>
        <IncludedServices/>
        <a href="/compare/#pricing" className="mt-4 inline-flex items-center gap-2 text-sm underline underline-offset-4">Compare prices with Vercel, Render, Railway, and Fly.io <ArrowRight size={14} aria-hidden="true"/></a>
      </section>
      <section className="landing-shell landing-section">
        <div className="landing-banner">
          <h2>Ship your next repo in seconds.</h2>
          <p>Connect your GitHub container and launch on Mumbai ARM64 edge today.</p>
          <div className="landing-actions"><Action href={consolePath} primary arrow>Open Console</Action><Action href="/docs/">Explore Docs</Action></div>
        </div>
      </section>
    </main>
    <footer className="landing-footer">
      <div className="landing-shell footer-content">
        <div><a href="/" className="landing-brand"><img src="/runatlas-white.png" alt="runatlas" width="112" height="31" /></a><p>Built in India 🇮🇳 by Jeganath B</p></div>
        <nav aria-label="Footer navigation">{footerLinks.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav>
        <p>© 2026 runatlas.tech</p>
      </div>
    </footer>
  </div>;
}
