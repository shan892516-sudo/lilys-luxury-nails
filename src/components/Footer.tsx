import { Phone, MapPin, Clock } from "lucide-react";

const Footer = () => (
  <footer id="contact" className="bg-foreground text-primary-foreground">
    <div className="container-narrow section-padding">
      <div className="grid md:grid-cols-3 gap-10 mb-12">
        <div>
          <h3 className="font-heading text-xl mb-4">Lily's Nail & Spa</h3>
          <p className="text-primary-foreground/70 text-sm leading-relaxed">
            Your premier destination for luxury nail care in West New York, NJ.
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-medium">Location</p>
              <p className="text-primary-foreground/70 text-sm">
                543 60th St, West New York, NJ 07093
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-medium">Phone</p>
              <a href="tel:5513424943" className="text-primary-foreground/70 text-sm hover:text-primary transition-colors">
                (551) 342-4943
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-medium">Hours</p>
              <p className="text-primary-foreground/70 text-sm">Mon–Sat: 10 AM – 7 PM</p>
              <p className="text-primary-foreground/70 text-sm">Sun: 11 AM – 5 PM</p>
            </div>
          </div>
        </div>

        <div>
          <p className="text-sm font-medium mb-3">Find Us</p>
          <div className="rounded-lg overflow-hidden border border-primary-foreground/10">
            <iframe
              title="Lily's Nail & Spa location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3021.5!2d-74.01!3d40.78!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ2JzQ4LjAiTiA3NMKwMDAnMzYuMCJX!5e0!3m2!1sen!2sus!4v1600000000000"
              width="100%"
              height="200"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 pt-6 text-center">
        <p className="text-primary-foreground/50 text-xs">
          © {new Date().getFullYear()} Lily's Nail & Spa. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
