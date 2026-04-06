import { useCountUp } from "@/hooks/useCountUp";
import { LucideIcon } from "lucide-react";

interface StatItem {
  icon: LucideIcon;
  value: number;
  suffix: string;
  label: string;
}

interface Props {
  stats: StatItem[];
}

const AnimatedCounter = ({ stats }: Props) => {
  const counters = stats.map((s) => useCountUp(s.value, 2500));

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
      {stats.map((s, i) => (
        <div
          key={i}
          ref={counters[i].ref}
          className="text-center group"
        >
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl gradient-warm flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
            <s.icon className="w-7 h-7 text-primary-foreground" />
          </div>
          <p className="text-4xl md:text-5xl font-display font-bold text-gradient mb-1">
            {counters[i].count}{s.suffix}
          </p>
          <p className="text-sm text-muted-foreground font-medium">{s.label}</p>
        </div>
      ))}
    </div>
  );
};

export default AnimatedCounter;
