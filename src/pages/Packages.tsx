import { useState } from "react";
import { MapPin, Clock, Check, X, Car, Hotel, ArrowRight, Star, Shield, Phone, Zap, Crown, Heart, Mountain, Camera, ChevronDown, ChevronUp, ExternalLink, Bed, Instagram, Linkedin, Sparkles, Trophy, Route } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";
import CarCarousel from "@/components/CarCarousel";
import AnimatedCounter from "@/components/AnimatedCounter";
import { Users } from "lucide-react";

import heroKonark from "@/assets/hero-konark.jpg";
import heroImg from "@/assets/hero-temple.jpg";
import puriImg from "@/assets/puri-beach.jpg";
import konarkImg from "@/assets/konark.jpg";
import chilikaImg from "@/assets/chilika.jpg";
import daringbadiImg from "@/assets/daringbadi.jpg";
import koraputImg from "@/assets/koraput.jpg";
import lingarajImg from "@/assets/lingaraj.jpg";
import chandrabagaImg from "@/assets/chandrabhaga.jpg";
import nandankanImg from "@/assets/nandankanan.jpg";
import romanticImg from "@/assets/romantic-dinner.jpg";
import satapadaImg from "@/assets/satapada.jpg";
import logo from "@/assets/logo.jpeg";



const stats = [
  { icon: Users, value: 500, suffix: "+", label: "Happy Travelers" },
  { icon: MapPin, value: 50, suffix: "+", label: "Destinations" },
  { icon: Star, value: 4, suffix: ".9", label: "Avg. Rating" },
  { icon: Heart, value: 100, suffix: "%", label: "Satisfaction" },
];

const usps = [
  { icon: Shield, title: "No Hidden Charges", desc: "Transparent pricing — toll, parking, driver allowance all included" },
  { icon: Zap, title: "Instant WhatsApp Booking", desc: "No forms, no waiting — book in 2 minutes via WhatsApp" },
  { icon: Star, title: "Local Expert Drivers", desc: "Born in Odisha — they know secret spots tourists miss" },
  { icon: Crown, title: "Flexible Customization", desc: "Swap destinations, extend stays — your trip, your rules" },
  { icon: Heart, title: "24/7 On-Trip Support", desc: "Dedicated support throughout — we're always one call away" },
  { icon: Bed, title: "Handpicked Hotels", desc: "We personally verify every hotel — no surprises" },
];

const comparison = [
  { feature: "Transparent Pricing (No Hidden Fees)", us: true, others: false },
  { feature: "WhatsApp Instant Booking", us: true, others: false },
  { feature: "Local Expert Drivers", us: true, others: false },
  { feature: "Flexible Trip Customization", us: true, others: false },
  { feature: "24/7 On-Trip Support", us: true, others: false },
  { feature: "Handpicked & Verified Hotels", us: true, others: false },
  { feature: "Free Cancellation (48hrs)", us: true, others: false },
  { feature: "AC Car Included", us: true, others: true },
  { feature: "Meals Included", us: true, others: false },
  { feature: "Sightseeing Covered", us: true, others: true },
];

const packages = [
  {
    id: "budget",
    name: "Budget Explorer",
    tagline: "Perfect for backpackers & solo travelers",
    price: "₹3,999",
    oldPrice: "₹5,999",
    duration: "2 Nights / 3 Days",
    icon: Mountain,
    coverImg: konarkImg,
    color: "from-secondary to-golden",
    accent: "bg-secondary",
    route: "Bhubaneswar → Puri → Konark → Bhubaneswar",
    car: "Maruti Dzire (AC)",
    hotels: [
      { name: "Hotel Gandhara, Puri", type: "Budget", price: "₹800/night", link: "https://www.google.com/maps/search/Hotel+Gandhara+Puri+Odisha" },
      { name: "Panthanivas Puri (OTDC)", type: "Govt.", price: "₹1,000/night", link: "https://www.google.com/maps/search/Panthanivas+Puri+OTDC" },
    ],
    highlights: ["Jagannath Temple Darshan", "Konark Sun Temple", "Puri Beach Sunrise", "Lingaraj Temple"],
    meals: "Breakfast included",
    timeline: [
      { day: "Day 1", title: "Bhubaneswar → Puri", desc: "Arrive Bhubaneswar, visit Lingaraj Temple & Udayagiri Caves. Drive to Puri (60km). Evening Jagannath Temple darshan & beach walk.", img: lingarajImg, stay: "Hotel Gandhara, Puri" },
      { day: "Day 2", title: "Puri → Konark → Puri", desc: "Sunrise at Puri Beach. Visit Konark Sun Temple (UNESCO) & Chandrabhaga Beach. Return for local market shopping.", img: konarkImg, stay: "Hotel Gandhara, Puri" },
      { day: "Day 3", title: "Puri → Bhubaneswar", desc: "Morning beach walk. Visit Raghurajpur artist village en route. Return to Bhubaneswar. Trip ends.", img: puriImg, stay: "—" },
    ],
  },
  {
    id: "standard",
    name: "Standard Discovery",
    tagline: "Best for families & groups",
    price: "₹6,999",
    oldPrice: "₹9,999",
    duration: "3 Nights / 4 Days",
    icon: Camera,
    coverImg: chilikaImg,
    color: "from-primary to-saffron",
    accent: "bg-primary",
    route: "Bhubaneswar → Puri → Konark → Chilika → Bhubaneswar",
    car: "Maruti Ertiga (AC)",
    hotels: [
      { name: "Hotel Holiday Resort, Puri", type: "3-Star", price: "₹2,500/night", link: "https://www.google.com/maps/search/Hotel+Holiday+Resort+Puri" },
      { name: "Panthanivas Satapada", type: "Lake View", price: "₹1,800/night", link: "https://www.google.com/maps/search/Panthanivas+Satapada+Chilika" },
    ],
    highlights: ["All Budget inclusions", "Chilika Lake boat ride", "Dolphin spotting", "Satapada", "Kalijai Temple"],
    meals: "Breakfast + 1 Lunch",
    timeline: [
      { day: "Day 1", title: "Bhubaneswar Sightseeing", desc: "Arrive Bhubaneswar. Visit Lingaraj Temple, Udayagiri & Khandagiri Caves, Dhauli Peace Pagoda. Evening at Nandankanan.", img: lingarajImg, stay: "Hotel Holiday Resort, Puri" },
      { day: "Day 2", title: "Puri Full Day", desc: "Jagannath Temple morning darshan. Gundicha Temple, Sudarshan Museum. Sunset at Puri Beach.", img: puriImg, stay: "Hotel Holiday Resort, Puri" },
      { day: "Day 3", title: "Konark → Chilika", desc: "Konark Sun Temple, Chandrabhaga Beach, ASI Museum. Drive to Satapada. Boat ride & dolphin spotting.", img: satapadaImg, stay: "Panthanivas Satapada" },
      { day: "Day 4", title: "Chilika → Bhubaneswar", desc: "Morning Kalijai Temple boat visit. Drive back via Pipili (appliqué craft village). Trip ends.", img: chilikaImg, stay: "—" },
    ],
  },
  {
    id: "premium",
    name: "Premium Heritage",
    tagline: "Luxury meets nature — the complete experience",
    price: "₹11,999",
    oldPrice: "₹16,999",
    duration: "4 Nights / 5 Days",
    icon: Star,
    coverImg: daringbadiImg,
    color: "from-terracotta to-primary",
    accent: "bg-terracotta",
    route: "Bhubaneswar → Puri → Konark → Chilika → Daringbadi → Bhubaneswar",
    car: "Toyota Innova (AC)",
    hotels: [
      { name: "Mayfair Heritage, Puri", type: "4-Star Heritage", price: "₹5,500/night", link: "https://www.google.com/maps/search/Mayfair+Heritage+Puri" },
      { name: "Panthanivas Satapada", type: "Lake View", price: "₹1,800/night", link: "https://www.google.com/maps/search/Panthanivas+Satapada" },
      { name: "Hill View Resort, Daringbadi", type: "Hill Resort", price: "₹3,000/night", link: "https://www.google.com/maps/search/Hill+View+Resort+Daringbadi" },
    ],
    highlights: ["All Standard inclusions", "Daringbadi hill station", "Coffee plantation tour", "Tribal village visit", "Pine forest trek"],
    meals: "All Meals Included",
    timeline: [
      { day: "Day 1", title: "Bhubaneswar → Puri", desc: "City temple tour — Lingaraj, Rajarani, Mukteswar. Drive to Puri. Heritage hotel check-in, evening beach.", img: lingarajImg, stay: "Mayfair Heritage, Puri" },
      { day: "Day 2", title: "Puri → Konark → Puri", desc: "Sunrise at beach. VIP darshan. Konark Sun Temple with guide. Chandrabhaga Beach. Spa & dinner.", img: chandrabagaImg, stay: "Mayfair Heritage, Puri" },
      { day: "Day 3", title: "Puri → Chilika Lake", desc: "Private boat ride — dolphin spotting, Bird Island. Kalijai Temple. Sunset over Chilika.", img: satapadaImg, stay: "Panthanivas Satapada" },
      { day: "Day 4", title: "Chilika → Daringbadi", desc: "Drive to Daringbadi (Kashmir of Odisha). Coffee plantation. Pine forest nature walk. Evening bonfire.", img: daringbadiImg, stay: "Hill View Resort, Daringbadi" },
      { day: "Day 5", title: "Daringbadi → Bhubaneswar", desc: "Morning hill viewpoint. Tribal market & village. Scenic drive back. Trip ends.", img: daringbadiImg, stay: "—" },
    ],
  },
  {
    id: "honeymoon",
    name: "Honeymoon Special",
    tagline: "Romance, privacy & unforgettable moments",
    price: "₹15,999",
    oldPrice: "₹22,999",
    duration: "5 Nights / 6 Days",
    icon: Heart,
    coverImg: romanticImg,
    color: "from-primary to-deep-maroon",
    accent: "bg-primary",
    route: "Bhubaneswar → Puri → Konark → Chilika → Daringbadi → Koraput → Bhubaneswar",
    car: "Innova Crysta (AC, Premium)",
    hotels: [
      { name: "Mayfair Waves, Puri", type: "5-Star Sea View", price: "₹8,000/night", link: "https://www.google.com/maps/search/Mayfair+Waves+Puri" },
      { name: "Chilika Lagoon Resort", type: "Luxury Lakeside", price: "₹6,000/night", link: "https://www.google.com/maps/search/Chilika+Lagoon+Resort" },
      { name: "Daringbadi Nature Camp", type: "Premium Camp", price: "₹4,500/night", link: "https://www.google.com/maps/search/Daringbadi+Nature+Camp" },
      { name: "Koraput Hill Resort", type: "Heritage Villa", price: "₹5,000/night", link: "https://www.google.com/maps/search/Koraput+Hill+Resort" },
    ],
    highlights: ["All Premium inclusions", "Couple spa treatment", "Candlelight beach dinner", "Private boat ride", "Tribal art village", "Sunrise point trek"],
    meals: "All Meals + Welcome Dinner + Candle Dinner",
    timeline: [
      { day: "Day 1", title: "Bhubaneswar → Puri", desc: "Airport pickup in Crysta. 5-star sea view check-in, welcome drink. Evening beach walk & candlelight dinner.", img: romanticImg, stay: "Mayfair Waves, Puri" },
      { day: "Day 2", title: "Puri Romance Day", desc: "Couple sunrise. Jagannath Temple. Spa session. Evening shopping. Rooftop dinner.", img: puriImg, stay: "Mayfair Waves, Puri" },
      { day: "Day 3", title: "Konark → Chilika", desc: "Konark Sun Temple & Chandrabhaga Beach photoshoot. Private sunset boat ride on Chilika.", img: satapadaImg, stay: "Chilika Lagoon Resort" },
      { day: "Day 4", title: "Chilika → Daringbadi", desc: "Morning dolphin watching. Scenic ghats drive. Coffee plantation stroll. Evening bonfire under stars.", img: daringbadiImg, stay: "Daringbadi Nature Camp" },
      { day: "Day 5", title: "Daringbadi → Koraput", desc: "Duduma Falls, tribal art village. Sunset at hill viewpoint. Heritage villa check-in.", img: koraputImg, stay: "Koraput Hill Resort" },
      { day: "Day 6", title: "Koraput → Bhubaneswar", desc: "Local tribal market. Scenic drive back. Trip ends with memories forever.", img: koraputImg, stay: "—" },
    ],
  },
];

const PackageCard = ({ pkg, index }: { pkg: typeof packages[0]; index: number }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200">

      {/* IMAGE */}
      <div className="relative h-56">
        <img
          src={pkg.coverImg ?? pkg.timeline[0].img}
          alt={pkg.name}
          className="w-full h-full object-cover"
        />

        {/* PRICE */}
        <div className="absolute top-4 left-4 bg-white px-4 py-2 rounded-xl shadow">
          <p className="text-xs line-through text-gray-400">{pkg.oldPrice}</p>
          <p className="text-xl font-bold text-orange-600">{pkg.price}</p>
        </div>

        {/* DURATION */}
        <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-xs">
          {pkg.duration}
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-5 space-y-4">

        {/* TITLE */}
        <div>
          <h3 className="text-lg font-bold text-gray-900">{pkg.name}</h3>
          <p className="text-sm text-gray-600">{pkg.tagline}</p>
        </div>

        {/* ROUTE */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
          <p className="text-xs font-semibold text-gray-500 uppercase">Route</p>
          <p className="text-sm font-medium text-gray-800">{pkg.route}</p>
        </div>

        {/* INFO */}
        <div className="flex flex-wrap gap-2">
          <span className="bg-gray-100 px-3 py-1 rounded-full text-xs text-gray-700">
            🚗 {pkg.car}
          </span>
          <span className="bg-gray-100 px-3 py-1 rounded-full text-xs text-gray-700">
            🏨 {pkg.hotels.length} Hotels
          </span>
          <span className="bg-gray-100 px-3 py-1 rounded-full text-xs text-gray-700">
            ✨ {pkg.meals}
          </span>
        </div>

        <div className="rounded-2xl border border-orange-100 bg-orange-50 p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-orange-700 mb-2">
            Need to bring
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="bg-white px-3 py-1 rounded-full text-xs font-medium text-orange-700">
              Valid ID proof
            </span>
            <span className="bg-white px-3 py-1 rounded-full text-xs font-medium text-orange-700">
              Sunscreen & hat
            </span>
            <span className="bg-white px-3 py-1 rounded-full text-xs font-medium text-orange-700">
              Comfortable shoes
            </span>
          </div>
        </div>

        {/* HIGHLIGHTS */}
        <div>
          <p className="text-xs font-semibold text-gray-500 uppercase mb-2">
            Highlights
          </p>
          <div className="flex flex-wrap gap-2">
            {pkg.highlights.map((h, i) => (
              <span
                key={i}
                className="text-xs bg-orange-50 text-orange-600 px-2 py-1 rounded-md"
              >
                ✓ {h}
              </span>
            ))}
          </div>
        </div>

        {/* HOTELS */}
        <div>
          <p className="text-xs font-semibold text-gray-500 uppercase mb-2">
            Hotels
          </p>

          {pkg.hotels.map((h, i) => (
            <div
              key={i}
              className="flex justify-between items-center text-sm border-b py-2"
            >
              <div>
                <p className="text-gray-800">{h.name}</p>
                <p className="text-xs text-gray-500">{h.type}</p>
              </div>
              <p className="text-orange-600 font-semibold">{h.price}</p>
            </div>
          ))}
        </div>

        {/* ROADMAP */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full border border-orange-400 text-orange-600 py-2 rounded-lg text-sm font-semibold hover:bg-orange-50"
        >
          {expanded ? "Hide Details" : "View Full Roadmap"}
        </button>

        {expanded && (
          <div className="space-y-4">
            {pkg.timeline.map((t, i) => (
              <div key={i} className="border rounded-lg p-3">
                <p className="text-xs text-orange-600 font-bold">{t.day}</p>
                <p className="text-sm font-semibold text-gray-800">
                  {t.title}
                </p>
                <p className="text-sm text-gray-600">{t.desc}</p>
              </div>
            ))}
          </div>
        )}

        {/* CTA */}
        <a
          href={`https://wa.me/919124584646?text=Hi I want to book ${pkg.name}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition">
            Book Now 
          </button>
        </a>
      </div>
    </div>
  );
};
const Packages = () => (
  <div>
    {/* Hero — bold, immersive */}
   <section className="relative h-screen flex items-center justify-center text-white">

  <img
    src={heroKonark}
    alt="Konark Sun Temple"
    className="absolute w-full h-full object-cover"
    loading="lazy"
  />

  <div className="absolute inset-0 bg-black/60"></div>

  <div className="relative z-10 text-center px-4">
    <h1 className="text-5xl md:text-7xl font-bold mb-4">
      Explore Odisha Like Never Before
    </h1>

    <p className="text-lg md:text-xl text-gray-200 mb-6">
      Beaches • Temples • Hills • Culture
    </p>

    <a href="https://wa.me/919124584646" target="_blank" rel="noopener noreferrer">
      <button className="bg-orange-500 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-orange-600">
        Book Now 
      </button>
    </a>
  </div>
</section>
<section className="py-20 bg-white">
      <div className="container mx-auto px-4">

        <h2 className="text-3xl font-bold text-center mb-12">
          Experience Odisha
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

          {[
            { name: "Konark Sun Temple", img: konarkImg },
            { name: "Jagannath Temple", img: heroImg },
            { name: "Chilika Lake", img: chilikaImg },
            { name: "Dolphin Ride", img: satapadaImg },
            { name: "Puri Beach", img: puriImg },
            { name: "Lingaraj Temple", img: lingarajImg },
            { name: "Daringbadi Hills", img: daringbadiImg },
            { name: "Koraput Valley", img: koraputImg },
          ].map((place, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
            >

              <img
                src={place.img}
                alt={place.name}
                className="w-full h-48 object-cover"
                loading="lazy"
              />

              <div className="p-3 text-center">
                <p className="font-semibold text-gray-800">
                  {place.name}
                </p>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>

    {/* Packages — the star section */}
    <section className="section-padding bg-foreground text-primary-foreground">
      <div className="container mx-auto">
        <ScrollReveal>
          <SectionHeading title="Our Packages" subtitle="Detailed itineraries with real hotels, full roadmaps & transparent pricing" light />
        </ScrollReveal>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {packages.map((pkg, i) => (
            <PackageCard key={pkg.id} pkg={pkg} index={i} />
          ))}
        </div>
      </div>
    </section>

    {/* Car Carousel */}
    <section className="section-padding bg-muted/50">
      <div className="container mx-auto">
        <ScrollReveal>
          <SectionHeading title="Our Fleet" subtitle="Comfortable AC vehicles with experienced local drivers" />
        </ScrollReveal>
        <CarCarousel />
      </div>
    </section>

    {/* Comparison Table */}
    <section className="section-padding">
      <div className="container mx-auto max-w-3xl">
        <ScrollReveal>
          <SectionHeading title="HI ODISHA vs Others" subtitle="See why 500+ travelers choose us over other companies" />
        </ScrollReveal>
        <ScrollReveal delay={150}>
          <div className="rounded-2xl overflow-hidden border shadow-lg">
            <div className="grid grid-cols-3 bg-foreground text-primary-foreground text-center font-display font-bold text-sm">
              <div className="p-4 text-left">Feature</div>
              <div className="p-4 gradient-warm">HI ODISHA</div>
              <div className="p-4">Others</div>
            </div>
            {comparison.map((row, i) => (
              <div key={i} className={`grid grid-cols-3 text-center text-sm ${i % 2 === 0 ? "bg-card" : "bg-muted/30"}`}>
                <div className="p-4 text-left font-medium text-sm">{row.feature}</div>
                <div className="p-4 flex items-center justify-center">
                  {row.us ? (
                    <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center">
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-destructive/10 flex items-center justify-center">
                      <X className="w-4 h-4 text-destructive" />
                    </div>
                  )}
                </div>
                <div className="p-4 flex items-center justify-center">
                  {row.others ? (
                    <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center">
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-destructive/10 flex items-center justify-center">
                      <X className="w-4 h-4 text-destructive" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>

    {/* CTA */}
    <section className="relative section-padding overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImg} alt="" className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 gradient-dark-overlay" />
      </div>
      <ScrollReveal>
        <div className="relative z-10 container mx-auto max-w-3xl text-center">
          <p className="text-golden font-body tracking-[0.3em] text-xs uppercase mb-4">✦ Ready to Book? ✦</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-6">Can't Decide? Let Us Help!</h2>
          <p className="text-primary-foreground/80 mb-8 text-lg">Send us your dates & group size — we'll recommend the perfect package</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://wa.me/919124584646?text=Hi%20I%20need%20help%20choosing%20a%20package" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="gradient-warm text-primary-foreground border-0 text-base px-10 py-6 shadow-lg">
                Chat on WhatsApp +91 91245 84646
              </Button>
            </a>
            <a href="tel:+919124584646">
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground bg-primary-foreground/10 text-base px-10 py-6 hover:bg-primary-foreground/20">
                <Phone className="mr-2 w-5 h-5" /> Call Now
              </Button>
            </a>
          </div>
        </div>
      </ScrollReveal>
    </section>
  </div>
);

export default Packages;
