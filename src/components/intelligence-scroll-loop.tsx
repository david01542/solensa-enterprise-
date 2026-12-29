"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowDownRight } from "lucide-react";

const stages = [
  { number: "01", label: "FRAME THE QUESTION", title: "Begin with the work.", description: "Start from the operating context, the people involved and the outcome that matters." },
  { number: "02", label: "CONNECT THE SIGNALS", title: "See the whole system.", description: "Bring research, data and existing technology into one clear view of the challenge." },
  { number: "03", label: "ENGINEER A RESPONSE", title: "Make intelligence useful.", description: "Shape software and intelligent systems around real constraints and practical use." },
  { number: "04", label: "LEARN AND IMPROVE", title: "Keep the loop open.", description: "Learn from how a capability performs and refine it as needs change." },
];

const particles = Array.from({ length: 56 }, (_, index) => {
  const angle = index * 2.399963229728653;
  const radius = 132 + ((index * 47) % 188);
  return {
    index,
    x: Math.round(400 + Math.cos(angle) * radius * 1.03),
    y: Math.round(400 + Math.sin(angle) * radius * 0.94),
    radius: index % 9 === 0 ? 3 : index % 3 === 0 ? 2 : 1.35,
  };
});

export function IntelligenceScrollLoop() {
  const storyRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const story = storyRef.current;
    const visual = visualRef.current;
    if (!story || !visual) return;

    const steps = Array.from(story.querySelectorAll<HTMLElement>(".intelligence-scroll-step"));
    let frame = 0;
    const updateFromScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = story.getBoundingClientRect();
        if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;

        const focusLine = window.innerHeight * 0.5;
        const centers = steps.map((step) => {
          const stepBounds = step.getBoundingClientRect();
          return stepBounds.top + stepBounds.height / 2;
        });
        const firstCenter = centers[0] ?? focusLine;
        const lastCenter = centers.at(-1) ?? firstCenter;
        const progress = Math.max(0, Math.min(1, (focusLine - firstCenter) / Math.max(1, lastCenter - firstCenter)));
        const nextIndex = Math.round(progress * (steps.length - 1));
        setActiveIndex((current) => current === nextIndex ? current : nextIndex);
        visual.style.setProperty("--scroll-progress", progress.toFixed(4));
        visual.style.setProperty("--scroll-rotation", `${(progress - 0.5) * 46}deg`);
      });
    };

    updateFromScroll();
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", updateFromScroll);
    };
  }, []);

  return (
    <div className="intelligence-scroll-story" ref={storyRef}>
      <ol className="intelligence-scroll-steps" aria-label="Solensa intelligence loop">
        {stages.map((stage, index) => (
          <li key={stage.number} className="intelligence-scroll-step" data-active={activeIndex === index}>
            <span className="intelligence-scroll-index">{stage.number} <i /></span>
            <div className="intelligence-scroll-copy">
              <p>{stage.label}</p>
              <h3>{stage.title}</h3>
              <span>{stage.description}</span>
            </div>
            <ArrowDownRight className="intelligence-scroll-arrow" aria-hidden="true" size={19} />
          </li>
        ))}
      </ol>

      <figure className="intelligence-scroll-visual" ref={visualRef} data-stage={activeIndex} aria-label="Animated silver particle network forming connected research, intelligence and engineering systems">
        <div className="intelligence-scroll-field" aria-hidden="true" />
        <div className="intelligence-scroll-core" aria-hidden="true"><Image src="/images/solensa/solensa-mark-transparent.webp" alt="" width={112} height={112} /></div>
        <svg className="intelligence-scroll-network" viewBox="0 0 800 800" aria-hidden="true">
          <defs><radialGradient id="loop-core-glow"><stop stopColor="#eff4f7" stopOpacity=".34"/><stop offset=".48" stopColor="#aebbc3" stopOpacity=".08"/><stop offset="1" stopColor="#080b0d" stopOpacity="0"/></radialGradient></defs>
          <g className="intelligence-scroll-orbit">
            <circle cx="400" cy="400" r="146" />
            <circle cx="400" cy="400" r="224" />
            <circle cx="400" cy="400" r="310" />
            <path d="M400 90v620M90 400h620M181 181l438 438M619 181 181 619M400 90C273 194 224 303 224 400s49 206 176 310M400 90c127 104 176 213 176 310s-49 206-176 310" />
          </g>
          <circle className="intelligence-scroll-glow" cx="400" cy="400" r="196" fill="url(#loop-core-glow)" />
          <g className="intelligence-scroll-connections">
            {particles.filter((_, index) => index % 3 === 0).map((particle) => {
              const target = particles[(particle.index + 11) % particles.length];
              return <line key={`edge-${particle.index}`} x1={particle.x} y1={particle.y} x2={target.x} y2={target.y} />;
            })}
            {particles.filter((_, index) => index % 7 === 0).map((particle) => <line key={`spoke-${particle.index}`} x1="400" y1="400" x2={particle.x} y2={particle.y} />)}
          </g>
          <g className="intelligence-scroll-particles">
            {particles.map((particle) => <circle key={particle.index} className={`intelligence-scroll-particle intelligence-scroll-particle-${particle.index % 4}`} cx={particle.x} cy={particle.y} r={particle.radius} style={{ "--particle-delay": `${(particle.index % 13) * -0.29}s`, "--particle-duration": `${15 + (particle.index % 9) * 2}s` } as CSSProperties} />)}
          </g>
          <path className="intelligence-scroll-trace intelligence-scroll-trace-one" d="M75 510C194 510 203 196 342 196S486 572 626 572 670 294 755 294" />
          <path className="intelligence-scroll-trace intelligence-scroll-trace-two" d="M126 288C248 288 265 608 400 608S555 211 689 211" />
          <circle className="intelligence-scroll-pulse" cx="400" cy="176" r="5" />
          <circle className="intelligence-scroll-pulse intelligence-scroll-pulse-small" cx="624" cy="400" r="5" />
          <circle className="intelligence-scroll-pulse intelligence-scroll-pulse-small" cx="400" cy="624" r="5" />
          <circle className="intelligence-scroll-pulse intelligence-scroll-pulse-small" cx="176" cy="400" r="5" />
        </svg>
        <span className="intelligence-scroll-tag intelligence-scroll-tag-one">RESEARCH</span>
        <span className="intelligence-scroll-tag intelligence-scroll-tag-two">INTELLIGENCE</span>
        <span className="intelligence-scroll-tag intelligence-scroll-tag-three">ENGINEERING</span>
        <div className="intelligence-scroll-mobile-copy" aria-hidden="true">
          <p>{stages[activeIndex]?.label}</p>
          <h3>{stages[activeIndex]?.title}</h3>
          <span>{stages[activeIndex]?.description}</span>
        </div>
        <div className="intelligence-scroll-caption"><span>SCROLL LINKED VISUAL</span><span>{stages[activeIndex]?.number} / 04</span></div>
        <div className="intelligence-scroll-progress" aria-hidden="true"><span style={{ width: `${((activeIndex + 1) / stages.length) * 100}%` }} /></div>
      </figure>
    </div>
  );
}
