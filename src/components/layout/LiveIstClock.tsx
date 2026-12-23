"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

export interface LiveIstClockProps {
  className?: string;
  showCity?: boolean;
  showDot?: boolean;
  compact?: boolean;
}

function formatIstTime(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

export function LiveIstClock({
  className,
  showCity = false,
  showDot = true,
  compact = false,
}: LiveIstClockProps) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setTime(formatIstTime(new Date()));
    const raf = requestAnimationFrame(update);
    const timer = window.setInterval(update, 15000);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(timer);
    };
  }, []);

  return (
    <span
      className={cn(
        "dm-micro-label inline-flex items-center gap-2 whitespace-nowrap tabular-nums",
        className
      )}
      aria-label={
        time
          ? `Current time in India: ${time} IST`
          : "Current time in India, IST"
      }
    >
      {showDot && (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#5FB875]"
        />
      )}
      {showCity && <span>{compact ? "DEL" : "NEW DELHI"}</span>}
      <span>{time ?? "--:--"} IST</span>
    </span>
  );
}

export default LiveIstClock;
