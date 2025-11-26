import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Users, Shield, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const JuvenileLaw = () => {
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
                                Juvenile Law
                            </h1>
                            <p className="text-xl text-white/90 mb-8">
                                Protecting the future of your children with experienced legal guidance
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
                                    Protecting Your Child's Future
                                </h2>
                                <p className="text-lg text-muted-foreground mb-6">
                                    When a young person faces legal trouble, the consequences can affect their entire future. Our juvenile law practice focuses on protecting children's rights while working toward outcomes that prioritize rehabilitation over punishment.
                                </p>
                                <p className="text-lg text-muted-foreground">
                                    With over 25 years of experience, including work as a Department of Children's Services Attorney, we understand the juvenile justice system and how to navigate it effectively.
                                </p>
                            </div>
                            <div className="space-y-4">
                                <Card className="p-6 bg-gradient-subtle">
                                    <div className="flex items-center gap-4">
                                        <Shield className="h-8 w-8 text-primary" />
                                        <div>
                                            <h3 className="font-semibold text-lg">Compassionate Representation</h3>
                                            <p className="text-muted-foreground">Understanding approach for young clients</p>
                                        </div>
                                    </div>
                                </Card>
                                <Card className="p-6 bg-gradient-subtle">
                                    <div className="flex items-center gap-4">
                                        <Users className="h-8 w-8 text-primary" />
                                        <div>
                                            <h3 className="font-semibold text-lg">Family-Focused</h3>
                                            <p className="text-muted-foreground">Working with families every step</p>
                                        </div>
                                    </div>
                                </Card>
                            </div>
                        </div>

                        {/* Cases We Handle */}
                        <div>
                            <h2 className="text-4xl font-display font-bold mb-12 text-center">
                                Juvenile Matters We Handle
                            </h2>
                            <div className="grid md:grid-cols-3 gap-8">
                                {[
                                    "Delinquency Cases",
                                    "Status Offenses",
                                    "School Disciplinary Issues",
                                    "Juvenile Court Representation",
                                    "Expungement & Record Sealing",
                                    "Dependency & Neglect",
                                    "Truancy Cases",
                                    "Juvenile Drug Offenses",
                                    "Juvenile Theft Charges"
                                ].map((matter, index) => (
                                    <Card key={index} className="p-6 hover-lift border-border/50">
                                        <p className="font-semibold">{matter}</p>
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
                            Protect Your Child's Future
                        </h2>
                        <p className="text-xl text-muted-foreground mb-8">
                            Early intervention is critical. Contact us today for experienced juvenile law representation.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button size="xl" asChild>
                                <Link to="/contact#contact">Schedule Consultation</Link>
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

export default JuvenileLaw;
