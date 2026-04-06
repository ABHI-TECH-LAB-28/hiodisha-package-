interface Props {
  title: string;
  subtitle?: string;
  className?: string;
  light?: boolean;
}

const SectionHeading = ({ title, subtitle, className = "", light = false }: Props) => (
  <div className={`text-center mb-14 ${className}`}>
    <div className="flex items-center justify-center gap-4 mb-4">
      <div className="h-px w-12 gradient-warm" />
      <span className={`text-xs font-body font-semibold tracking-[0.3em] uppercase ${light ? "text-golden" : "text-primary"}`}>✦</span>
      <div className="h-px w-12 gradient-warm" />
    </div>
    <h2 className={`text-3xl md:text-5xl font-display font-bold mb-4 leading-tight ${light ? "text-primary-foreground" : ""}`}>{title}</h2>
    {subtitle && <p className={`max-w-2xl mx-auto text-base ${light ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{subtitle}</p>}
    <div className="mt-5 mx-auto w-28 h-1 gradient-warm rounded-full" />
  </div>
);

export default SectionHeading;
