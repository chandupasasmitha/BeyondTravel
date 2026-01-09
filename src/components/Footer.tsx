import { Link } from "react-router-dom";
import { Leaf, Mail, Phone, MapPin, Facebook, Instagram, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-eco-earth text-primary-foreground">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <Leaf className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <span className="font-display text-lg font-semibold">Beyond Travel</span>
                <span className="block text-xs opacity-80">Sri Lanka</span>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              Discover Sri Lanka through responsible, eco-conscious travel experiences. 
              Stay, explore, and connect with local communities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Explore</h4>
            <ul className="space-y-2">
              <li><Link to="/accommodation" className="text-sm opacity-80 hover:opacity-100 transition-opacity">Sigma House</Link></li>
              <li><Link to="/eco-experiences" className="text-sm opacity-80 hover:opacity-100 transition-opacity">Eco Experiences</Link></li>
              <li><Link to="/community" className="text-sm opacity-80 hover:opacity-100 transition-opacity">Community Activities</Link></li>
              <li><Link to="/packages" className="text-sm opacity-80 hover:opacity-100 transition-opacity">Tour Packages</Link></li>
              <li><Link to="/transport" className="text-sm opacity-80 hover:opacity-100 transition-opacity">Transport Services</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm opacity-80">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>123 Beach Road, Mirissa, Southern Province, Sri Lanka</span>
              </li>
              <li className="flex items-center gap-3 text-sm opacity-80">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <a href="tel:+94771234567" className="hover:opacity-100">+94 77 123 4567</a>
              </li>
              <li className="flex items-center gap-3 text-sm opacity-80">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <a href="mailto:hello@beyondtravel.lk" className="hover:opacity-100">hello@beyondtravel.lk</a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center hover:bg-primary-foreground/30 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center hover:bg-primary-foreground/30 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center hover:bg-primary-foreground/30 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
            <p className="text-xs opacity-60 mt-4">
              Share your journey with #BeyondTravelSriLanka
            </p>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-10 pt-6 text-center">
          <p className="text-sm opacity-60">
            © {new Date().getFullYear()} Beyond Travel Sri Lanka. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
