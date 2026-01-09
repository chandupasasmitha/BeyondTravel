import Layout from "@/components/Layout";
import ExperienceCard from "@/components/ExperienceCard";
import { Users, Heart, Music, Palette } from "lucide-react";

import culturalCooking from "@/assets/cultural-cooking.jpg";
import heroImage from "@/assets/hero-landscape.jpg";

const experiences = [
  {
    title: "Village Cultural Exchange",
    description: "Spend time with local families, learn about daily life, traditions, and share your own stories.",
    duration: "3-4 hours",
    image: heroImage,
    icon: <Users className="w-5 h-5 text-primary" />,
    badge: "Most Popular",
  },
  {
    title: "Traditional Cooking Class",
    description: "Learn to cook authentic Sri Lankan dishes with local families using traditional methods.",
    duration: "3 hours",
    image: culturalCooking,
    icon: <Heart className="w-5 h-5 text-primary" />,
  },
  {
    title: "Art, Music & Games with Children",
    description: "Engage in creative activities with local children through art, music, and traditional games.",
    duration: "2-3 hours",
    image: heroImage,
    icon: <Music className="w-5 h-5 text-primary" />,
  },
  {
    title: "Traditional Craft Workshop",
    description: "Learn traditional crafts like batik painting, mask carving, or basket weaving from local artisans.",
    duration: "2-3 hours",
    image: culturalCooking,
    icon: <Palette className="w-5 h-5 text-primary" />,
  },
];

const CommunityExperiences = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center">
        <div className="absolute inset-0">
          <img src={culturalCooking} alt="Community experiences" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-eco-sunset/70" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <span className="inline-block px-4 py-2 rounded-full bg-primary-foreground/20 text-primary-foreground text-sm font-medium mb-4">
            🤝 Responsible Tourism
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4 animate-fade-in">
            Community & Cultural Experiences
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Authentic interactions that create lasting connections and mutual understanding
          </p>
        </div>
      </section>

      {/* Experiences Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Connect with Communities
            </h2>
            <p className="text-muted-foreground">
              Experience Sri Lankan culture through genuine interactions with local communities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experiences.map((exp) => (
              <ExperienceCard key={exp.title} {...exp} />
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-12 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="bg-card rounded-2xl p-6 md:p-8 shadow-card text-center max-w-3xl mx-auto">
            <div className="w-12 h-12 rounded-full bg-eco-sunset/20 flex items-center justify-center mx-auto mb-4">
              <Heart className="w-6 h-6 text-eco-sunset" />
            </div>
            <h3 className="font-display text-xl font-semibold text-foreground mb-2">
              Cultural Exchange & Responsible Participation
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Participation is voluntary, unpaid, and part of responsible tourism. These experiences are designed 
              for cultural learning, interaction, and sharing — not work. All activities comply with local regulations 
              and are suitable for tourists on standard visas.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CommunityExperiences;
