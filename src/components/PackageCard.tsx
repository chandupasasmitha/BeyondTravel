import { Button } from "@/components/ui/button";
import { Clock, MapPin } from "lucide-react";

interface PackageCardProps {
  title: string;
  duration: string;
  image: string;
  price: string;
  includes: string[];
  location?: string;
}

const PackageCard = ({ title, duration, image, price, includes, location }: PackageCardProps) => {
  return (
    <div className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
          {price}
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-display text-xl font-semibold text-foreground mb-3">{title}</h3>
        
        <div className="flex flex-wrap gap-3 mb-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {duration}
          </span>
          {location && (
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              {location}
            </span>
          )}
        </div>

        <div className="space-y-2 mb-6">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Includes:</p>
          <ul className="grid grid-cols-2 gap-1">
            {includes.map((item, index) => (
              <li key={index} className="text-sm text-foreground flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <Button variant="outline" className="w-full" asChild>
          <a href="https://wa.me/94771234567" target="_blank" rel="noopener noreferrer">
            Enquire Now
          </a>
        </Button>
      </div>
    </div>
  );
};

export default PackageCard;
