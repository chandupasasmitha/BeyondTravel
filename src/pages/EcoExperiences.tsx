import Layout from "@/components/Layout";
import ExperienceCard from "@/components/ExperienceCard";
import { TreePine, Leaf, Waves, Sprout } from "lucide-react";

import ecoTreePlanting from "@/assets/eco-tree-planting.jpg";
import beachCleanup from "@/assets/beach-cleanup.jpg";
import heroImage from "@/assets/hero-landscape.jpg";

const experiences = [
  {
    title: "Tree Planting Experience",
    description: "Plant native trees in our reforestation project and contribute to Sri Lanka's green future.",
    duration: "2-3 hours",
    image: ecoTreePlanting,
    icon: <TreePine className="w-5 h-5 text-primary" />,
    badge: "Most Popular",
  },
  {
    title: "Nature Walk & Wildlife",
    description: "Explore lush forests with a local guide and discover endemic birds, butterflies, and plants.",
    duration: "3-4 hours",
    image: heroImage,
    icon: <Leaf className="w-5 h-5 text-primary" />,
  },
  {
    title: "Beach Cleanup Activity",
    description: "Join our community beach cleanup and help protect Sri Lanka's beautiful coastline.",
    duration: "2 hours",
    image: beachCleanup,
    icon: <Waves className="w-5 h-5 text-primary" />,
    badge: "Eco Impact",
  },
  {
    title: "Organic Farm Visit",
    description: "Visit a local organic farm, learn sustainable farming practices, and taste fresh produce.",
    duration: "2-3 hours",
    image: ecoTreePlanting,
    icon: <Sprout className="w-5 h-5 text-primary" />,
  },
];

const EcoExperiences = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center">
        <div className="absolute inset-0">
          <img src={ecoTreePlanting} alt="Eco experiences" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-eco-forest/70" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <span className="inline-block px-4 py-2 rounded-full bg-eco-leaf/20 text-primary-foreground text-sm font-medium mb-4">
            🌿 Sustainable Tourism
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4 animate-fade-in">
            Eco & Nature Experiences
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Connect with nature and contribute to conservation through meaningful activities
          </p>
        </div>
      </section>

      {/* Experiences Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Choose Your Experience
            </h2>
            <p className="text-muted-foreground">
              Each activity is designed to be enjoyable, educational, and environmentally positive.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experiences.map((exp) => (
              <ExperienceCard key={exp.title} {...exp} />
            ))}
          </div>
        </div>
      </section>

      {/* Info Note */}
      <section className="py-12 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="bg-card rounded-2xl p-6 md:p-8 shadow-card text-center max-w-3xl mx-auto">
            <div className="w-12 h-12 rounded-full bg-eco-leaf/20 flex items-center justify-center mx-auto mb-4">
              <Leaf className="w-6 h-6 text-eco-forest" />
            </div>
            <h3 className="font-display text-xl font-semibold text-foreground mb-2">
              All Activities Are Short-Term Eco & Cultural Experiences
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Our experiences are designed for travelers who want to make a positive impact during their visit. 
              Activities typically last 2-4 hours and are guided by local experts who share their knowledge 
              about Sri Lanka's environment and conservation efforts.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default EcoExperiences;
