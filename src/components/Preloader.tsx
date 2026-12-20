import { memo } from "react";

/* Black screen: "Hello" rises letter by letter, then greetings flicker past (see lib/preloader.ts). */
export const Preloader = memo(function Preloader() {
  return (
    <div className="preloader" aria-hidden="true">
      <span className="preloader-text">
        {"Hello".split("").map((ch, i) => (
          <span key={i} style={{ animationDelay: `${i * 0.1}s` }}>
            {ch}
          </span>
        ))}
      </span>
    </div>
  );
});
