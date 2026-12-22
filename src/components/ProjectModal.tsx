import { useEffect, useRef, useState } from "react";
import type { Project } from "../types";
import { hasPage, isDocument } from "../lib/projects";
import { Arrow } from "./Icons";
import { Cover } from "./Cover";

interface Props {
  projects: Project[];
  visible: number[];
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
}

export function ProjectModal({ projects, visible, index, onChange, onClose }: Props) {
  const open = index !== null && !!projects[index];
  const modalRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const position = open ? visible.indexOf(index) : -1;

  const step = (direction: number) => {
    const next = position + direction;
    if (position !== -1 && next >= 0 && next < visible.length) onChange(visible[next]);
  };

  useEffect(() => {
    if (!open) return;
    triggerRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
      triggerRef.current?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
      if (event.key !== "Tab" || !modalRef.current) return;
      const focusable = [...modalRef.current.querySelectorAll<HTMLElement>("a[href], button")].filter(
        (el) => el.getClientRects().length && !(el as HTMLButtonElement).disabled,
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  const touchX = useRef<number | null>(null);
  const item = open ? projects[index] : null;
  const [brokenImage, setBrokenImage] = useState("");

  return (
    <div
      ref={modalRef}
      className={`modal${open ? " open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      aria-labelledby="modalTitle"
      inert={!open}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 60) step(dx < 0 ? 1 : -1);
      }}
    >
      <div className="modal-card" data-lenis-prevent>
        <button ref={closeRef} className="modal-close" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 3l10 10M13 3 3 13" />
          </svg>
        </button>
        <div className="modal-media">
          {/* Screenshots uploaded with the local admin are the project's own; anything else gets the drawn cover. */}
          {item?.image.startsWith("uploads/") && item.image !== brokenImage ? (
            <img
              key={item.image}
              src={item.image}
              alt={`Preview of ${item.title}`}
              width={640}
              height={400}
              onError={() => setBrokenImage(item.image)}
            />
          ) : (
            item && <Cover title={item.title} category={item.category} cover={item.cover} slot={Math.max(position, 0)} />
          )}
        </div>
        <div className="modal-body">
          <p className="modal-cat">{item?.category}</p>
          <h2 className="modal-title" id="modalTitle">
            {item?.title}
          </h2>
          <p className="modal-desc" lang="id">
            {item?.description}
          </p>
          <div className="modal-actions">
            {item?.githubLink && (
              <a href={item.githubLink} target="_blank" rel="noopener" className="btn btn--ink">
                See the code on GitHub <Arrow />
              </a>
            )}
            {item && hasPage(item) && (
              <a href={item.link} target="_blank" rel="noopener" className="btn btn--sand">
                {isDocument(item) ? "Open the document" : "Open the project page"}
              </a>
            )}
          </div>
          <div className="modal-nav">
            <button className="round-btn" onClick={() => step(-1)} disabled={position <= 0} aria-label="Previous project">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M10 12 4 8l6-4" />
              </svg>
            </button>
            <span className="modal-pos" aria-live="polite">
              {position === -1 ? "" : `${String(position + 1).padStart(2, "0")} / ${String(visible.length).padStart(2, "0")}`}
            </span>
            <button
              className="round-btn"
              onClick={() => step(1)}
              disabled={position === -1 || position >= visible.length - 1}
              aria-label="Next project"
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M6 4l6 4-6 4" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
