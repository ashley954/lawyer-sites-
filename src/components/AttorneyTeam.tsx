import { Card } from "@/components/ui/card";
import { Scale, Award, Briefcase } from "lucide-react";
import attorney1 from "@/assets/attorney-1.jpg";

const attorneys = [
  {
    name: "Erin McArdle",
    title: "Criminal Defense Attorney / Former Prosecutor",
    specialization: "Criminal Defense, Family Law, Juvenile Law",
    image: attorney1,
    bio: "Over 25 years of courtroom experience as a Prosecutor, a Department of Children's Services Attorney, and a private attorney. She was once wrongfully charged by the Federal Government and won her case before trial, giving her first-hand experience of being accused.",
  },
];

export const AttorneyTeam = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-muted to-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-secondary rounded-full blur-3xl" />
      </div>

      <div className="container px-4 mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4 text-foreground">
            Meet Your Attorney
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experienced legal representation with a prosecutor's perspective
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {attorneys.map((attorney, index) => (
            <Card
              key={index}
              className="overflow-hidden border-2 border-border bg-card hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 animate-fade-in-up"
            >
              <div className="grid md:grid-cols-5 gap-8">
                {/* Photo */}
                <div className="md:col-span-2 relative overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20">
                  <img
                    src={attorney.image}
                    alt={`${attorney.name} - ${attorney.title}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
                </div>

                {/* Content */}
                <div className="md:col-span-3 p-8">
                  {/* Name & Title */}
                  <div className="mb-6">
                    <h3 className="text-3xl font-bold font-display text-foreground mb-2">{attorney.name}</h3>
                    <p className="text-lg text-primary font-semibold mb-3">{attorney.title}</p>
                    <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">
                      {attorney.specialization}
                    </p>
                  </div>

                  {/* Bio */}
                  <p className="text-foreground/80 leading-relaxed mb-6">
                    {attorney.bio}
                  </p>

                  {/* Highlights */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-4 rounded-xl bg-primary/10 border border-primary/20">
                      <Scale className="h-6 w-6 text-primary mx-auto mb-2" />
                      <div className="text-2xl font-bold font-display text-foreground">25+</div>
                      <div className="text-xs text-muted-foreground uppercase tracking-wide">Years</div>
                    </div>
                    <div className="text-center p-4 rounded-xl bg-primary/10 border border-primary/20">
                      <Briefcase className="h-6 w-6 text-primary mx-auto mb-2" />
                      <div className="text-2xl font-bold font-display text-foreground">1000s</div>
                      <div className="text-xs text-muted-foreground uppercase tracking-wide">Cases</div>
                    </div>
                    <div className="text-center p-4 rounded-xl bg-primary/10 border border-primary/20">
                      <Award className="h-6 w-6 text-primary mx-auto mb-2" />
                      <div className="text-2xl font-bold font-display text-foreground">Former</div>
                      <div className="text-xs text-muted-foreground uppercase tracking-wide">Prosecutor</div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
