import { IconStar } from "./Icons";
import { cn } from "@/lib/utils";

interface StarsProps {
  value: number;
  className?: string;
  sizeClass?: string;
}

export default function Stars({ value, className, sizeClass = "h-3.5 w-3.5" }: StarsProps) {
  const pct = Math.max(0, Math.min(100, (value / 5) * 100));
  return (
    <span
      className={cn("relative inline-flex shrink-0", className)}
      role="img"
      aria-label={`Note : ${value.toFixed(1)} sur 5`}
    >
      <span className="flex gap-0.5 text-cream-300">
        {[0, 1, 2, 3, 4].map((i) => (
          <IconStar key={i} className={sizeClass} />
        ))}
      </span>
      <span
        className="absolute inset-0 flex gap-0.5 overflow-hidden text-caramel-500"
        style={{ width: `${pct}%` }}
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <IconStar key={i} className={cn(sizeClass, "shrink-0")} />
        ))}
      </span>
    </span>
  );
}
