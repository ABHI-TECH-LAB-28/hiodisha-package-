import { useEffect, useRef, useState } from "react";

const stops = [
  { name: "Bhubaneswar", x: 62, y: 18, desc: "Start Point — Temple City" },
  { name: "Puri", x: 72, y: 35, desc: "Jagannath Temple & Beach" },
  { name: "Konark", x: 78, y: 28, desc: "UNESCO Sun Temple" },
  { name: "Chilika", x: 55, y: 50, desc: "Asia's Largest Lagoon" },
  { name: "Daringbadi", x: 42, y: 65, desc: "Kashmir of Odisha" },
  { name: "Koraput", x: 35, y: 82, desc: "Tribal Heartland" },
];

// SVG path points for the route
const pathPoints = stops.map((s) => `${s.x},${s.y}`);
const svgPath = `M ${pathPoints.join(" L ")}`;

const AnimatedTravelMap = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowH = window.innerHeight;
      const start = windowH;
      const end = -rect.height;
      const raw = (start - rect.top) / (start - end);
      setProgress(Math.min(1, Math.max(0, raw)));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const activeStopIndex = Math.min(stops.length - 1, Math.floor(progress * stops.length));

  // Interpolate car position along the path
  const getCarPosition = () => {
    const segmentProgress = progress * (stops.length - 1);
    const idx = Math.min(stops.length - 2, Math.floor(segmentProgress));
    const t = segmentProgress - idx;
    const from = stops[idx];
    const to = stops[idx + 1];
    return {
      x: from.x + (to.x - from.x) * t,
      y: from.y + (to.y - from.y) * t,
    };
  };

  const car = getCarPosition();

  return (
    <div ref={containerRef} className="relative">
      <svg viewBox="0 0 100 100" className="w-full max-w-3xl mx-auto" style={{ aspectRatio: "1/1" }}>
        {/* Background map styling */}
        <defs>
          <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(8, 72%, 50%)" />
            <stop offset="50%" stopColor="hsl(25, 90%, 55%)" />
            <stop offset="100%" stopColor="hsl(42, 85%, 55%)" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="0.8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Odisha outline (simplified) */}
        <path
          d="M 30 5 Q 50 2 80 8 Q 90 15 85 35 Q 82 50 75 55 Q 65 62 55 70 Q 45 78 38 85 Q 30 92 25 85 Q 20 75 22 60 Q 25 45 28 30 Q 29 15 30 5 Z"
          fill="hsl(30, 15%, 90%)"
          stroke="hsl(30, 20%, 80%)"
          strokeWidth="0.5"
          opacity="0.6"
        />

        {/* Full route path (faded) */}
        <path d={svgPath} fill="none" stroke="hsl(30, 20%, 80%)" strokeWidth="0.6" strokeDasharray="2,2" />

        {/* Animated route path (progress) */}
        <path
          d={svgPath}
          fill="none"
          stroke="url(#routeGrad)"
          strokeWidth="1"
          strokeLinecap="round"
          strokeDasharray="200"
          strokeDashoffset={200 - progress * 200}
          filter="url(#glow)"
          style={{ transition: "stroke-dashoffset 0.1s linear" }}
        />

        {/* Stop markers */}
        {stops.map((stop, i) => {
          const isActive = i <= activeStopIndex;
          const isCurrent = i === activeStopIndex;
          return (
            <g key={i}>
              {/* Pulse ring for current */}
              {isCurrent && (
                <circle cx={stop.x} cy={stop.y} r="3" fill="none" stroke="hsl(8, 72%, 50%)" strokeWidth="0.3" opacity="0.5">
                  <animate attributeName="r" from="2" to="5" dur="1.5s" repeatCount="indefinite" />
                  <animate attributeName="opacity" from="0.6" to="0" dur="1.5s" repeatCount="indefinite" />
                </circle>
              )}
              <circle
                cx={stop.x}
                cy={stop.y}
                r={isCurrent ? "2.2" : "1.5"}
                fill={isActive ? "hsl(8, 72%, 50%)" : "hsl(30, 20%, 80%)"}
                stroke="white"
                strokeWidth="0.5"
                style={{ transition: "all 0.3s ease" }}
              />
              {/* Label */}
              <text
                x={stop.x + (stop.x > 60 ? -1 : 3.5)}
                y={stop.y - 3}
                fontSize="2.8"
                fontWeight={isCurrent ? "bold" : "normal"}
                fill={isActive ? "hsl(15, 30%, 12%)" : "hsl(15, 10%, 55%)"}
                textAnchor={stop.x > 60 ? "end" : "start"}
                style={{ transition: "fill 0.3s ease" }}
              >
                {stop.name}
              </text>
              {isCurrent && (
                <text
                  x={stop.x + (stop.x > 60 ? -1 : 3.5)}
                  y={stop.y + 0.5}
                  fontSize="1.8"
                  fill="hsl(8, 72%, 50%)"
                  textAnchor={stop.x > 60 ? "end" : "start"}
                >
                  {stop.desc}
                </text>
              )}
            </g>
          );
        })}

        {/* Animated car icon */}
        <g style={{ transition: "transform 0.1s linear" }} transform={`translate(${car.x - 2}, ${car.y - 2})`}>
          <rect x="0" y="0.5" width="4" height="2.2" rx="0.6" fill="hsl(8, 72%, 50%)" />
          <rect x="0.4" y="0" width="1.2" height="1" rx="0.3" fill="hsl(25, 90%, 55%)" />
          <rect x="2.4" y="0" width="1.2" height="1" rx="0.3" fill="hsl(25, 90%, 55%)" />
          <circle cx="1" cy="3" r="0.5" fill="hsl(15, 30%, 12%)" />
          <circle cx="3" cy="3" r="0.5" fill="hsl(15, 30%, 12%)" />
        </g>
      </svg>

      {/* Stop cards below */}
      <div className="flex flex-wrap justify-center gap-3 mt-8">
        {stops.map((stop, i) => (
          <div
            key={i}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-500 ${
              i <= activeStopIndex
                ? "gradient-warm text-primary-foreground shadow-lg scale-105"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {stop.name}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnimatedTravelMap;
