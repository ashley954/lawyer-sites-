import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Users, Heart, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const FamilyLaw = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="relative py-32 bg-gradient-to-br from-[#8B7355] via-[#A0826D] to-[#6B5D52]">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }} />
          </div>

          <div className="container relative z-10 px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
                Family Law
              </h1>
              <p className="text-xl text-white/90 mb-8">
                Compassionate guidance through divorce, custody, and family matters
              </p>
            </div>
          </div>
        </section>

        {/* Overview Section */}
        <section className="py-24">
          <div className="container px-4 mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-4xl font-display font-bold mb-6">
                  Protecting What Matters Most
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Family law matters require sensitivity, experience, and strategic advocacy. We understand the emotional complexity of family transitions and provide compassionate legal counsel while fiercely protecting your rights.
                </p>
                <p className="text-lg text-muted-foreground">
                  Whether you're facing divorce, custody disputes, or adoption proceedings, our family law attorneys guide you through every step with empathy and expertise.
                </p>
              </div>
              <div className="space-y-4">
                <Card className="p-6 bg-gradient-subtle">
                  <div className="flex items-center gap-4">
                    <Heart className="h-8 w-8 text-primary" />
                    <div>
                      <h3 className="font-semibold text-lg">Child-Focused</h3>
                      <p className="text-muted-foreground">Best interests always first</p>
                    </div>
                  </div>
                </Card>
                <Card className="p-6 bg-gradient-subtle">
                  <div className="flex items-center gap-4">
                    <Users className="h-8 w-8 text-primary" />
                    <div>
                      <h3 className="font-semibold text-lg">Mediation & Litigation</h3>
                      <p className="text-muted-foreground">Flexible resolution approaches</p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Cases We Handle */}
            <div>
              <h2 className="text-4xl font-display font-bold mb-12 text-center">
                Our Family Law Services
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  "Divorce & Separation",
                  "Child Custody & Visitation",
                  "Child Support",
                  "Spousal Support/Alimony",
                  "Property Division",
                  "Prenuptial Agreements",
                  "Adoption",
                  "Domestic Violence Protection",
                  "Paternity Matters"
                ].map((service, index) => (
                  <Card key={index} className="p-6 hover-lift border-border/50">
                    <p className="font-semibold">{service}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="contact" className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto max-w-4xl text-center">
            <Phone className="h-16 w-16 text-primary mx-auto mb-6" />
            <h2 className="text-4xl font-display font-bold mb-6">
              Schedule Your Confidential Consultation
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let's discuss your family law matter in a private, supportive environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" asChild>
                <Link to="/contact">Contact Us Today</Link>
              </Button>
              <Button size="xl" variant="outline" asChild>
                <a href="tel:423-328-7991">(423) 328-7991</a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default FamilyLaw;
