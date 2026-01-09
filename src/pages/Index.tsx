import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import ServiceCard from "@/components/ServiceCard";
import PackageCard from "@/components/PackageCard";
import { Home, TreePine, Users, Bus, Bike, ArrowRight } from "lucide-react";

import heroImage from "@/assets/hero-landscape.jpg";
import sigmaHouseImage from "@/assets/sigma-house-room.jpg";
import ecoImage from "@/assets/eco-tree-planting.jpg";
import culturalImage from "@/assets/cultural-cooking.jpg";
import transportImage from "@/assets/transport-van.jpg";

const services = [
  {
    icon: Home,
    title: "Stay at Sigma House",
    description: "Comfortable eco-friendly accommodation with local hospitality and homemade meals.",
    link: "/accommodation",
    image: sigmaHouseImage,
  },
  {
    icon: TreePine,
    title: "Eco Experiences",
    description: "Tree planting, nature walks, beach cleanups, and organic farm visits.",
    link: "/eco-experiences",
    image: ecoImage,
  },
  {
    icon: Users,
    title: "Community Experiences",
    description: "Cultural exchange, cooking classes, crafts, and village interactions.",
    link: "/community",
    image: culturalImage,
  },
  {
    icon: Bus,
    title: "Transport Services",
    description: "Budget-friendly van shuttles, car rentals with or without drivers.",
    link: "/transport",
    image: transportImage,
  },
];

const featuredPackages = [
  {
    title: "2-Day Eco Experience",
    duration: "2 Days / 1 Night",
    image: ecoImage,
    price: "From $85",
    includes: ["Sigma House stay", "2 Eco activities", "All meals", "Local guide"],
    location: "Southern Province",
  },
  {
    title: "5-Day Full Impact Journey",
    duration: "5 Days / 4 Nights",
    image: culturalImage,
    price: "From $299",
    includes: ["4 nights stay", "6 Experiences", "All transport", "All meals"],
    location: "Multi-region",
  },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Sri Lankan landscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-eco-earth/90 via-eco-earth/70 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl animate-fade-in-up">
            <span className="inline-block px-4 py-2 rounded-full bg-primary-foreground/20 text-primary-foreground text-sm font-medium mb-6">
              🌿 Responsible Tourism in Sri Lanka
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
              Explore Sri Lanka<br />
              <span className="text-eco-sky-light">Beyond Travel</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 leading-relaxed">
              Eco stays • Community experiences • Budget transport
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="hero" asChild>
                <Link to="/packages">
                  View Packages
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="hero-outline" asChild>
                <Link to="/accommodation">Our Accommodation</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Services</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              Everything You Need
            </h2>
            <p className="text-muted-foreground">
              From comfortable stays to authentic experiences and reliable transport – 
              we've got your Sri Lankan adventure covered.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Bike & Car Rentals Quick Link */}
      <section className="py-12 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-card rounded-2xl p-6 md:p-8 shadow-card">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                <Bike className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-foreground">Bike & Car Rentals</h3>
                <p className="text-sm text-muted-foreground">Scooters, motorbikes, and cars for independent exploration</p>
              </div>
            </div>
            <Button asChild>
              <Link to="/transport">
                View Options
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-primary font-medium text-sm uppercase tracking-wider">Popular Choices</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2">
                Featured Packages
              </h2>
            </div>
            <Button variant="outline" asChild>
              <Link to="/packages">
                View All Packages
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredPackages.map((pkg) => (
              <PackageCard key={pkg.title} {...pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-eco-forest text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Ready to Explore?
          </h2>
          <p className="text-lg opacity-90 mb-8 max-w-xl mx-auto">
            Get in touch via WhatsApp for quick responses and personalized travel planning.
          </p>
          <Button variant="whatsapp" size="xl" asChild>
            <a href="https://wa.me/94771234567" target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
