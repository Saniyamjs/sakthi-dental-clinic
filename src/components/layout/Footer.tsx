import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
  Youtube,
} from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Treatments", href: "/treatments" },
  { name: "FAQs", href: "/faqs" },
  { name: "Contact", href: "/contact" },
  { name: "Privacy Policy", href: "/privacy" },
];

const treatments = [
  "Teeth Cleaning",
  "Root Canal",
  "Dental Implants",
  "Orthodontics",
  "Teeth Whitening",
  "Pediatric Dentistry",
];

export function Footer() {
  return (
    <footer className="bg-foreground text-background/90">
      <div className="section-container section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Clinic Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <span className="font-display font-bold text-xl text-primary-foreground">
                  S
                </span>
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-background">
                  Sakthi Dental
                </h3>
                <p className="text-xs text-background/60">Clinic</p>
              </div>
            </div>

            <p className="text-background/70 text-sm leading-relaxed">
              Experience compassionate, expert-led dental services tailored to your
              needs—all in a modern and welcoming environment.
            </p>

            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-primary flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-primary flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-primary flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold text-background mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-background/70 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h4 className="font-display text-lg font-semibold text-background mb-6">
              Our Treatments
            </h4>
            <ul className="space-y-3">
              {treatments.map((treatment) => (
                <li key={treatment}>
                  <Link
                    to="/treatments"
                    className="text-sm text-background/70 hover:text-primary transition-colors"
                  >
                    {treatment}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-lg font-semibold text-background mb-6">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm text-background/70">
                  B2/8, SBM Layout, Anthivadi,<br />
                  Hosur, Tamil Nadu 635109, India
                </span>
              </li>

              <li className="flex gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm text-background/70">
                  <a
                    href="tel:+919862890897"
                    className="hover:text-primary transition-colors"
                  >
                    +91 9862890897
                  </a>
                  <br />
                  <a
                    href="tel:+919363298118"
                    className="hover:text-primary transition-colors"
                  >
                    +91 9363298118
                  </a>
                </span>
              </li>

              <li className="flex gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a
                  href="mailto:info@sakthidentalclinic.in"
                  className="text-sm text-background/70 hover:text-primary transition-colors"
                >
                  info@sakthidentalclinic.in
                </a>
              </li>

              <li className="flex gap-3">
                <Clock className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm text-background/70">
                  Sunday – Saturday: <strong>9:00 AM – 9:00 PM</strong>
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-background/10 text-center">
          <p className="text-sm text-background/60">
            © {new Date().getFullYear()} Sakthi Dental Clinic. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
