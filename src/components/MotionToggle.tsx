export interface MotionToggleProps {
  paused: boolean;
  onToggle: () => void;
}

/** Stops everything that moves on its own: the hero network and the skills marquee. */
export function MotionToggle({ paused, onToggle, className = "" }: MotionToggleProps & { className?: string }) {
  return (
    <button type="button" className={`motion-toggle ${className}`} onClick={onToggle}>
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d={paused ? "M5 3l8 5-8 5z" : "M4 3h3v10H4zM9 3h3v10H9z"} />
      </svg>
      {paused ? "Play motion" : "Pause motion"}
    </button>
  );
}
