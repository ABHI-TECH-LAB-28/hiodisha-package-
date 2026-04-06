import { useRef } from "react";
import { ChevronLeft, ChevronRight, Users, Fuel, Gauge } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import carDzire from "@/assets/car-dzire.jpg";
import carErtiga from "@/assets/car-ertiga.jpg";
import carInnova from "@/assets/car-innova.jpg";

const cars = [
  {
    name: "Maruti Dzire",
    img: carDzire,
    type: "Sedan · AC",
    seats: "4 Passengers",
    fuel: "Petrol / CNG",
    rate: "₹10/km",
    best: "Budget & Couple Trips",
  },
  {
    name: "Maruti Ertiga",
    img: carErtiga,
    type: "MUV · AC",
    seats: "6 Passengers",
    fuel: "Petrol / Diesel",
    rate: "₹14/km",
    best: "Family Trips",
  },
  {
    name: "Toyota Innova",
    img: carInnova,
    type: "MUV · AC",
    seats: "7 Passengers",
    fuel: "Diesel",
    rate: "₹18/km",
    best: "Group Tours",
  },
  {
    name: "Innova Crysta",
    img: carInnova,
    type: "Premium MUV · AC",
    seats: "7 Passengers",
    fuel: "Diesel",
    rate: "₹22/km",
    best: "Luxury & Honeymoon",
  },
];

const CarCarousel = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = 340;
    scrollRef.current.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <ScrollReveal>
      <div className="relative">
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 rounded-full bg-card border shadow-lg flex items-center justify-center hover:bg-muted transition-colors hidden md:flex"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 rounded-full bg-card border shadow-lg flex items-center justify-center hover:bg-muted transition-colors hidden md:flex"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scroll-smooth pb-4 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {cars.map((car, i) => (
            <div key={i} className="min-w-[300px] md:min-w-[320px] snap-start flex-shrink-0 bg-card rounded-2xl border overflow-hidden hover-lift shadow-md group">
              <div className="h-48 overflow-hidden bg-muted/30 p-4 flex items-center justify-center">
                <img src={car.img} alt={car.name} className="max-h-full w-auto object-contain transition-transform duration-700 group-hover:scale-110" loading="lazy" />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-display font-bold text-lg">{car.name}</h4>
                  <span className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground">{car.type}</span>
                </div>
                <div className="space-y-2 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-2"><Users className="w-4 h-4 text-primary" /> {car.seats}</div>
                  <div className="flex items-center gap-2"><Fuel className="w-4 h-4 text-primary" /> {car.fuel}</div>
                  <div className="flex items-center gap-2"><Gauge className="w-4 h-4 text-primary" /> Best for: {car.best}</div>
                </div>
                <div className="pt-3 border-t">
                  <p className="text-2xl font-bold text-gradient">{car.rate}</p>
                  <p className="text-xs text-muted-foreground">minimum 250km/day</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-2 mt-4 md:hidden">
          {cars.map((_, i) => (
            <div key={i} className="w-2 h-2 rounded-full bg-primary/30" />
          ))}
        </div>
      </div>
    </ScrollReveal>
  );
};

export default CarCarousel;
