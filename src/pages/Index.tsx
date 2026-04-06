import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Star, Users, Heart, Mountain, Palmtree, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";
import AnimatedCounter from "@/components/AnimatedCounter";
import heroImg from "@/assets/hero-temple.jpg";
import heroKonark from "@/assets/hero-konark.jpg";
import puriImg from "@/assets/puri-beach.jpg";
import konarkImg from "@/assets/konark.jpg";
import chilikaImg from "@/assets/chilika.jpg";
import daringbadiImg from "@/assets/daringbadi.jpg";
import simlipalImg from "@/assets/simlipal.jpg";
import koraputImg from "@/assets/koraput.jpg";
import odissiImg from "@/assets/odissi-dance.jpg";
import pattachitraImg from "@/assets/pattachitra.jpg";
import rathYatraImg from "@/assets/rath-yatra.jpg";
import tribalDanceImg from "@/assets/tribal-dance.jpg";
import handicraftImg from "@/assets/handicraft.jpg";
import logo from "@/assets/logo.jpeg";

const heroSlides = [heroImg, heroKonark];

const stats = [
  { icon: Users, value: 500, suffix: "+", label: "Happy Travelers" },
  { icon: MapPin, value: 50, suffix: "+", label: "Destinations" },
  { icon: Star, value: 4, suffix: ".9", label: "Avg. Rating" },
  { icon: Heart, value: 100, suffix: "%", label: "Satisfaction" },
];

const featuredDestinations = [
  { name: "Puri Beach", img: puriImg, tag: "Beach & Spiritual" },
  { name: "Konark Sun Temple", img: konarkImg, tag: "UNESCO Heritage" },
  { name: "Chilika Lake", img: chilikaImg, tag: "Nature & Wildlife" },
  { name: "Daringbadi", img: daringbadiImg, tag: "Hill Station" },
  { name: "Simlipal", img: simlipalImg, tag: "Tiger Reserve" },
  { name: "Koraput", img: koraputImg, tag: "Tribal Culture" },
];

const cultureItems = [
  { name: "Odissi Dance", img: odissiImg, desc: "A classical dance form originating from the temples of Odisha — one of India's oldest surviving dance traditions." },
  { name: "Pattachitra Art", img: pattachitraImg, desc: "Traditional cloth-based scroll painting with rich mythological narratives in vibrant red, yellow & black." },
  { name: "Rath Yatra", img: rathYatraImg, desc: "The world-famous chariot festival of Lord Jagannath in Puri — attended by millions from across the globe." },
  { name: "Tribal Heritage", img: tribalDanceImg, desc: "Home to 62 tribes, Odisha's tribal culture features unique folk dances, crafts, and living traditions." },
];

const packages = [
  { name: "Budget", price: "₹4,999", duration: "2N/3D", color: "from-secondary to-golden", icon: Mountain },
  { name: "Standard", price: "₹8,999", duration: "3N/4D", color: "from-primary to-saffron", icon: Camera },
  { name: "Premium", price: "₹14,999", duration: "4N/5D", color: "from-terracotta to-primary", icon: Star },
  { name: "Honeymoon", price: "₹19,999", duration: "5N/6D", color: "from-primary to-deep-maroon", icon: Heart },
];

const Index = () => {
  const [heroIdx, setHeroIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setHeroIdx((p) => (p + 1) % heroSlides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      {/* Hero with auto-sliding background */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {heroSlides.map((src, i) => (
          <img
            key={i}
            src={src}
            alt="Odisha"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[2000ms] ${i === heroIdx ? "opacity-100" : "opacity-0"}`}
            width={1920}
            height={1080}
          />
        ))}
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute inset-0 bg-foreground/40" />

        <div className="relative z-10 text-center px-4 max-w-5xl">
          <div className="animate-fade-in">
            <img src={logo} alt="HI ODISHA" className="w-28 h-28 md:w-36 md:h-36 mx-auto mb-6 rounded-2xl shadow-2xl object-contain bg-primary-foreground/95 p-3" />
            <p className="text-golden font-body font-semibold tracking-[0.4em] uppercase mb-4 text-xs md:text-sm">
              ✦ Discover the Soul of India ✦
            </p>
            <h1 className="text-5xl md:text-8xl font-display font-bold text-primary-foreground mb-6 leading-none tracking-wider">
              HI ODISHA
            </h1>
            <p className="text-primary-foreground/85 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Ancient temples · Pristine beaches · Misty hills · Vibrant tribal culture
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: "0.4s" }}>
            <Link to="/packages">
              <Button size="lg" className="gradient-warm text-primary-foreground border-0 text-base px-10 py-6 text-lg shadow-lg">
                Explore Packages <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/destinations">
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground bg-primary-foreground/10 backdrop-blur-sm text-base px-10 py-6 text-lg hover:bg-primary-foreground/20">
                View Destinations
              </Button>
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-7 h-11 rounded-full border-2 border-primary-foreground/50 flex items-start justify-center p-1.5">
            <div className="w-1.5 h-3 rounded-full bg-golden animate-float" />
          </div>
        </div>
      </section>

      {/* Culture & Heritage Section */}
      <section className="section-padding">
        <div className="container mx-auto">
          <ScrollReveal>
            <SectionHeading
              title="Culture & Heritage"
              subtitle="Odisha is a land of living traditions — from classical dance to ancient art forms that have survived millennia"
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {cultureItems.map((item, i) => (
              <ScrollReveal key={i} delay={i * 120} direction={i % 2 === 0 ? "left" : "right"}>
                <div className="group cultural-card bg-card rounded-2xl overflow-hidden border hover-lift shadow-md flex flex-col md:flex-row h-full">
                  <div className="md:w-2/5 h-56 md:h-auto overflow-hidden shrink-0">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                  </div>
                  <div className="p-6 md:p-8 flex flex-col justify-center">
                    <h3 className="text-xl md:text-2xl font-display font-bold mb-3">{item.name}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Handicraft spotlight */}
          <ScrollReveal delay={200}>
            <div className="mt-12 relative rounded-2xl overflow-hidden h-64 md:h-80 group">
              <img src={handicraftImg} alt="Odisha Handicrafts" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 gradient-dark-overlay flex items-center justify-center">
                <div className="text-center px-4">
                  <p className="text-golden font-body tracking-[0.3em] text-xs uppercase mb-3">Traditional Craftsmanship</p>
                  <h3 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-2">Silver Filigree & Dhokra Art</h3>
                  <p className="text-primary-foreground/70 max-w-lg mx-auto text-sm">Centuries-old metalwork traditions that make Odisha a treasure trove for art lovers</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="section-padding bg-foreground text-primary-foreground">
        <div className="container mx-auto">
          <ScrollReveal>
            <SectionHeading title="Popular Destinations" subtitle="Explore the most breathtaking places in Odisha" light />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredDestinations.map((d, i) => (
              <ScrollReveal key={i} delay={i * 80} direction="scale">
                <Link to="/destinations" className="group relative rounded-2xl overflow-hidden block h-80 hover-lift">
                  <img src={d.img} alt={d.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" width={800} height={600} />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <span className="px-3 py-1 rounded-full text-[10px] font-semibold gradient-warm text-primary-foreground uppercase tracking-wider">{d.tag}</span>
                    <p className="text-primary-foreground font-display font-bold text-xl mt-2">{d.name}</p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tour Packages */}
      <section className="section-padding">
        <div className="container mx-auto">
          <ScrollReveal>
            <SectionHeading title="Tour Packages" subtitle="Handcrafted itineraries for every traveler and budget" />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((p, i) => (
              <ScrollReveal key={i} delay={i * 100} direction="scale">
                <div className="cultural-card bg-card rounded-2xl overflow-hidden hover-lift shadow-md border h-full group">
                  <div className={`h-2 bg-gradient-to-r ${p.color}`} />
                  <div className="p-7 text-center">
                    <div className="w-14 h-14 rounded-2xl gradient-warm flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300">
                      <p.icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <h3 className="font-display font-bold text-xl mb-1 tracking-wide">{p.name}</h3>
                    <p className="text-muted-foreground text-sm mb-5">{p.duration}</p>
                    <p className="text-4xl font-bold text-gradient mb-1">{p.price}</p>
                    <p className="text-xs text-muted-foreground mb-6">per person</p>
                    <Link to="/packages">
                      <Button className="w-full gradient-warm text-primary-foreground border-0" size="sm">View Details</Button>
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section-padding bg-muted/50">
        <div className="container mx-auto">
          <ScrollReveal>
            <SectionHeading title="Our Coverage Area" subtitle="We cover all major tourist destinations across Odisha" />
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div className="rounded-2xl overflow-hidden shadow-lg border h-[400px] md:h-[500px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3846944.2542709145!2d82.5!3d20.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a226aece9af3bfd%3A0x133625a5e3fd37b1!2sOdisha!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                referrerPolicy="no-referrer-when-downgrade" title="Odisha Map"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="relative section-padding overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroKonark} alt="" className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 gradient-dark-overlay" />
        </div>
        <ScrollReveal>
          <div className="relative z-10 container mx-auto max-w-3xl text-center">
            <p className="text-golden font-body tracking-[0.3em] text-xs uppercase mb-4">✦ Start Your Journey ✦</p>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-6 leading-tight">Ready to Explore the Magic of Odisha?</h2>
            <p className="text-primary-foreground/80 mb-10 text-lg">Contact us on WhatsApp for instant booking and custom travel plans</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://wa.me/919124754242?text=Hi%20I%20want%20to%20book%20a%20trip" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="gradient-warm text-primary-foreground border-0 text-base px-10 py-6 shadow-lg">Book on WhatsApp</Button>
              </a>
              <a href="tel:+919124754242">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground bg-primary-foreground/10 backdrop-blur-sm text-base px-10 py-6 hover:bg-primary-foreground/20">
                  Call Us Now
                </Button>
              </a>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};

export default Index;
