import { Card } from "@/components/ui/card";
import { Scale, Users, Car, Briefcase, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const practiceAreas = [
  {
    icon: Briefcase,
    title: "Criminal Defense",
    description: "Aggressive defense protecting your rights and freedom. Handling all criminal matters.",
    link: "/criminal-defense",
  },
  {
    icon: Users,
    title: "Juvenile Law",
    description: "Protecting the future of your children with experienced legal guidance.",
    link: "/juvenile-law",
  },
  {
    icon: Scale,
    title: "Family Law",
    description: "Compassionate guidance through divorce, custody, and family matters.",
    link: "/family-law",
  },
  {
    icon: Car,
    title: "Personal Injury",
    description: "Maximum compensation for accidents and injuries. We keep you informed every step.",
    link: "/personal-injury",
  },
];

export const PracticeAreas = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl" />
      </div>

      <div className="container px-4 mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4 text-foreground">
            Areas of Practice
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive legal services tailored to your unique needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {practiceAreas.map((area, index) => (
            <Link
              key={index}
              to={area.link}
              className="group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Card
                className="p-8 cursor-pointer border-2 border-border bg-card hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10 h-full relative overflow-hidden"
              >
                {/* Gold Accent on Hover */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                {/* Icon */}
                <div className="mb-6 inline-flex p-4 rounded-2xl bg-primary/10 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                  <area.icon className="h-8 w-8 text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold font-display mb-3 text-foreground group-hover:text-primary transition-colors">
                  {area.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {area.description}
                </p>

                {/* Arrow Link */}
                <div className="flex items-center text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform duration-300" />
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
