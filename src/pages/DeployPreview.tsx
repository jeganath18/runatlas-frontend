import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Box, Check, GitBranch, GitPullRequest, Github, Globe2, LockKeyhole, Pause, Play, RotateCcw } from "lucide-react";

const steps = [
  { label: "Import", title: "Import a GitHub repository", duration: 2800, icon: Github,
    instruction: "Sign in with GitHub, choose your repository, and select Import and create build PR." },
  { label: "Merge", title: "Review and merge the build PR", duration: 3000, icon: GitPullRequest,
    instruction: "Open the generated PR in GitHub. Review the Dockerfile and workflow, then merge to main." },
  { label: "Verify", title: "Build and verify the container", duration: 3300, icon: Box,
    instruction: "GitHub Actions publishes the image to GHCR. RunAtlas checks the container on ARM64 in Mumbai." },
  { label: "Go live", title: "Open your live app", duration: 2900, icon: Globe2,
    instruction: "When the project shows Live, open its public HTTPS URL from the RunAtlas console." },
] as const;

export default function DeployPreview() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [finished, setFinished] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [generation, setGeneration] = useState(0);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    function updatePreference() {
      setReducedMotion(preference.matches);
      setPlaying(!preference.matches);
    }
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  function selectStep(index: number, play = false) {
    setStep(index);
    setPlaying(play);
    setFinished(false);
    setGeneration(value => value + 1);
  }

  function advance() {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      setPlaying(false);
      setFinished(true);
    }
  }

  function togglePlayback() {
    if (finished) selectStep(0, !reducedMotion);
    else if (reducedMotion) advance();
    else setPlaying(!playing);
  }

  const active = steps[step];
  const Icon = active.icon;
  const ControlIcon = finished ? RotateCcw : playing ? Pause : Play;
  const controlLabel = finished ? "Replay" : reducedMotion ? (step === steps.length - 1 ? "Finish" : "Next step") : playing ? "Pause" : "Play";

  return <section className="deploy-preview" aria-label="How RunAtlas works">
    <header className="preview-header">
      <span className="preview-window-mark"><ArrowDownRight size={15} aria-hidden="true" /></span>
      <span className="preview-header-title">Deploy walkthrough <small>12 sec</small></span>
      <button type="button" className="preview-playback" onClick={togglePlayback}>
        <ControlIcon size={15} aria-hidden="true" />{controlLabel}
      </button>
    </header>
    <div className="preview-body">
      <div key={step} className="preview-scene">
        <span className="preview-scene-icon"><Icon size={20} aria-hidden="true" /></span>
        <h2>{active.title}</h2>
        <p>{active.instruction}</p>
        <div className="preview-result">
          {step === 0 && <>
            <div><Github size={17} aria-hidden="true" /><strong>jeganath18/portfolio</strong><span className="preview-chip"><GitBranch size={12} aria-hidden="true" />main</span></div>
            <div className="preview-result-note">Import and create build PR <ArrowUpRight size={14} aria-hidden="true" /></div>
          </>}
          {step === 1 && <>
            <div><GitPullRequest size={17} aria-hidden="true" /><strong>Publish RunAtlas images</strong><span className="preview-chip">Merged</span></div>
            <div className="preview-result-note">Dockerfile <span aria-hidden="true">·</span> GitHub Actions workflow</div>
          </>}
          {step === 2 && <>
            <div><Check size={17} aria-hidden="true" /><strong>Image published to GHCR</strong><span className="preview-chip">ARM64</span></div>
            <div className="preview-result-note"><Check size={14} aria-hidden="true" />Mumbai health check · HTTP 200</div>
          </>}
          {step === 3 && <>
            <div><LockKeyhole size={17} aria-hidden="true" /><strong>Production is live</strong><span className="preview-chip">HTTPS</span></div>
            <div className="preview-result-note"><a href="https://jeganath.runatlas.tech" target="_blank" rel="noreferrer">jeganath.runatlas.tech <ArrowUpRight size={14} aria-hidden="true" /></a></div>
          </>}
        </div>
      </div>
    </div>
    <ol className="preview-timeline" aria-label="Walkthrough steps">
      {steps.map(({ label, duration }, index) => <li key={label}>
        <button type="button" aria-current={index === step ? "step" : undefined} onClick={() => selectStep(index)}>
          <span className="preview-track" aria-hidden="true">
            {index < step || finished
              ? <span className="preview-track-complete" />
              : index === step && !reducedMotion && <span
                className="preview-track-fill"
                key={generation}
                style={{ animationDuration: duration + "ms", animationPlayState: playing ? "running" : "paused" }}
                onAnimationEnd={advance}
              />}
          </span>
          {label}
        </button>
      </li>)}
    </ol>
    <p className="preview-caption">Illustrated walkthrough · actual build times vary</p>
  </section>;
}
