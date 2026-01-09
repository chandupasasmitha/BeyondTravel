import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Bus, Car, Bike, Shield, Clock, CheckCircle } from "lucide-react";

import transportImage from "@/assets/transport-van.jpg";
import bikeImage from "@/assets/bike-rental.jpg";

const shuttleServices = [
  { route: "Airport ↔ Colombo", price: "$35" },
  { route: "Colombo ↔ Mirissa", price: "$55" },
  { route: "Mirissa ↔ Ella", price: "$45" },
  { route: "Airport ↔ Mirissa", price: "$75" },
];

const carRentals = [
  { type: "Economy Car", price: "$40/day", driver: "With Driver", available: true },
  { type: "SUV / Jeep", price: "$65/day", driver: "With Driver", available: true },
  { type: "Self-Drive Car", price: "$35/day", driver: "Self-Drive", available: true },
  { type: "Van (7-seater)", price: "$75/day", driver: "With Driver", available: true },
];

const bikeRentals = [
  { type: "Scooter (110cc)", price: "$10/day", available: true },
  { type: "Motorbike (150cc)", price: "$15/day", available: true },
  { type: "Bicycle", price: "$5/day", available: true },
  { type: "E-Bike", price: "$12/day", available: false },
];

const Transport = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center">
        <div className="absolute inset-0">
          <img src={transportImage} alt="Transport services" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-eco-sky/70" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4 animate-fade-in">
            Transport Services
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Budget-friendly and reliable transport options for exploring Sri Lanka
          </p>
        </div>
      </section>

      {/* Shuttle Services */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Bus className="w-6 h-6 text-primary" />
                </div>
                <span className="text-primary font-medium text-sm uppercase tracking-wider">Shuttle Services</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Van & Shuttle Transfers
              </h2>
              <p className="text-muted-foreground mb-6">
                Comfortable, air-conditioned vans for airport transfers and intercity travel. 
                All drivers are licensed and experienced with tourist routes.
              </p>
              
              <div className="space-y-3 mb-6">
                {shuttleServices.map((service) => (
                  <div key={service.route} className="flex items-center justify-between p-4 bg-secondary rounded-xl">
                    <span className="font-medium text-foreground">{service.route}</span>
                    <span className="text-primary font-semibold">{service.price}</span>
                  </div>
                ))}
              </div>

              <Button variant="whatsapp" asChild>
                <a href="https://wa.me/94771234567?text=Hi! I'd like to book a shuttle transfer" target="_blank" rel="noopener noreferrer">
                  Book Shuttle
                </a>
              </Button>
            </div>
            
            <div className="rounded-2xl overflow-hidden shadow-elevated">
              <img src={transportImage} alt="Shuttle van" className="w-full aspect-[4/3] object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Car Rentals */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Car className="w-6 h-6 text-primary" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Car Rentals
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Choose between self-drive or with an experienced local driver who knows all the best routes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {carRentals.map((car) => (
              <div key={car.type} className="bg-card rounded-2xl p-6 shadow-card">
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">{car.type}</h3>
                <p className="text-2xl font-bold text-primary mb-1">{car.price}</p>
                <span className="inline-block px-2 py-1 text-xs rounded-full bg-secondary text-muted-foreground mb-4">
                  {car.driver}
                </span>
                <div className="flex items-center gap-2 text-sm">
                  {car.available ? (
                    <>
                      <CheckCircle className="w-4 h-4 text-eco-leaf" />
                      <span className="text-eco-forest">Available</span>
                    </>
                  ) : (
                    <>
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">On Request</span>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bike & Scooter Rentals */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 rounded-2xl overflow-hidden shadow-elevated">
              <img src={bikeImage} alt="Bike rentals" className="w-full aspect-[4/3] object-cover" />
            </div>
            
            <div className="order-1 lg:order-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Bike className="w-6 h-6 text-primary" />
                </div>
                <span className="text-primary font-medium text-sm uppercase tracking-wider">Two-Wheelers</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Bike & Scooter Rentals
              </h2>
              <p className="text-muted-foreground mb-6">
                Explore at your own pace with our well-maintained scooters and bikes. 
                Perfect for beach hopping and coastal adventures.
              </p>
              
              <div className="space-y-3 mb-6">
                {bikeRentals.map((bike) => (
                  <div key={bike.type} className="flex items-center justify-between p-4 bg-secondary rounded-xl">
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-foreground">{bike.type}</span>
                      {!bike.available && (
                        <span className="text-xs px-2 py-0.5 bg-muted rounded-full text-muted-foreground">Coming Soon</span>
                      )}
                    </div>
                    <span className="text-primary font-semibold">{bike.price}</span>
                  </div>
                ))}
              </div>

              <Button variant="whatsapp" asChild>
                <a href="https://wa.me/94771234567?text=Hi! I'd like to rent a bike/scooter" target="_blank" rel="noopener noreferrer">
                  Rent Now
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Note */}
      <section className="py-12 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="bg-card rounded-2xl p-6 md:p-8 shadow-card text-center max-w-3xl mx-auto">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-display text-xl font-semibold text-foreground mb-2">
              Licensed & Reliable Partners
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              All transport is provided through licensed local partners. Vehicles are regularly maintained, 
              fully insured, and drivers are experienced with tourist routes. Your safety and comfort are our priority.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Transport;
