import { ReactNode } from "react";

interface ExperienceCardProps {
  title: string;
  description: string;
  duration: string;
  image: string;
  icon?: ReactNode;
  badge?: string;
}

const ExperienceCard = ({ title, description, duration, image, icon, badge }: ExperienceCardProps) => {
  return (
    <div className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {badge && (
          <div className="absolute top-4 left-4 bg-eco-leaf text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
            {badge}
          </div>
        )}
        <div className="absolute bottom-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-foreground">
          {duration}
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-start gap-3">
          {icon && (
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              {icon}
            </div>
          )}
          <div>
            <h3 className="font-display text-lg font-semibold text-foreground mb-1">{title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExperienceCard;
