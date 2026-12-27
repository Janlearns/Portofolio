import { useEffect, useRef, type CSSProperties } from "react";
import type { Project } from "../types";

export interface Demo {
  item: Project;
  /** Centre of the pressed button; the page opens out of this point. */
  x: number;
  y: number;
}

/** A project's live demo, opened over the portfolio like a page of its own. */
export function DemoPage({ demo, open, onClose }: { demo: Demo | null; open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open) ref.current?.showModal();
    else ref.current?.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="demo"
      aria-labelledby="demoTitle"
      style={{ "--x": `${demo?.x ?? 0}px`, "--y": `${demo?.y ?? 0}px` } as CSSProperties}
      onClose={onClose}
    >
      <div className="demo-bar">
        <button type="button" className="btn btn--ink" onClick={onClose}>
          Back to portfolio
        </button>
        <h2 className="demo-title" id="demoTitle">
          {demo?.item.title}
        </h2>
        {/* The way out when a site refuses to load inside another page. */}
        {demo && (
          <a href={demo.item.demo} target="_blank" rel="noopener" className="text-link">
            New tab
          </a>
        )}
      </div>
      <div className="demo-body">
        <p>Loading the demo</p>
        {/* Stays mounted after closing, so reopening the demo keeps the conversation. */}
        {demo && <iframe src={demo.item.demo} title={`${demo.item.title} demo`} />}
      </div>
    </dialog>
  );
}
