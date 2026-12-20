import { useEffect, useState } from "react";
import { profile } from "../data/profile";

const format = () =>
  new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: profile.timeZone }).format(new Date());

/** Live local time in Bandung, e.g. "14:05 GMT+7". */
export function Clock({ className = "clock" }: { className?: string }) {
  const [time, setTime] = useState(format);
  useEffect(() => {
    const id = setInterval(() => setTime(format()), 10_000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className={className}>
      <time>{time}</time> <span className="clock-tz">{profile.tzLabel}</span>
    </span>
  );
}
