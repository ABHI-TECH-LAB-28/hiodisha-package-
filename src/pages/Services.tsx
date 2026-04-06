/// <reference types="react" />
import { Hotel, Car, Compass, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";
import carDzire from "@/assets/car-dzire.jpg";
import carErtiga from "@/assets/car-ertiga.jpg";
import carInnova from "@/assets/car-innova.jpg";
import hotelBudget from "@/assets/hotel-budget.jpg";
import hotelStandard from "@/assets/hotel-standard.jpg";
import hotelPremium from "@/assets/hotel-premium.jpg";
import hotelLuxury from "@/assets/hotel-luxury.jpg";

const hotels = [
  { tier: "Budget", range: "₹800 - ₹1,500/night", desc: "Clean rooms with basic amenities, Dharamshalas, guest houses", stars: 2, img: hotelBudget },
  { tier: "Standard", range: "₹1,500 - ₹3,500/night", desc: "3-star hotels with AC, Wi-Fi, breakfast included", stars: 3, img: hotelStandard },
  { tier: "Premium", range: "₹3,500 - ₹7,000/night", desc: "4-star hotels, pool, spa, restaurant, sea/lake views", stars: 4, img: hotelPremium },
  { tier: "Luxury", range: "₹7,000 - ₹15,000/night", desc: "5-star resorts, private beach access, suite rooms, fine dining", stars: 5, img: hotelLuxury },
];

const cars = [
  { name: "Maruti Dzire", type: "Sedan", capacity: "4 passengers", rate: "₹10/km", best: "Budget & couple trips", img: carDzire },
  { name: "Maruti Ertiga", type: "MUV", capacity: "6 passengers", rate: "₹14/km", best: "Family trips", img: carErtiga },
  { name: "Toyota Innova", type: "MUV", capacity: "7 passengers", rate: "₹18/km", best: "Premium group tours", img: carInnova },
  { name: "Innova Crysta", type: "Premium MUV", capacity: "7 passengers", rate: "₹22/km", best: "Luxury & honeymoon", img: carInnova },
];

const servicesData = [
  { icon: Hotel, title: "Hotel Booking", desc: "From budget dharamshalas to 5-star resorts — we arrange the best stays across Odisha" },
  { icon: Car, title: "Car Rental", desc: "AC vehicles with experienced local drivers who know every route in Odisha" },
  { icon: Compass, title: "Custom Plans", desc: "Tell us your dates, budget & interests — we'll create your perfect Odisha itinerary" },
];

const Services = () => (
  <div className="pt-20">
    {/* Services Overview */}
    <section className="section-padding">
      <div className="container mx-auto">
        <ScrollReveal>
          <SectionHeading title="Our Services" subtitle="Everything you need for the perfect Odisha trip" />
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {servicesData.map((s, i) => (
            <ScrollReveal key={i} delay={i * 120} direction="scale">
              <div className="text-center p-8 bg-card rounded-2xl border hover-lift shadow-sm h-full">
                <div className="w-16 h-16 rounded-xl gradient-warm flex items-center justify-center mx-auto mb-4">
                  <s.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-display font-bold mb-2">{s.title}</h3>
                <p className="text-muted-foreground text-sm">{s.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Hotels */}
        <ScrollReveal>
          <SectionHeading title="Hotel Options" subtitle="Comfortable stays for every budget" />
        </ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {hotels.map((h, i) => (
            <ScrollReveal key={i} delay={i * 100} direction={i % 2 === 0 ? "left" : "right"}>
              <div className="bg-card rounded-xl border overflow-hidden hover-lift shadow-sm h-full">
                <div className="h-40 overflow-hidden">
                  <img src={h.img} alt={h.tier} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" loading="lazy" width={800} height={512} />
                </div>
                <div className="p-5">
                  <div className="flex gap-0.5 mb-2">
                    {Array.from({ length: h.stars }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-golden text-golden" />
                    ))}
                  </div>
                  <h4 className="font-display font-bold text-lg mb-1">{h.tier}</h4>
                  <p className="text-primary font-semibold text-sm mb-2">{h.range}</p>
                  <p className="text-muted-foreground text-xs">{h.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Cars */}
        <ScrollReveal>
          <SectionHeading title="Car Rental Options" subtitle="Comfortable AC vehicles with experienced drivers" />
        </ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {cars.map((c, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <div className="bg-card rounded-xl border overflow-hidden hover-lift shadow-sm h-full">
                <div className="h-40 overflow-hidden bg-muted/30">
                  <img src={c.img} alt={c.name} className="w-full h-full object-contain transition-transform duration-500 hover:scale-105 p-2" loading="lazy" width={800} height={512} />
                </div>
                <div className="p-5">
                  <h4 className="font-display font-bold text-lg mb-1">{c.name}</h4>
                  <p className="text-xs text-muted-foreground mb-3">{c.type} · {c.capacity}</p>
                  <p className="text-primary font-bold text-xl mb-1">{c.rate}</p>
                  <p className="text-xs text-muted-foreground">Best for: {c.best}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="text-center">
            <a href="https://wa.me/919124754242?text=Hi%20I%20need%20a%20custom%20travel%20plan" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="gradient-warm text-primary-foreground border-0 px-8">Get Custom Quote on WhatsApp</Button>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  </div>
);

export default Services;
