import { CSSProperties } from "react";
import { ZoneKey } from "@/lib/zones";

export function ZoneIcon({
  icon,
  className,
  style,
}: {
  icon: ZoneKey | "storm" | "cloud-sun" | "tree" | "wheel";
  className?: string;
  style?: CSSProperties;
}) {
  switch (icon) {
    case "red":
    case "storm":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
          <path d="M6 14a4 4 0 0 1 .5-7.97A5 5 0 0 1 16.9 8.2 3.5 3.5 0 0 1 16.5 15H7a3 3 0 0 1-1-1Z" fill="currentColor" opacity="0.9" />
          <path d="M11 15l-2 4h2.5l-1.5 4 4.5-6h-2.5l1.5-2h-2.5Z" fill="currentColor" />
        </svg>
      );
    case "yellow":
    case "cloud-sun":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
          <circle cx="7.5" cy="7" r="3.2" fill="currentColor" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="7.5"
              y1="1.3"
              x2="7.5"
              y2="0"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              transform={`rotate(${deg} 7.5 7)`}
            />
          ))}
          <path d="M9 12a4.5 4.5 0 0 1 .5-8.96A5.5 5.5 0 0 1 20 6.4 3.8 3.8 0 0 1 19.5 14H10a3 3 0 0 1-1-2Z" fill="currentColor" opacity="0.85" />
        </svg>
      );
    case "green":
    case "tree":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
          <path d="M12 2 7 9h2.2L6 14h3l-3.5 6h12.9L15 14h3l-3.2-5H17L12 2Z" fill="currentColor" />
          <rect x="11" y="20" width="2" height="2" fill="currentColor" />
        </svg>
      );
    case "blue":
    case "wheel":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <line key={deg} x1="12" y1="4" x2="12" y2="1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" transform={`rotate(${deg} 12 12)`} />
          ))}
        </svg>
      );
    default:
      return null;
  }
}
