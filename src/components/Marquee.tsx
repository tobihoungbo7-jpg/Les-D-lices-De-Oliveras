import { IconSparkle } from "./Icons";

interface MarqueeProps {
  items: string[];
  dark?: boolean;
}

export default function Marquee({ items, dark = true }: MarqueeProps) {
  const row = (hidden: boolean) => (
    <div
      className="flex shrink-0 items-center"
      aria-hidden={hidden || undefined}
    >
      {items.map((item, i) => (
        <span key={`${item}-${i}`} className="flex items-center">
          <span className="px-6 font-display text-lg font-medium tracking-wide italic sm:text-xl">
            {item}
          </span>
          <IconSparkle
            className={dark ? "h-3.5 w-3.5 text-caramel-400" : "h-3.5 w-3.5 text-framboise-500"}
          />
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={
        dark
          ? "overflow-hidden border-y border-caramel-500/25 bg-cocoa-900 py-3.5 text-cream-100"
          : "overflow-hidden border-y border-cocoa-900/10 bg-cream-100 py-3.5 text-cocoa-800"
      }
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
