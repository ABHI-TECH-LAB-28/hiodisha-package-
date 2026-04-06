import { Link } from "react-router-dom";
import { Phone, Globe, MapPin, Instagram, Linkedin } from "lucide-react";
import logo from "@/assets/logo.jpeg";

const Footer = () => (
  <footer className="bg-foreground text-primary-foreground">
    <div className="h-1 gradient-warm" />
    <div className="container mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
      <div>
        <img src={logo} alt="HI ODISHA" className="h-16 w-auto rounded-lg mb-4 bg-primary-foreground/90 p-1.5" />
        <p className="text-primary-foreground/60 text-sm leading-relaxed mb-4">
          Discover the soul of Odisha — temples, beaches, hills & tribal culture, curated just for you.
        </p>
        <div className="flex items-center gap-3">
          <a href="https://www.instagram.com/_hi_odisha_/?hl=en" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-gradient-to-br hover:from-purple-500 hover:to-pink-500 transition-all duration-300 group">
            <Instagram className="w-4 h-4 text-primary-foreground/70 group-hover:text-primary-foreground" />
          </a>
          <a href="https://www.linkedin.com/company/hiodisha/?viewAsMember=true" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-blue-600 transition-all duration-300 group">
            <Linkedin className="w-4 h-4 text-primary-foreground/70 group-hover:text-primary-foreground" />
          </a>
        </div>
      </div>
      <div>
        <h4 className="font-display font-bold text-sm tracking-wider uppercase mb-5">Quick Links</h4>
        <div className="flex flex-col gap-3 text-sm text-primary-foreground/60">
          <Link to="/" className="hover:text-golden transition-colors">Tour Packages</Link>
          <Link to="/destinations" className="hover:text-golden transition-colors">Destinations</Link>
          <Link to="/services" className="hover:text-golden transition-colors">Services</Link>
          <Link to="/contact" className="hover:text-golden transition-colors">Contact Us</Link>
        </div>
      </div>
      <div>
        <h4 className="font-display font-bold text-sm tracking-wider uppercase mb-5">Top Destinations</h4>
        <div className="flex flex-col gap-3 text-sm text-primary-foreground/60">
          <span>Puri · Jagannath Temple</span>
          <span>Konark · Sun Temple</span>
          <span>Chilika · Lake Safari</span>
          <span>Daringbadi · Kashmir of Odisha</span>
          <span>Simlipal · Tiger Reserve</span>
          <span>Koraput · Tribal Heartland</span>
        </div>
      </div>
      <div>
        <h4 className="font-display font-bold text-sm tracking-wider uppercase mb-5">Contact</h4>
        <div className="flex flex-col gap-3 text-sm text-primary-foreground/60">
          <a href="tel:+919124754242" className="flex items-center gap-2 hover:text-golden transition-colors">
            <Phone className="w-4 h-4 text-golden" /> +91 9124754242
          </a>
          <a href="tel:+919124584646" className="flex items-center gap-2 hover:text-golden transition-colors">
            <Phone className="w-4 h-4 text-golden" /> +91 9124584646
          </a>
          <a href="https://www.hiodisha.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-golden transition-colors">
            <Globe className="w-4 h-4 text-golden" /> www.hiodisha.com
          </a>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-golden" /> Bhubaneswar, Odisha
          </div>
        </div>
      </div>
    </div>
    <div className="border-t border-primary-foreground/10 py-5 text-center text-xs text-primary-foreground/40">
      © {new Date().getFullYear()} HI ODISHA · All Rights Reserved · powerd by ETN SOLUTIONS
    </div>
  </footer>
);

export default Footer;
