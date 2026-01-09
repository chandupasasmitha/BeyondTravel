import Layout from "@/components/Layout";
import PackageCard from "@/components/PackageCard";

import ecoImage from "@/assets/eco-tree-planting.jpg";
import culturalImage from "@/assets/cultural-cooking.jpg";
import heroImage from "@/assets/hero-landscape.jpg";

const packages = [
  {
    title: "2-Day Eco Experience",
    duration: "2 Days / 1 Night",
    image: ecoImage,
    price: "From $85",
    includes: ["1 night at Sigma House", "2 Eco activities", "All meals", "Local guide", "Transport included"],
    location: "Mirissa Area",
  },
  {
    title: "3-Day Culture & Nature",
    duration: "3 Days / 2 Nights",
    image: culturalImage,
    price: "From $175",
    includes: ["2 nights stay", "2 Eco activities", "2 Cultural activities", "All meals", "Transport"],
    location: "Southern Province",
  },
  {
    title: "5-Day Full Impact Journey",
    duration: "5 Days / 4 Nights",
    image: heroImage,
    price: "From $299",
    includes: ["4 nights stay", "4 Eco activities", "2 Cultural activities", "All meals", "All transport"],
    location: "Multi-region",
  },
  {
    title: "Weekend Beach & Nature",
    duration: "2 Days / 1 Night",
    image: heroImage,
    price: "From $95",
    includes: ["1 night stay", "Beach cleanup", "Nature walk", "Meals", "Beach time"],
    location: "Mirissa Beach",
  },
  {
    title: "Family Discovery Package",
    duration: "4 Days / 3 Nights",
    image: culturalImage,
    price: "From $450",
    includes: ["3 nights stay", "Kid-friendly activities", "Wildlife tour", "All meals", "Private transport"],
    location: "Southern Coast",
  },
  {
    title: "Solo Traveler Special",
    duration: "3 Days / 2 Nights",
    image: ecoImage,
    price: "From $120",
    includes: ["2 nights dorm", "3 Activities", "Meals", "New friends", "Local guide"],
    location: "Mirissa",
  },
];

const TourPackages = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Tour packages" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-eco-earth/70" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4 animate-fade-in">
            Tour Packages
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            All-inclusive experiences combining stays, activities, and transport
          </p>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Curated Experiences</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              Choose Your Adventure
            </h2>
            <p className="text-muted-foreground">
              Each package is carefully designed to give you the best of Sri Lanka while 
              supporting local communities and protecting nature.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <PackageCard key={pkg.title} {...pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* Custom Package CTA */}
      <section className="py-12 bg-eco-forest text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h3 className="font-display text-2xl md:text-3xl font-bold mb-4">
            Need a Custom Package?
          </h3>
          <p className="text-lg opacity-90 mb-6 max-w-xl mx-auto">
            We can create a personalized itinerary based on your interests, budget, and travel dates.
          </p>
          <a
            href="https://wa.me/94771234567?text=Hi! I'd like to discuss a custom tour package"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary-foreground text-eco-forest px-6 py-3 rounded-xl font-semibold hover:bg-primary-foreground/90 transition-colors"
          >
            Discuss Your Ideas
          </a>
        </div>
      </section>
    </Layout>
  );
};

export default TourPackages;
