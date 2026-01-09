import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Wifi, Car, Utensils, Waves, Shield, Heart, MapPin } from "lucide-react";

import sigmaHouseImage from "@/assets/sigma-house-room.jpg";
import heroImage from "@/assets/hero-landscape.jpg";

const rooms = [
  {
    name: "Deluxe Double Room",
    price: "$35",
    description: "Spacious room with private bathroom, air conditioning, and garden view.",
    features: ["Queen bed", "Private bathroom", "A/C", "Garden view"],
  },
  {
    name: "Standard Twin Room",
    price: "$28",
    description: "Comfortable twin room perfect for friends or solo travelers.",
    features: ["Twin beds", "Shared bathroom", "Ceiling fan", "Balcony"],
  },
  {
    name: "Budget Dorm Bed",
    price: "$12",
    description: "Clean and comfortable dorm bed for budget-conscious travelers.",
    features: ["Single bed", "Shared bathroom", "Locker", "Common area"],
  },
];

const amenities = [
  { icon: Wifi, name: "Free WiFi" },
  { icon: Utensils, name: "Home-cooked Meals" },
  { icon: Car, name: "Free Parking" },
  { icon: Waves, name: "Beach Nearby" },
  { icon: Shield, name: "24/7 Security" },
  { icon: Heart, name: "Local Hospitality" },
];

const Accommodation = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[50vh] md:h-[60vh] flex items-center">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Sigma House surroundings"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-eco-earth/70" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4 animate-fade-in">
            Sigma House
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Your home away from home in Sri Lanka's beautiful Southern coast
          </p>
        </div>
      </section>

      {/* Gallery & Description */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="rounded-2xl overflow-hidden shadow-elevated">
                <img
                  src={sigmaHouseImage}
                  alt="Sigma House room"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
            
            <div className="space-y-6">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">Accommodation</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                Comfort Meets Local Charm
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Sigma House is a cozy eco-guesthouse located just minutes from the beach. 
                We offer clean, comfortable rooms with traditional Sri Lankan architecture and modern amenities. 
                Our friendly staff provides home-cooked meals using fresh local ingredients.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Whether you're here for a few days or a few weeks, Sigma House is the perfect base 
                for exploring Southern Sri Lanka's beaches, wildlife, and culture.
              </p>
              
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                <span>123 Beach Road, Mirissa, Southern Province</span>
              </div>

              <Button variant="whatsapp" size="lg" asChild>
                <a href="https://wa.me/94771234567?text=Hi! I'd like to book a room at Sigma House" target="_blank" rel="noopener noreferrer">
                  Book via WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-12 bg-secondary">
        <div className="container mx-auto px-4">
          <h3 className="font-display text-2xl font-bold text-foreground text-center mb-8">Amenities</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {amenities.map((amenity) => (
              <div key={amenity.name} className="flex flex-col items-center gap-3 p-4 bg-card rounded-xl shadow-soft">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <amenity.icon className="w-6 h-6 text-primary" />
                </div>
                <span className="text-sm font-medium text-foreground text-center">{amenity.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Room Options */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Rooms</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2">
              Choose Your Stay
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {rooms.map((room) => (
              <div key={room.name} className="bg-card rounded-2xl p-6 shadow-card hover:shadow-elevated transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-display text-xl font-semibold text-foreground">{room.name}</h3>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-primary">{room.price}</span>
                    <span className="text-sm text-muted-foreground block">/night</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{room.description}</p>
                <ul className="space-y-2 mb-6">
                  {room.features.map((feature) => (
                    <li key={feature} className="text-sm text-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full" asChild>
                  <a href="https://wa.me/94771234567" target="_blank" rel="noopener noreferrer">
                    Book Now
                  </a>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-12 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="bg-muted rounded-2xl h-64 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground">Location Map</p>
              <p className="text-sm text-muted-foreground">Mirissa, Southern Province, Sri Lanka</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Accommodation;
