import { Phone, Globe, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";

const Contact = () => (
  <div className="pt-20">
    <section className="section-padding">
      <div className="container mx-auto max-w-5xl">
        <ScrollReveal>
          <SectionHeading title="Contact Us" subtitle="We'd love to help you plan your Odisha trip" />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <ScrollReveal direction="left">
            <div className="space-y-6">
              <div className="bg-card rounded-xl border p-6">
                <h3 className="font-display font-bold text-lg mb-4">Get In Touch</h3>
                <div className="space-y-4">
                  {[
                    { icon: Phone, label: "+91 9124584646", sub: "Primary", href: "tel:+919124584646" },
                    { icon: Phone, label: "+91 9124754242", sub: "Secondary", href: "tel:+919124754242" },
                    { icon: Globe, label: "www.hiodisha.com", sub: "Website", href: "https://www.hiodisha.com" },
                  ].map((c, i) => (
                    <a key={i} href={c.href} className="flex items-center gap-3 text-sm hover:text-primary transition-colors" target={c.icon === Globe ? "_blank" : undefined} rel={c.icon === Globe ? "noopener noreferrer" : undefined}>
                      <div className="w-10 h-10 rounded-lg gradient-warm flex items-center justify-center shrink-0">
                        <c.icon className="w-5 h-5 text-primary-foreground" />
                      </div>
                      <div><p className="font-medium">{c.label}</p><p className="text-xs text-muted-foreground">{c.sub}</p></div>
                    </a>
                  ))}
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-10 h-10 rounded-lg gradient-warm flex items-center justify-center shrink-0"><MapPin className="w-5 h-5 text-primary-foreground" /></div>
                    <div><p className="font-medium">Bhubaneswar, Odisha</p><p className="text-xs text-muted-foreground">India</p></div>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-10 h-10 rounded-lg gradient-warm flex items-center justify-center shrink-0"><Clock className="w-5 h-5 text-primary-foreground" /></div>
                    <div><p className="font-medium">Mon - Sun: 8 AM - 10 PM</p><p className="text-xs text-muted-foreground">Available all days</p></div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div className="flex flex-col gap-6">
              <div className="bg-card rounded-xl border p-6 flex-1">
                <h3 className="font-display font-bold text-lg mb-2">Quick Booking</h3>
                <p className="text-muted-foreground text-sm mb-6">Send us your travel dates, group size, and preferences — we'll respond within minutes!</p>
                <a href="https://wa.me/919124584646?text=Hi%20I%20want%20to%20book%20a%20trip%20to%20Odisha" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="w-full gradient-warm text-primary-foreground border-0">Chat on WhatsApp</Button>
                </a>
              </div>
              <div className="bg-card rounded-xl border p-6 flex-1">
                <h3 className="font-display font-bold text-lg mb-2">Custom Trip Planning</h3>
                <p className="text-muted-foreground text-sm mb-6">Tell us your interests — temples, beaches, wildlife, tribal culture — and we'll craft a personalized plan.</p>
                <a href="https://wa.me/919124584646?text=Hi%20I%20need%20a%20custom%20travel%20plan%20for%20Odisha" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground">Request Custom Plan</Button>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Map */}
        <ScrollReveal className="mt-12">
          <div className="rounded-2xl overflow-hidden shadow-lg border h-[350px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d239487.1675!2d85.7!3d20.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1909d2d5170aa5%3A0xfc580e2b68b33fa8!2sBhubaneswar%2C%20Odisha!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade" title="Office Location"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  </div>
);

export default Contact;
