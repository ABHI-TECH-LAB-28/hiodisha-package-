import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";
import puriImg from "@/assets/puri-beach.jpg";
import konarkImg from "@/assets/konark.jpg";
import chilikaImg from "@/assets/chilika.jpg";
import daringbadiImg from "@/assets/daringbadi.jpg";
import simlipalImg from "@/assets/simlipal.jpg";
import koraputImg from "@/assets/koraput.jpg";

const destinations = [
  { name: "Puri", img: puriImg, tag: "Spiritual & Beach", desc: "Home to the iconic Jagannath Temple and golden beaches. Experience the divine Rath Yatra and stunning sunrises.", highlights: ["Jagannath Temple", "Golden Beach", "Rath Yatra Festival", "Seafood Paradise"] },
  { name: "Konark", img: konarkImg, tag: "Heritage", desc: "The magnificent Sun Temple, a UNESCO World Heritage Site, stands as a testament to Odisha's architectural brilliance.", highlights: ["Sun Temple (UNESCO)", "Chandrabhaga Beach", "ASI Museum", "Stone Carvings"] },
  { name: "Chilika Lake", img: chilikaImg, tag: "Nature & Wildlife", desc: "Asia's largest brackish water lagoon — home to Irrawaddy dolphins, migratory flamingos, and spectacular sunsets.", highlights: ["Dolphin Spotting", "Flamingo Island", "Kalijai Temple", "Boat Cruise"] },
  { name: "Daringbadi", img: daringbadiImg, tag: "Hill Station", desc: "Known as the 'Kashmir of Odisha,' with misty pine forests, coffee plantations, and cool mountain air.", highlights: ["Pine Forests", "Coffee Plantations", "Hill View Point", "Tribal Villages"] },
  { name: "Simlipal", img: simlipalImg, tag: "Wildlife & Forest", desc: "A tiger reserve with dense sal forests, spectacular waterfalls, and rich biodiversity.", highlights: ["Tiger Reserve", "Barehipani Falls", "Joranda Falls", "Sal Forest Trails"] },
  { name: "Koraput", img: koraputImg, tag: "Tribal & Culture", desc: "A tribal heartland with terraced valleys, indigenous art, and unique cultural traditions.", highlights: ["Tribal Art & Craft", "Terraced Valleys", "Duduma Falls", "Local Markets"] },
];

const Destinations = () => (
  <div className="pt-20">
    <section className="section-padding">
      <div className="container mx-auto">
        <ScrollReveal>
          <SectionHeading title="Explore Destinations" subtitle="Discover the diverse beauty of Odisha — from sacred temples to tribal heartlands" />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {destinations.map((d, i) => (
            <ScrollReveal key={i} delay={i * 100} direction={i % 2 === 0 ? "left" : "right"}>
              <div className="group bg-card rounded-2xl overflow-hidden shadow-md border hover-lift h-full">
                <div className="relative h-64 overflow-hidden">
                  <img src={d.img} alt={d.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" width={800} height={600} />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold gradient-warm text-primary-foreground">{d.tag}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-display font-bold mb-2">{d.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{d.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {d.highlights.map((h, j) => (
                      <span key={j} className="px-3 py-1 rounded-full bg-muted text-xs font-medium text-muted-foreground">{h}</span>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Map */}
        <div className="mt-20">
          <ScrollReveal>
            <SectionHeading title="Destination Map" subtitle="See where the magic happens" />
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <div className="rounded-2xl overflow-hidden shadow-lg border h-[400px] md:h-[500px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3846944.2542709145!2d82.5!3d20.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a226aece9af3bfd%3A0x133625a5e3fd37b1!2sOdisha!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                referrerPolicy="no-referrer-when-downgrade" title="Odisha Map"
              />
            </div>
          </ScrollReveal>
        </div>

        {/* Gallery */}
        <div className="mt-20">
          <ScrollReveal>
            <SectionHeading title="Gallery" subtitle="A glimpse of Odisha's breathtaking beauty" />
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {destinations.map((d, i) => (
              <ScrollReveal key={i} delay={i * 80} direction="scale">
                <div className="relative rounded-xl overflow-hidden aspect-square hover-lift cursor-pointer group">
                  <img src={d.img} alt={d.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" width={800} height={600} />
                  <div className="absolute inset-0 bg-foreground/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <p className="text-primary-foreground font-display font-bold text-lg">{d.name}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default Destinations;
