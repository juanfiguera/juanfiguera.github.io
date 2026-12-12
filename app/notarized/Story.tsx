"use client";

import { useEffect, useRef, useState } from "react";
import { Drawing, TALL, WIDE } from "./Drawing";

const STEPS = [
  {
    title: "You give your agent a job",
    body: "Clean up old drafts in your file storage.",
  },
  {
    title: "It does the job and writes its own log",
    body: "Storage deleted 1,284 files. The agent's log says 12 drafts. A prompt injection, a bug, or an edit after the fact.",
  },
  {
    title: "The agent's log is all you see",
    body: "Its version reaches you. The real number never does.",
  },
  {
    title: "With Sello, the storage service writes a receipt",
    body: "Signed with the service's own key and sealed so only you can open it. The agent can't forge it or change it.",
  },
  {
    title: "You check the receipt yourself",
    body: "It sits in a public log. You pull it, verify it and open it, and the 1,284 shows up.",
  },
];

// The story starts a little before the figure pins, so step 1 plays while the
// reader is already looking at it rather than while it is still off screen.
const LEAD_IN = 0.15;

type Geometry = { scrolled: number; total: number };

function measure(track: HTMLElement): Geometry {
  const viewport = window.innerHeight;
  const rect = track.getBoundingClientRect();
  return {
    scrolled: viewport * LEAD_IN - rect.top,
    total: rect.height - viewport + viewport * LEAD_IN,
  };
}

export function Story() {
  const trackRef = useRef<HTMLElement | null>(null);
  // -1 means the reader hasn't scrolled into the story yet, so nothing has played.
  const [step, setStep] = useState(-1);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const { scrolled, total } = measure(track);
      const progress = Math.min(Math.max(scrolled / total, 0), 0.9999) * STEPS.length;
      // Written straight to the element so the progress bar can follow the
      // scroll every frame without re-rendering the drawing.
      track.style.setProperty("--within", String(progress % 1));
      setStep(scrolled < 0 ? -1 : Math.floor(progress));
    };
    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const { scrolled, total } = measure(track);
    const target = ((index + 0.15) / STEPS.length) * total;
    window.scrollBy({ top: target - scrolled, behavior: "smooth" });
  };

  const started = step >= 0;
  const current = STEPS[Math.max(step, 0)];

  return (
    <section ref={trackRef} className="nz-story" aria-label="How it works, in five steps">
      <div className="nz-story-pin">
        <div className="nz-story-text" aria-live="polite">
          <span className="nz-fig">{started ? `${step + 1} / ${STEPS.length}` : "How it works"}</span>
          <h2 key={`t${step}`}>{started ? current.title : "Five steps, one example"}</h2>
          <p key={`b${step}`}>{started ? current.body : "Scroll to play it."}</p>
        </div>

        <div className="nz-plate" data-started={started}>
          <div className="nz-only-wide">
            <Drawing layout={WIDE} step={step} />
          </div>
          <div className="nz-only-tall">
            <Drawing layout={TALL} step={step} />
          </div>
          {started ? null : (
            <span className="nz-scroll-hint" aria-hidden="true">
              Scroll ↓
            </span>
          )}
        </div>

        <div className="nz-segments">
          {STEPS.map((item, index) => (
            <button
              key={item.title}
              type="button"
              className="nz-segment"
              data-state={index < step ? "done" : index === step ? "active" : "todo"}
              aria-label={`Step ${index + 1}: ${item.title}`}
              aria-current={index === step}
              onClick={() => goTo(index)}
            >
              <span className="nz-segment-fill" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
