import { useState, useEffect, useRef, useCallback } from "react";
import {
    BookOpen, LogIn, Github, Shield, FolderGit2, Rocket, LayoutDashboard,
    Terminal, CreditCard, HelpCircle, ExternalLink, Mail, AlertTriangle,
    Check, ChevronRight, Menu, X, Eye, Lock, Zap, Globe, CircleAlert
} from "lucide-react";

/* ── Self-contained color palette ── */
const c = {
    bg: "#000000",
    card: "#0a0a0a",
    secondary: "#141414",
    border: "#1f1f1f",
    fg: "#ffffff",
    fgMuted: "#8c8c8c",
    primary: "#3b82f6",
    primaryFg: "#ffffff",
    primaryMuted: "rgba(59,130,246,0.15)",
    primaryBorder: "rgba(59,130,246,0.3)",
    green: "#4ade80",
    yellow: "#facc15",
    yellowBorder: "rgba(250,204,21,0.3)",
    yellowBg: "rgba(250,204,21,0.05)",
    yellowText: "#fde68a",
};

const sections = [
    { id: "introduction", label: "Introduction", icon: BookOpen },
    { id: "login", label: "Login", icon: LogIn },
    { id: "connect-github", label: "Connect GitHub", icon: Github },
    { id: "install-app", label: "Install GitHub App", icon: Shield },
    { id: "select-repo", label: "Select Repository", icon: FolderGit2 },
    { id: "deploy", label: "Deploy", icon: Rocket },
    { id: "dashboard", label: "Deployment Dashboard", icon: LayoutDashboard },
    { id: "build-logs", label: "Build Logs & CI/CD", icon: Terminal },
    { id: "usage", label: "Usage & Limits", icon: CreditCard },
    { id: "troubleshooting", label: "Troubleshooting", icon: HelpCircle },
];

const StepNumber = ({ n }: { n: number }) => (
    <div style={{ display: "flex", height: 32, width: 32, flexShrink: 0, alignItems: "center", justifyContent: "center", borderRadius: "50%", background: c.primaryMuted, color: c.primary, fontSize: 14, fontWeight: 700 }}>
        {n}
    </div>
);

const CodeBlock = ({ children }: { children: string }) => (
    <pre style={{ borderRadius: 8, border: `1px solid ${c.border}`, background: c.secondary, padding: 16, overflowX: "auto", fontSize: 13, fontFamily: "monospace", color: c.fgMuted }}>
        <code>{children}</code>
    </pre>
);

const Callout = ({ type = "info", children }: { type?: "info" | "warning"; children: React.ReactNode }) => {
    const isWarn = type === "warning";
    return (
        <div style={{ borderRadius: 8, border: `1px solid ${isWarn ? c.yellowBorder : c.primaryBorder}`, background: isWarn ? c.yellowBg : c.primaryMuted, padding: 16, fontSize: 14, color: isWarn ? c.yellowText : c.fg, display: "flex", gap: 12 }}>
            {isWarn ? <AlertTriangle style={{ height: 20, width: 20, flexShrink: 0, color: c.yellow, marginTop: 2 }} /> : <Shield style={{ height: 20, width: 20, flexShrink: 0, color: c.primary, marginTop: 2 }} />}
            <div>{children}</div>
        </div>
    );
};

const Docs = () => {
    const [activeSection, setActiveSection] = useState("introduction");
    const [mobileNav, setMobileNav] = useState(false);
    const observerRef = useRef<IntersectionObserver | null>(null);

    useEffect(() => {
        observerRef.current = new IntersectionObserver(
            (entries) => {
                const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
                if (visible.length > 0) setActiveSection(visible[0].target.id);
            },
            { rootMargin: "-80px 0px -60% 0px", threshold: 0.1 }
        );
        sections.forEach(({ id }) => {
            const el = document.getElementById(id);
            if (el) observerRef.current!.observe(el);
        });
        return () => observerRef.current?.disconnect();
    }, []);

    const scrollTo = useCallback((id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        setMobileNav(false);
    }, []);

    const sidebarBtn = (id: string, label: string, Icon: any, active: boolean) => ({
        display: "flex", width: "100%", alignItems: "center", gap: 12, borderRadius: 8, padding: "8px 12px", fontSize: 14,
        background: active ? c.primaryMuted : "transparent", color: active ? c.primary : c.fgMuted, fontWeight: active ? 500 : 400,
        border: "none", cursor: "pointer", transition: "all 0.15s",
    });

    return (
        <div style={{ minHeight: "100vh", background: c.bg, color: c.fg, fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif" }}>
            {/* Header */}
            <header style={{ position: "sticky", top: 0, zIndex: 50, borderBottom: `1px solid ${c.border}`, background: "rgba(0,0,0,0.8)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)" }}>
                <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", height: 56, alignItems: "center", justifyContent: "space-between", padding: "0 16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <img src="/runatlas-white.png" alt="runatlas" className="h-7 w-auto" />
                        <span style={{ marginLeft: 8, borderRadius: 6, background: c.primaryMuted, padding: "2px 8px", fontSize: 12, fontWeight: 500, color: c.primary }}>Docs</span>
                    </div>
                    <a href="mailto:support@atlas.in.net" style={{ color: c.fgMuted, fontSize: 14, textDecoration: "none", display: "none" }} className="md-show">Support</a>
                    <button onClick={() => setMobileNav(!mobileNav)} style={{ padding: 8, background: "none", border: "none", color: c.fgMuted, cursor: "pointer" }} className="md-hide">
                        {mobileNav ? <X style={{ height: 20, width: 20 }} /> : <Menu style={{ height: 20, width: 20 }} />}
                    </button>
                </div>
            </header>

            {/* Inline responsive CSS */}
            <style>{`
        .md-show { display: none !important; }
        .md-hide { display: block !important; }
        .sidebar { display: none !important; }
        .mobile-overlay { display: ${mobileNav ? "block" : "none"} !important; }
        @media (min-width: 768px) {
          .md-show { display: inline !important; }
          .md-hide { display: none !important; }
          .sidebar { display: block !important; }
          .mobile-overlay { display: none !important; }
        }
        @keyframes pulse { 0%,100% { opacity:1 } 50% { opacity:0.5 } }
        a { color: ${c.primary}; }
        a:hover { opacity: 0.8; }
        button:hover { opacity: 0.85; }
      `}</style>

            {/* Mobile Nav Overlay */}
            <div className="mobile-overlay" style={{ position: "fixed", inset: 0, zIndex: 40, background: "rgba(0,0,0,0.95)", backdropFilter: "blur(8px)", paddingTop: 56 }}>
                <nav style={{ padding: 16, display: "flex", flexDirection: "column", gap: 4 }}>
                    {sections.map(({ id, label, icon: Icon }) => (
                        <button key={id} onClick={() => scrollTo(id)} style={sidebarBtn(id, label, Icon, activeSection === id)}>
                            <Icon style={{ height: 16, width: 16 }} />{label}
                        </button>
                    ))}
                </nav>
            </div>

            <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex" }}>
                {/* Sidebar */}
                <aside className="sidebar" style={{ width: 256, flexShrink: 0 }}>
                    <nav style={{ position: "sticky", top: 56, height: "calc(100vh - 56px)", overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 4 }}>
                        {sections.map(({ id, label, icon: Icon }) => (
                            <button key={id} onClick={() => scrollTo(id)} style={sidebarBtn(id, label, Icon, activeSection === id)}>
                                <Icon style={{ height: 16, width: 16, flexShrink: 0 }} />{label}
                            </button>
                        ))}
                    </nav>
                </aside>

                {/* Main Content */}
                <main style={{ flex: 1, minWidth: 0, padding: "48px 16px 48px 64px" }} className="main-content">
                    <style>{`@media (max-width: 767px) { .main-content { padding: 32px 16px !important; } }`}</style>

                    <div style={{ display: "flex", flexDirection: "column", gap: 80 }}>

                        {/* Introduction */}
                        <section id="introduction">
                            <h1 style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-0.03em", marginBottom: 16 }}>runatlas Documentation</h1>
                            <p style={{ fontSize: 18, color: c.fgMuted, lineHeight: 1.7, maxWidth: 640 }}>
                                runatlas is a deployment platform that allows you to deploy applications directly from GitHub with fully automated workflows. Push your code, connect your repo, and runatlas handles the rest.
                            </p>
                            <div style={{ marginTop: 32, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
                                {[
                                    { icon: Github, title: "GitHub Native", desc: "Deploy directly from any GitHub repo" },
                                    { icon: Zap, title: "Automated", desc: "CI/CD workflows injected automatically" },
                                    { icon: Globe, title: "Instant URLs", desc: "Live URLs generated on every deploy" },
                                ].map(({ icon: Icon, title, desc }) => (
                                    <div key={title} style={{ borderRadius: 12, border: `1px solid ${c.border}`, background: c.card, padding: 20 }}>
                                        <Icon style={{ height: 20, width: 20, color: c.primary, marginBottom: 12 }} />
                                        <h3 style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{title}</h3>
                                        <p style={{ fontSize: 12, color: c.fgMuted }}>{desc}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Login */}
                        <section id="login">
                            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}><StepNumber n={1} /><h2 style={{ fontSize: 24, fontWeight: 700, letterSpacing: "-0.02em" }}>Login</h2></div>
                            <p style={{ color: c.fgMuted, lineHeight: 1.7, maxWidth: 640 }}>
                                Before accessing any deployment features, you must first log in to runatlas. Use your account credentials to sign in from the runatlas homepage.
                            </p>
                        </section>

                        {/* Connect GitHub */}
                        <section id="connect-github">
                            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}><StepNumber n={2} /><h2 style={{ fontSize: 24, fontWeight: 700, letterSpacing: "-0.02em" }}>Connect GitHub</h2></div>
                            <p style={{ color: c.fgMuted, lineHeight: 1.7, maxWidth: 640 }}>
                                After logging in, click <span style={{ display: "inline-flex", alignItems: "center", gap: 4, borderRadius: 6, background: c.secondary, padding: "2px 8px", fontSize: 14, fontFamily: "monospace", color: c.fg }}><Github style={{ height: 14, width: 14 }} />Connect GitHub</span> to link your GitHub account with runatlas.
                            </p>
                        </section>

                        {/* Install GitHub App */}
                        <section id="install-app">
                            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}><StepNumber n={3} /><h2 style={{ fontSize: 24, fontWeight: 700, letterSpacing: "-0.02em" }}>Install runatlas GitHub App</h2></div>
                            <p style={{ color: c.fgMuted, lineHeight: 1.7, maxWidth: 640, marginBottom: 24 }}>
                                You will be prompted to install the <strong style={{ color: c.fg }}>runatlas GitHub App (Cedar)</strong>. The app requires <strong style={{ color: c.fg }}>read and write repository permissions</strong>.
                            </p>
                            <Callout type="info">
                                <p style={{ fontWeight: 500, marginBottom: 4 }}>Security Notice</p>
                                <p style={{ color: c.fgMuted }}>runatlas only uses these permissions to <strong style={{ color: c.fg }}>inject the required workflow file for deployments</strong>. runatlas does <strong style={{ color: c.fg }}>not</strong> modify or access other repository content beyond what is required for deployment automation.</p>
                            </Callout>
                            <div style={{ marginTop: 16 }}>
                                <Callout type="warning">
                                    <p>If you have security concerns, please contact us at{" "}
                                        <a href="mailto:support@atlas.in.net" style={{ color: c.primary, textDecoration: "underline", textUnderlineOffset: 2 }}>support@atlas.in.net</a>
                                    </p>
                                </Callout>
                            </div>
                        </section>

                        {/* Select Repository */}
                        <section id="select-repo">
                            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}><StepNumber n={4} /><h2 style={{ fontSize: 24, fontWeight: 700, letterSpacing: "-0.02em" }}>Select Repository</h2></div>
                            <p style={{ color: c.fgMuted, lineHeight: 1.7, maxWidth: 640, marginBottom: 24 }}>
                                After installing the GitHub app, you will be redirected to the <strong style={{ color: c.fg }}>Repositories page</strong>. runatlas will display the list of repositories available from your connected GitHub account.
                            </p>
                            <div style={{ marginTop: 16, marginBottom: 16 }}>
                                <Callout type="info">
                                    <div className="flex items-start gap-2">
                                        <p>
                                            Every repository must include a <strong>Dockerfile</strong>. runatlas uses it to build and run your application, enabling deployment of any stack or framework as long as a valid Dockerfile is present. <a href="https://www.docker.com/blog/how-to-create-dockerfiles-with-genai/" style={{ color: c.primary, textDecoration: "underline", textUnderlineOffset: 2 }}>Learn more</a>
                                            <br /><p>Smart Hack: Use GPT to create Dockerfile and add it to the repository Ex-prompt: Create a Dockerfile for a Nodejs Application</p>
                                        </p>    
                                    </div>
                                </Callout>
                            </div>
                            <div style={{ borderRadius: 12, border: `1px solid ${c.border}`, background: c.card, padding: 16, maxWidth: 420, display: "flex", flexDirection: "column", gap: 8 }}>
                                {["my-portfolio", "react-dashboard", "api-server"].map((name) => (
                                    <div key={name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderRadius: 8, background: c.secondary, padding: "12px 16px" }}>
                                        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14 }}><FolderGit2 style={{ height: 16, width: 16, color: c.fgMuted }} /><span style={{ fontFamily: "monospace" }}>{name}</span></div>
                                        <ChevronRight style={{ height: 16, width: 16, color: c.fgMuted }} />
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Deploy */}
                        <section id="deploy">
                            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}><StepNumber n={5} /><h2 style={{ fontSize: 24, fontWeight: 700, letterSpacing: "-0.02em" }}>Deploy</h2></div>
                            <p style={{ color: c.fgMuted, lineHeight: 1.7, maxWidth: 640, marginBottom: 24 }}>
                                When you click <strong style={{ color: c.fg }}>Deploy</strong>, runatlas will:
                            </p>
                            <ul style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 640, listStyle: "none", padding: 0, margin: 0 }}>
                                {["Create the deployment workflow in your repository", "Start the deployment process automatically"].map((t) => (
                                    <li key={t} style={{ display: "flex", alignItems: "flex-start", gap: 12, fontSize: 14 }}><Check style={{ height: 16, width: 16, color: c.primary, marginTop: 2, flexShrink: 0 }} /><span style={{ color: c.fgMuted }}>{t}</span></li>
                                ))}
                            </ul>
                        </section>

                        {/* Deployment Dashboard */}
                        <section id="dashboard">
                            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}><StepNumber n={6} /><h2 style={{ fontSize: 24, fontWeight: 700, letterSpacing: "-0.02em" }}>Deployment Dashboard</h2></div>
                            <p style={{ color: c.fgMuted, lineHeight: 1.7, maxWidth: 640, marginBottom: 24 }}>
                                After deployment starts, you will be redirected to the <strong style={{ color: c.fg }}>Deployments page</strong>. Monitor your deployment progress directly from this page.
                            </p>
                            <div style={{ borderRadius: 12, border: `1px solid ${c.border}`, background: c.card, padding: 20, maxWidth: 480, display: "flex", flexDirection: "column", gap: 16 }}>
                                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                    <span style={{ fontSize: 14, fontWeight: 500 }}>my-portfolio</span>
                                    <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 500, color: c.green }}>
                                        <span style={{ height: 8, width: 8, borderRadius: "50%", background: c.green, animation: "pulse 2s infinite" }} />Live
                                    </span>
                                </div>
                                <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 14 }}>
                                    <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: c.fgMuted }}>Status</span><span style={{ color: c.green }}>Deployed</span></div>
                                    <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: c.fgMuted }}>URL</span><a href="#" style={{ color: c.primary, display: "flex", alignItems: "center", gap: 4, textDecoration: "none" }}>my-portfolio.atlas.app <ExternalLink style={{ height: 12, width: 12 }} /></a></div>
                                    <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: c.fgMuted }}>Logs</span><span style={{ display: "flex", alignItems: "center", gap: 4 }}><Eye style={{ height: 12, width: 12 }} /> View logs</span></div>
                                </div>
                            </div>
                        </section>

                        {/* Build Logs & CI/CD */}
                        <section id="build-logs">
                            <h2 style={{ fontSize: 24, fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 16 }}>Build Logs & CI/CD</h2>
                            <p style={{ color: c.fgMuted, lineHeight: 1.7, maxWidth: 640, marginBottom: 24 }}>
                                runatlas deployments run using <strong style={{ color: c.fg }}>GitHub Actions</strong> workflows. All build processes and CI/CD tasks are executed directly within your GitHub repository.
                            </p>
                            <p style={{ color: c.fgMuted, lineHeight: 1.7, maxWidth: 640, marginBottom: 16 }}>Users can monitor:</p>
                            <ul style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24, maxWidth: 640, listStyle: "none", padding: 0, margin: 0 }}>
                                {["Build progress", "Workflow execution", "Errors", "Deployment steps"].map((t) => (
                                    <li key={t} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: c.fgMuted }}><ChevronRight style={{ height: 12, width: 12, color: c.primary }} />{t}</li>
                                ))}
                            </ul>
                            <p style={{ color: c.fgMuted, fontSize: 14, marginBottom: 16 }}>by visiting the <strong style={{ color: c.fg }}>GitHub Actions</strong> tab in your repository.</p>
                            <Callout type="info">
                                runatlas also provides a simplified deployment logs view inside the Deployments page for quick debugging.
                            </Callout>
                        </section>

                        {/* Usage & Limits */}
                        <section id="usage">
                            <h2 style={{ fontSize: 24, fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 24 }}>Github Actions Usage & Limits</h2>
                            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16, maxWidth: 640, marginBottom: 32 }}>
                                <div style={{ borderRadius: 12, border: `1px solid ${c.primaryBorder}`, background: `linear-gradient(to bottom, ${c.primaryMuted}, transparent)`, padding: 20 }}>
                                    <Globe style={{ height: 20, width: 20, color: c.primary, marginBottom: 12 }} />
                                    <h3 style={{ fontWeight: 600, marginBottom: 4 }}>Public Repositories</h3>
                                    <p style={{ fontSize: 14, color: c.fgMuted, marginBottom: 12 }}>Completely free. No build costs for public repos.</p>
                                    <span style={{ display: "inline-block", borderRadius: 20, background: c.primaryMuted, padding: "4px 12px", fontSize: 12, fontWeight: 500, color: c.primary }}>Free</span>
                                </div>
                                <div style={{ borderRadius: 12, border: `1px solid ${c.border}`, background: c.card, padding: 20 }}>
                                    <Lock style={{ height: 20, width: 20, color: c.fgMuted, marginBottom: 12 }} />
                                    <h3 style={{ fontWeight: 600, marginBottom: 4 }}>Private Repositories</h3>
                                    <p style={{ fontSize: 14, color: c.fgMuted, marginBottom: 12 }}>May involve infrastructure costs. Requires Pro plan or enterprise.</p>
                                    <span style={{ display: "inline-block", borderRadius: 20, background: c.secondary, padding: "4px 12px", fontSize: 12, fontWeight: 500, color: c.fgMuted }}>Pro / Enterprise</span>
                                </div>
                            </div>

                            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12 }}>Free Tier Limitations</h3>
                            <ul style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 640, listStyle: "none", padding: 0, margin: 0 }}>
                                {[
                                    "Public repositories can be deployed for free",
                                    "Private repositories may require a paid plan",
                                    "Excessive deployment frequency may be limited",
                                    "Large build workloads may be restricted",
                                ].map((t) => (
                                    <li key={t} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 14, color: c.fgMuted }}><Check style={{ height: 16, width: 16, color: c.primary, marginTop: 2, flexShrink: 0 }} />{t}</li>
                                ))}
                            </ul>
                            <p style={{ fontSize: 12, color: c.fgMuted, marginTop: 16, maxWidth: 640 }}>These limits help runatlas maintain reliable infrastructure for all users.</p>
                        </section>

                        {/* Where to Debug */}
                        <section>
                            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>Where to Debug Deployments</h3>
                            <p style={{ color: c.fgMuted, fontSize: 14, marginBottom: 16, maxWidth: 640 }}>If a deployment fails, check the following:</p>
                            <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 640 }}>
                                {[
                                    { title: "runatlas Deployments page", desc: "View runtime logs" },
                                    { title: "GitHub Actions tab", desc: "View CI/CD workflow logs" },
                                    { title: "Repository workflow file", desc: "Verify configuration" },
                                ].map(({ title, desc }) => (
                                    <div key={title} style={{ display: "flex", alignItems: "flex-start", gap: 12, borderRadius: 8, border: `1px solid ${c.border}`, background: c.card, padding: 16 }}>
                                        <Terminal style={{ height: 16, width: 16, color: c.primary, marginTop: 2, flexShrink: 0 }} />
                                        <div><p style={{ fontSize: 14, fontWeight: 500 }}>{title}</p><p style={{ fontSize: 12, color: c.fgMuted }}>{desc}</p></div>
                                    </div>
                                ))}
                            </div>
                            <p style={{ fontSize: 14, color: c.fgMuted, marginTop: 16 }}>If problems persist, contact{" "}
                                <a href="mailto:support@atlas.in.net" style={{ color: c.primary, textDecoration: "underline", textUnderlineOffset: 2 }}>support@atlas.in.net</a>
                            </p>
                        </section>

                        {/* Troubleshooting */}
                        <section id="troubleshooting">
                            <h2 style={{ fontSize: 24, fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 24 }}>Troubleshooting</h2>
                            <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 640 }}>
                                {[
                                    { q: "GitHub not connected", a: "Reconnect GitHub from your runatlas dashboard by navigating to Settings → Integrations and clicking \"Reconnect GitHub\"." },
                                    { q: "Repository not visible", a: "The repository must be selected during GitHub App installation. Reinstall the runatlas GitHub App and select the missing repositories." },
                                    { q: "Deployment failed", a: "Check the deployment logs in the Deployments page. Review the GitHub Actions tab for detailed CI/CD workflow errors." },
                                    { q: "GitHub App permissions", a: "The runatlas GitHub App must have read and write access to inject workflow files. Verify permissions in your GitHub settings under Installed Apps." },
                                ].map(({ q, a }) => (
                                    <div key={q} style={{ borderRadius: 12, border: `1px solid ${c.border}`, background: c.card, padding: 20 }}>
                                        <h4 style={{ fontWeight: 600, fontSize: 14, marginBottom: 8, display: "flex", alignItems: "center", gap: 8 }}><AlertTriangle style={{ height: 16, width: 16, color: c.primary }} />{q}</h4>
                                        <p style={{ fontSize: 14, color: c.fgMuted, lineHeight: 1.6 }}>{a}</p>
                                    </div>
                                ))}
                            </div>
                            <div style={{ marginTop: 32, borderRadius: 12, border: `1px solid ${c.primaryBorder}`, background: c.primaryMuted, padding: 24, maxWidth: 640 }}>
                                <h4 style={{ fontWeight: 600, marginBottom: 8, display: "flex", alignItems: "center", gap: 8 }}><Mail style={{ height: 16, width: 16, color: c.primary }} />Need more help?</h4>
                                <p style={{ fontSize: 14, color: c.fgMuted }}>Contact runatlas support at{" "}
                                    <a href="mailto:support@atlas.in.net" style={{ color: c.primary, textDecoration: "underline", textUnderlineOffset: 2 }}>support@atlas.in.net</a>
                                </p>
                            </div>
                        </section>

                        {/* Footer */}
                        <footer style={{ borderTop: `1px solid ${c.border}`, paddingTop: 32, paddingBottom: 48, textAlign: "center", fontSize: 12, color: c.fgMuted }}>
                            <p>© {new Date().getFullYear()} runatlas. All rights reserved.</p>
                        </footer>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Docs;
