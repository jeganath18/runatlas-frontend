import { motion } from "framer-motion";
import {
    Rocket,
    Github,
    Terminal,
    Globe,
    Check,
    ArrowRight,
    Mail,
    Zap,
    Shield,
    BarChart3,
    Clock,
    Server,
    Users,
    RefreshCw,
    BookOpen,
    ChevronRight,
    Star,
    Container,
} from "lucide-react";

/* ─────────────────────────────────────────
   OLED theme tokens — all locally scoped
   so they never bleed into other pages
───────────────────────────────────────── */
const T = {
    bg: "#000000",
    card: "#08090d",
    cardBorder: "rgba(255,255,255,0.07)",
    cardBorderHover: "rgba(99,148,255,0.35)",
    fg: "#ffffff",
    fgMuted: "rgba(255,255,255,0.5)",
    fgSubtle: "rgba(255,255,255,0.28)",
    // Primary blue
    blue: "#026afa",
    blueDark: "#1a3a7a",
    blueGlow: "rgba(79,142,255,0.18)",
    blueText: "#ffffff",
    divider: "rgba(255,255,255,0.06)",
    glow: "0 0 40px rgba(79,142,255,0.06)",
    glowStrong: "0 0 0 1px rgba(79,142,255,0.35), 0 0 40px rgba(79,142,255,0.12)",
};

/* Tiny style helpers */
const card = (extra?: React.CSSProperties): React.CSSProperties => ({
    background: T.card,
    border: `1px solid ${T.cardBorder}`,
    borderRadius: 12,
    backdropFilter: "blur(12px)",
    ...extra,
});

const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

const stagger = {
    visible: { transition: { staggerChildren: 0.09 } },
};

const links = [
    { name: "Docs", url: "/docs" },
    { name: "Pricing", url: "/pricing" },
    { name: "Support", url: "mailto:support@atlas.in.net" },
];

/* ─────────────────────────────────────────
   Component
───────────────────────────────────────── */
const Pro = () => {
    return (
        <div
            style={{
                minHeight: "100vh",
                background: T.bg,
                color: T.fg,
                overflowX: "hidden",
                fontFamily: "'Geist', 'DM Sans', 'Inter', sans-serif",
            }}
        >
            {/* ── Navigation ── */}
            <nav
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 50,
                    background: "rgba(0,0,0,0.85)",
                    backdropFilter: "blur(20px)",
                    borderBottom: `1px solid ${T.divider}`,
                }}
            >
                <div
                    style={{
                        maxWidth: 1100,
                        margin: "0 auto",
                        padding: "0 24px",
                        height: 64,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
                        <a
                            href="/"
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 8,
                                fontWeight: 700,
                                fontSize: 17,
                                letterSpacing: "-0.03em",
                                color: T.fg,
                                textDecoration: "none",
                            }}
                        >
                            <div
                                style={{
                                    width: 28,
                                    height: 28,
                                    borderRadius: 8,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}
                            >
                                <img src="/runatlas-white.png" alt="runatlas" className="h-7 w-auto" />
                            </div>
                        </a>
                        {/* <div style={{ display: "flex", gap: 24 }}>
                            {["Docs", "Changelog", "Status"].map((l) => (
                                <a
                                    key={l}
                                    href="#"
                                    style={{ fontSize: 13, color: T.fgMuted, textDecoration: "none" }}
                                >
                                    {l}
                                </a>
                            ))}
                        </div> */}
                    </div>
                    <a
                        href="/"
                        style={{
                            fontSize: 13,
                            padding: "8px 16px",
                            borderRadius: 8,
                            border: `1px solid ${T.cardBorder}`,
                            color: T.fg,
                            textDecoration: "none",
                        }}
                    >
                        Sign In
                    </a>
                </div>
            </nav>

            {/* ── Hero ── */}
            <section style={{ paddingTop: 160, paddingBottom: 96, padding: "160px 24px 96px", position: "relative" }}>
                {/* Subtle radial glow */}
                <div
                    style={{
                        position: "absolute",
                        top: 80,
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: 700,
                        height: 320,
                        background: "radial-gradient(ellipse, rgba(79,142,255,0.1) 0%, transparent 70%)",
                        pointerEvents: "none",
                    }}
                />
                <motion.div
                    style={{ maxWidth: 800, margin: "0 auto", textAlign: "center", position: "relative" }}
                    initial="hidden"
                    animate="visible"
                    variants={stagger}
                >
                    <motion.div variants={fadeUp}>
                        <span
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 6,
                                padding: "6px 14px",
                                borderRadius: 999,
                                fontSize: 11,
                                fontWeight: 600,
                                letterSpacing: "0.06em",
                                border: `1px solid rgba(79,142,255,0.35)`,
                                color: T.blue,
                                background: "rgba(79,142,255,0.08)",
                                marginBottom: 28,
                                textTransform: "uppercase",
                            }}
                        >
                            <Star style={{ width: 10, height: 10 }} /> Scale your vision
                        </span>
                    </motion.div>
                    <motion.h1
                        style={{
                            fontSize: "clamp(44px, 7vw, 76px)",
                            fontWeight: 800,
                            letterSpacing: "-0.04em",
                            lineHeight: 1.08,
                            marginBottom: 20,
                            color: T.fg,
                        }}
                        variants={fadeUp}
                    >
                        Upgrade to{" "}
                        <span
                            style={{
                                background: `linear-gradient(135deg, ${T.blue} 0%, #a0c4ff 100%)`,
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                            }}
                        >
                            runatlas Pro
                        </span>
                    </motion.h1>
                    <motion.p
                        style={{ fontSize: 19, color: T.fgMuted, marginBottom: 10, maxWidth: 520, margin: "0 auto 10px" }}
                        variants={fadeUp}
                    >
                        Deploy faster, scale your applications, and reduce infrastructure costs.
                    </motion.p>
                    <motion.p
                        style={{ fontSize: 14, color: T.fgSubtle, maxWidth: 460, margin: "0 auto 36px" }}
                        variants={fadeUp}
                    >
                        runatlas helps developers and companies deploy instantly with built-in CI/CD, GitHub integration, and real-time logs.
                    </motion.p>
                    <motion.div
                        style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 12 }}
                        variants={fadeUp}
                    >
                        <a
                            href="mailto:sales@atlas.in.net?subject=Upgrade%20to%20Atlas%20Pro"
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 8,
                                padding: "12px 28px",
                                borderRadius: 10,
                                background: T.blue,
                                color: T.blueText,
                                fontWeight: 600,
                                fontSize: 14,
                                textDecoration: "none",
                                letterSpacing: "-0.01em",
                                boxShadow: `0 0 24px ${T.blueGlow}`,
                            }}
                        >
                            <Mail style={{ width: 15, height: 15 }} /> Upgrade via Email
                        </a>
                        <a
                            href="mailto:sales@atlas.in.net?subject=runatlas%20Pro%20%E2%80%94%20Sales%20Inquiry"
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 8,
                                padding: "12px 28px",
                                borderRadius: 10,
                                border: `1px solid ${T.cardBorder}`,
                                color: T.fg,
                                fontWeight: 500,
                                fontSize: 14,
                                textDecoration: "none",
                            }}
                        >
                            Contact Sales <ArrowRight style={{ width: 14, height: 14 }} />
                        </a>
                    </motion.div>
                </motion.div>
            </section>

            {/* ── Pricing ── */}
            <section style={{ padding: "96px 24px" }}>
                <motion.div
                    style={{ maxWidth: 1100, margin: "0 auto" }}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    variants={stagger}
                >
                    <motion.div style={{ textAlign: "center", marginBottom: 56 }} variants={fadeUp}>
                        <h2
                            style={{
                                fontSize: "clamp(28px, 4vw, 40px)",
                                fontWeight: 700,
                                letterSpacing: "-0.035em",
                                marginBottom: 12,
                            }}
                        >
                            Choose Your Plan
                        </h2>
                        <p style={{ color: T.fgMuted, fontSize: 15 }}>
                            Start free and scale when you're ready for production.
                        </p>
                    </motion.div>

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                            gap: 20,
                        }}
                    >

                        {/* FREE */}
                        <motion.div
                            style={{ ...card({ padding: 32, display: "flex", flexDirection: "column" }) }}
                            variants={fadeUp}
                        >
                            <h3 style={{ fontSize: 18, fontWeight: 600 }}>Free</h3>
                            <p style={{ color: T.fgMuted, fontSize: 13, marginBottom: 24 }}>
                                Perfect for developers and experimentation.
                            </p>

                            <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 28 }}>
                                <span style={{ fontSize: 40, fontWeight: 800 }}>$0</span>
                                <span style={{ color: T.fgMuted }}>/mo</span>
                            </div>

                            <ul style={{ listStyle: "none", padding: 0, marginBottom: 24, display: "flex", flexDirection: "column", gap: 10 }}>
                                {[
                                    "Unlimited webapps & services",
                                    "Free runatlas subdomain",
                                    "GitHub integration",
                                    "Built-in CI/CD",
                                    "24/7 deployments",
                                    "Live deployment & runtime logs"
                                ].map((f) => (
                                    <li key={f} style={{ display: "flex", gap: 10, fontSize: 13, color: T.fgMuted }}>
                                        <Check style={{ width: 14, height: 14, color: T.blue }} /> {f}
                                    </li>
                                ))}
                            </ul>

                            <p style={{ fontSize: 11, color: T.fgSubtle, marginBottom: 20 }}>
                                Each service runs for <strong style={{ color: T.fgMuted }}>14 days</strong> per deployment cycle.
                            </p>

                            <a
                                href="#"
                                style={{
                                    display: "block",
                                    textAlign: "center",
                                    padding: "11px 0",
                                    borderRadius: 8,
                                    border: `1px solid ${T.cardBorder}`,
                                    fontSize: 13,
                                    fontWeight: 500,
                                    color: T.fg,
                                    textDecoration: "none",
                                }}
                            >
                                Get Started Free
                            </a>
                        </motion.div>

                        {/* PRO */}
                        <motion.div
                            style={{
                                ...card({
                                    padding: 32,
                                    display: "flex",
                                    flexDirection: "column",
                                    border: `1px solid rgba(79,142,255,0.4)`,
                                    boxShadow: T.glowStrong,
                                    position: "relative",
                                }),
                            }}
                            variants={fadeUp}
                        >
                            <div
                                style={{
                                    position: "absolute",
                                    top: -13,
                                    left: 20,
                                    padding: "4px 12px",
                                    borderRadius: 999,
                                    background: T.blue,
                                    color: "#fff",
                                    fontSize: 11,
                                    fontWeight: 700,
                                }}
                            >
                                Most Popular
                            </div>

                            <h3 style={{ fontSize: 18, fontWeight: 600, marginTop: 8 }}>Pro</h3>
                            <p style={{ color: T.fgMuted, fontSize: 13, marginBottom: 24 }}>
                                Designed for production workloads.
                            </p>

                            <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 28 }}>
                                <span style={{ fontSize: 40, fontWeight: 800, color: T.blue }}>$10</span>
                                <span style={{ color: T.fgMuted }}>/mo</span>
                            </div>

                            <ul style={{ listStyle: "none", padding: 0, marginBottom: 24, display: "flex", flexDirection: "column", gap: 10 }}>
                                {[
                                    "Everything in Free",
                                    "Custom domains",
                                    "Production deployments",
                                    "Faster deployment",
                                    "Advanced deployment controls"
                                ].map((f) => (
                                    <li key={f} style={{ display: "flex", gap: 10, fontSize: 13 }}>
                                        <Check style={{ width: 14, height: 14, color: T.blue }} /> {f}
                                    </li>
                                ))}
                            </ul>

                            <a
                                href="mailto:sales@atlas.in.net?subject=Upgrade%20to%20Atlas%20Pro"
                                style={{
                                    display: "block",
                                    textAlign: "center",
                                    padding: "11px 0",
                                    borderRadius: 8,
                                    background: T.blue,
                                    color: "#fff",
                                    fontSize: 13,
                                    fontWeight: 600,
                                    textDecoration: "none",
                                }}
                            >
                                Upgrade via Email
                            </a>
                        </motion.div>

                        {/* ENTERPRISE */}
                        <motion.div
                            style={{ ...card({ padding: 32, display: "flex", flexDirection: "column" }) }}
                            variants={fadeUp}
                        >
                            <h3 style={{ fontSize: 18, fontWeight: 600 }}>Enterprise</h3>
                            <p style={{ color: T.fgMuted, fontSize: 13, marginBottom: 24 }}>
                                For companies with advanced infrastructure needs.
                            </p>

                            <div style={{ fontSize: 32, fontWeight: 700, marginBottom: 28 }}>
                                Contact Sales
                            </div>

                            <ul style={{ listStyle: "none", padding: 0, marginBottom: 24, display: "flex", flexDirection: "column", gap: 10 }}>
                                {[
                                    "Everything in Pro",
                                    "Dedicated infrastructure",
                                    "Custom networking",
                                    "SLA uptime guarantees",
                                    "Priority sales",
                                    "Custom integrations",
                                    "Up to 40% lower cloud costs"
                                ].map((f) => (
                                    <li key={f} style={{ display: "flex", gap: 10, fontSize: 13 }}>
                                        <Check style={{ width: 14, height: 14, color: T.blue }} /> {f}
                                    </li>
                                ))}
                            </ul>

                            <a
                                href="mailto:sales@atlas.in.net?subject=runatlas%20Enterprise%20Inquiry"
                                style={{
                                    display: "block",
                                    textAlign: "center",
                                    padding: "11px 0",
                                    borderRadius: 8,
                                    border: `1px solid ${T.cardBorder}`,
                                    fontSize: 13,
                                    fontWeight: 600,
                                    color: T.fg,
                                    textDecoration: "none",
                                }}
                            >
                                Contact Sales
                            </a>
                        </motion.div>

                    </div>
                </motion.div>
            </section>

            {/* ── Cost Efficiency ── */}
            <section style={{ padding: "96px 24px" }}>
                <motion.div
                    style={{ maxWidth: 740, margin: "0 auto" }}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    variants={stagger}
                >
                    <motion.div style={{ textAlign: "center", marginBottom: 56 }} variants={fadeUp}>
                        <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 700, letterSpacing: "-0.035em", marginBottom: 12 }}>
                            Reduce Your Cloud Costs by{" "}
                            <span style={{ color: T.blue, borderBottom: `2px solid rgba(79,142,255,0.4)` }}>40%</span>
                        </h2>
                        <p style={{ color: T.fgMuted, maxWidth: 480, margin: "0 auto", fontSize: 14 }}>
                            runatlas helps startups and companies reduce cloud infrastructure costs by up to{" "}
                            <strong style={{ color: T.fg }}>40%</strong> compared to traditional platforms.
                        </p>
                    </motion.div>

                    <motion.div style={card({ padding: "40px 44px" })} variants={fadeUp}>
                        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
                            {/* Traditional */}
                            <div>
                                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                                    <span style={{ fontSize: 13, color: T.fgMuted }}>Traditional Cloud</span>
                                    <span style={{ fontSize: 13, color: T.fgMuted }}>$1,420/mo</span>
                                </div>
                                <div style={{ height: 6, borderRadius: 999, background: "rgba(255,255,255,0.07)", overflow: "hidden" }}>
                                    <motion.div
                                        style={{ height: "100%", borderRadius: 999, background: "rgba(255,255,255,0.22)" }}
                                        initial={{ width: 0 }}
                                        whileInView={{ width: "100%" }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                                    />
                                </div>
                            </div>
                            {/* runatlas */}
                            <div>
                                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                                    <span style={{ fontSize: 13, fontWeight: 600, color: T.fg }}>runatlas Pro</span>
                                    <span style={{ fontSize: 13, fontWeight: 700, color: T.fg }}>$852/mo</span>
                                </div>
                                <div style={{ height: 6, borderRadius: 999, background: "rgba(255,255,255,0.07)", overflow: "hidden" }}>
                                    <motion.div
                                        style={{ height: "100%", borderRadius: 999, background: `linear-gradient(90deg, ${T.blue} 0%, #a0c4ff 100%)` }}
                                        initial={{ width: 0 }}
                                        whileInView={{ width: "60%" }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                                    />
                                </div>
                            </div>
                        </div>

                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "1fr 1fr",
                                gap: 20,
                                marginTop: 36,
                                paddingTop: 28,
                                borderTop: `1px solid ${T.divider}`,
                            }}
                        >
                            {[
                                { value: "40%", label: "Average Savings" },
                                { value: "2.4×", label: "Faster Builds" },
                            ].map((s) => (
                                <div key={s.label} style={{ textAlign: "center" }}>
                                    <p style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.04em", color: T.blue }}>{s.value}</p>
                                    <p style={{ fontSize: 11, color: T.fgMuted, marginTop: 4, textTransform: "uppercase", letterSpacing: "0.07em" }}>{s.label}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </section>

            {/* ── Upgrade Process ── */}
            <section style={{ padding: "96px 24px" }}>
                <motion.div
                    style={{ maxWidth: 860, margin: "0 auto" }}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    variants={stagger}
                >
                    <motion.div style={{ textAlign: "center", marginBottom: 56 }} variants={fadeUp}>
                        <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 700, letterSpacing: "-0.035em", marginBottom: 10 }}>
                            How to Upgrade
                        </h2>
                        <p style={{ color: T.fgMuted, fontSize: 14 }}>runatlas offers a simple upgrade process.</p>
                    </motion.div>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginBottom: 48 }}>
                        {[
                            { step: "01", title: "Request", desc: "Send an upgrade request email to our team.", icon: Mail },
                            { step: "02", title: "Details", desc: "Include your runatlas account email and project details.", icon: BookOpen },
                            { step: "03", title: "Active", desc: "Our team responds within 24 hours to activate Pro.", icon: Zap },
                        ].map((s) => (
                            <motion.div key={s.step} style={card({ padding: 24, textAlign: "center" })} variants={fadeUp}>
                                <div
                                    style={{
                                        width: 40,
                                        height: 40,
                                        borderRadius: 10,
                                        border: `1px solid rgba(79,142,255,0.2)`,
                                        background: "rgba(79,142,255,0.07)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        margin: "0 auto 16px",
                                    }}
                                >
                                    <s.icon style={{ width: 18, height: 18, color: T.blue }} />
                                </div>
                                <p style={{ fontSize: 10, fontFamily: "monospace", color: T.fgSubtle, marginBottom: 6, letterSpacing: "0.1em" }}>
                                    STEP {s.step}
                                </p>
                                <h3 style={{ fontWeight: 600, marginBottom: 6, fontSize: 15 }}>{s.title}</h3>
                                <p style={{ fontSize: 13, color: T.fgMuted, lineHeight: 1.5 }}>{s.desc}</p>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div style={{ textAlign: "center" }} variants={fadeUp}>
                        <a
                            href="mailto:sales@atlas.in.net?subject=Upgrade%20to%20Atlas%20Pro"
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 8,
                                padding: "12px 28px",
                                borderRadius: 10,
                                background: T.fg,
                                color: T.bg,
                                fontWeight: 600,
                                fontSize: 14,
                                textDecoration: "none",
                            }}
                        >
                            <Mail style={{ width: 15, height: 15 }} /> Upgrade via Email
                        </a>
                        <p style={{ fontSize: 13, color: T.fgMuted, marginTop: 14 }}>
                            Email us at{" "}
                            <a href="mailto:sales@atlas.in.net" style={{ color: T.fg, textDecoration: "underline", textDecorationColor: "rgba(255,255,255,0.3)" }}>
                                sales@atlas.in.net
                            </a>
                        </p>
                    </motion.div>
                </motion.div>
            </section>

            {/* ── Developer + Teams ── */}
            <section style={{ padding: "96px 24px" }}>
                <motion.div
                    style={{ maxWidth: 860, margin: "0 auto" }}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    variants={stagger}
                >
                    <motion.div style={{ textAlign: "center", marginBottom: 56 }} variants={fadeUp}>
                        <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 700, letterSpacing: "-0.035em" }}>
                            Built for Developers and Teams
                        </h2>
                    </motion.div>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
                        {[
                            {
                                icon: Terminal,
                                title: "For Developers",
                                items: [
                                    { icon: Rocket, text: "One-click deployments" },
                                    { icon: Github, text: "GitHub integration" },
                                    { icon: RefreshCw, text: "CI/CD automation" },
                                    { icon: Container, text: "Docker-based deployments" },
                                ],
                            },
                            {
                                icon: Users,
                                title: "For Companies",
                                items: [
                                    { icon: Shield, text: "Production-ready infrastructure" },
                                    { icon: Globe, text: "Custom domains" },
                                    { icon: BarChart3, text: "Cost optimization" },
                                    { icon: Clock, text: "Reliable deployments" },
                                ],
                            },
                        ].map((panel) => (
                            <motion.div key={panel.title} style={card({ padding: 32 })} variants={fadeUp}>
                                <div
                                    style={{
                                        width: 40,
                                        height: 40,
                                        borderRadius: 10,
                                        border: `1px solid rgba(255,255,255,0.12)`,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        marginBottom: 24,
                                    }}
                                >
                                    <panel.icon style={{ width: 18, height: 18, color: T.fg }} />
                                </div>
                                <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 16 }}>{panel.title}</h3>
                                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                                    {panel.items.map((item) => (
                                        <li key={item.text} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: T.fgMuted }}>
                                            <item.icon style={{ width: 14, height: 14, color: T.fg, flexShrink: 0 }} /> {item.text}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </section>

            {/* ── Final CTA ── */}
            <section style={{ padding: "96px 24px" }}>
                <motion.div
                    style={{
                        ...card({
                            maxWidth: 800,
                            margin: "0 auto",
                            padding: "72px 56px",
                            textAlign: "center",
                            position: "relative",
                            overflow: "hidden",
                            border: `1px solid rgba(255,255,255,0.14)`,
                            boxShadow: T.glowStrong,
                        }),
                    }}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                >
                    {/* Radial glow inside card */}
                    <div
                        style={{
                            position: "absolute",
                            top: 0,
                            left: "50%",
                            transform: "translateX(-50%)",
                            width: 600,
                            height: 200,
                            background: "radial-gradient(ellipse, rgba(255,255,255,0.05) 0%, transparent 70%)",
                            pointerEvents: "none",
                        }}
                    />
                    <div style={{ position: "relative" }}>
                        <h2 style={{ fontSize: "clamp(24px, 3.5vw, 36px)", fontWeight: 700, letterSpacing: "-0.035em", marginBottom: 14 }}>
                            Ready to deploy at scale?
                        </h2>
                        <p style={{ color: T.fgMuted, maxWidth: 480, margin: "0 auto 32px", fontSize: 14, lineHeight: 1.6 }}>
                            Upgrade to runatlas Pro and run production applications with custom domains, faster deployments, and lower infrastructure costs.
                        </p>
                        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 12 }}>
                            <a
                                href="mailto:sales@atlas.in.net?subject=Upgrade%20to%20Atlas%20Pro"
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 8,
                                    padding: "12px 28px",
                                    borderRadius: 10,
                                    background: T.fg,
                                    color: T.bg,
                                    fontWeight: 600,
                                    fontSize: 14,
                                    textDecoration: "none",
                                }}
                            >
                                Upgrade to Pro <ChevronRight style={{ width: 15, height: 15 }} />
                            </a>
                            <a
                                href="mailto:sales@atlas.in.net?subject=runatlas%20Pro%20%E2%80%94%20Sales%20Inquiry"
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 8,
                                    padding: "12px 28px",
                                    borderRadius: 10,
                                    border: `1px solid ${T.cardBorder}`,
                                    color: T.fg,
                                    fontWeight: 500,
                                    fontSize: 14,
                                    textDecoration: "none",
                                }}
                            >
                                Contact Sales
                            </a>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* ── Footer ── */}
            <footer className="border-t border-[#1a1a1a] py-12 px-6">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                    <span className="text-lg font-bold">runatlas Built with ❤️ in India 🇮🇳 <br /> <a
                        href="https://www.linkedin.com/in/jeganathb"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline hover:text-primary"
                    >
                        Created by Jeganath B
                    </a></span>
                    <div className="flex items-center gap-6 text-sm text-[#888]">
                        {links.map((link) => (
                            <a
                                key={link.name}
                                href={link.url}
                                className="hover:text-white transition-colors"
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>
                    <p className="text-xs text-[#666]">© {new Date().getFullYear()} runatlas. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default Pro;