import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const FamilyMemberRepresentation = () => {
    return (
        <div className="min-h-screen bg-background">
            <Navigation />
            <main className="pt-20">
                {/* Hero Section */}
                <section className="py-16 bg-gradient-to-br from-muted to-background">
                    <div className="container px-4 mx-auto">
                        <div className="max-w-4xl mx-auto">
                            <Link to="/blog" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8">
                                <ArrowLeft className="h-4 w-4" />
                                Back to Blog
                            </Link>

                            <div className="mb-6">
                                <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-primary/10 text-primary">
                                    Criminal Defense
                                </span>
                            </div>

                            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-foreground">
                                Can a Lawyer Represent a Family Member in Criminal Court?
                            </h1>

                            <div className="flex items-center gap-4 text-muted-foreground mb-8">
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4" />
                                    <span>November 25, 2024</span>
                                </div>
                                <span>•</span>
                                <span>7 min read</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Content Section */}
                <section className="py-16">
                    <div className="container px-4 mx-auto">
                        <div className="max-w-4xl mx-auto">
                            <article className="prose prose-lg max-w-none">
                                <div className="space-y-6 text-foreground/90 leading-relaxed">
                                    <p>
                                        While an individual can have their family member represent them as their lawyer, it may not always be the best idea. To help you understand the benefits versus the downsides of a family member taking your case, Erin McArdle Law has created this guide.
                                    </p>

                                    <h2 className="text-3xl font-display font-bold mt-12 mb-6 text-foreground">
                                        Benefits of Having a Family Member Represent You
                                    </h2>

                                    <p>
                                        Having a family member represent you in criminal court may come with a few benefits. For starters, if you're considering asking a family member to take your case, it's safe to say that you have a strong level of trust in your family member. This can be crucial for building an effective case as details shouldn't be withheld and communication between attorney and client should be open.
                                    </p>

                                    <p>
                                        Furthermore, depending on your family member's service rates, they may offer to take your case pro-bono, provide a discounted service rate, or waive legal fees altogether. Depending on your situation and type of case, saving money from legal fees could be a big concern.
                                    </p>

                                    <p>
                                        Lastly, if your family member is just starting out as an attorney and they're trying to build up a client base, representing you can help them gain experience and credibility in the courtroom. This helps their career and opens them up to future opportunities.
                                    </p>

                                    <h2 className="text-3xl font-display font-bold mt-12 mb-6 text-foreground">
                                        Downsides of a Family Member Representing Your Case
                                    </h2>

                                    <p>
                                        Of course, there are some drawbacks to having a family member represent you that may outweigh the benefits.
                                    </p>

                                    <p>
                                        Because an attorney needs all of the facts to effectively represent you, this may lead to awkward moments that can be costly. If the case involves highly sensitive details and personal information, you'll have to ask yourself if you're comfortable telling your family member everything that's important. If you aren't sure that you could, it's best to look for another lawyer.
                                    </p>

                                    <p>
                                        Withholding information can cause a lot of issues later on, and potentially put a strain on your relationship if disagreements arise. Not to mention that oftentimes, once an attorney has become "attorney of record", should you both decide it's best to have someone else represent your case, your family will need a convincing reason for stepping away.
                                    </p>

                                    <p>
                                        In short, hiring a family member to represent you can create an uncomfortable situation for all parties involved and may harm your case rather than help it. Additionally, consider the possibility that your family member doesn't win your case — either because they don't have all the facts, or the case goes the other way — would you be prepared for that scenario?
                                    </p>

                                    <h2 className="text-3xl font-display font-bold mt-12 mb-6 text-foreground">
                                        Is it Ethical?
                                    </h2>

                                    <p>
                                        While having a family represent you isn't unethical by nature, you may find yourself in a position that creates some gray areas.
                                    </p>

                                    <p>
                                        For example, receiving legal advice outside of a scheduled meeting over family dinner could place you in an unintentional attorney-client relationship. And over time, it may be harder to separate the professional, business side of your partnership from your personal lives.
                                    </p>

                                    <p>
                                        This further blurs the line between your personal relationship and your business relationship. Though it may not be unethical, it can feel uncomfortable and cause problems in the future as mentioned above.
                                    </p>

                                    <h2 className="text-3xl font-display font-bold mt-12 mb-6 text-foreground">
                                        What Type of Cases Would Be Best for a Family Member to Represent You?
                                    </h2>

                                    <p>
                                        If you choose to have a family member represent you, smaller cases are a better idea than larger, more sensitive ones. Traffic violations, for example, could be small enough cases that having your family member represent you will afford all the benefits without any drawbacks.
                                    </p>

                                    <h2 className="text-3xl font-display font-bold mt-12 mb-6 text-foreground">
                                        Erin McArdle Law: Providing Experienced Legal Counsel for Your Case
                                    </h2>

                                    <p>
                                        At the end of the day, a lawyer can represent a family member, but having your family member represent you might not help you reach the intended outcome. However, partnering up with an attorney like Erin McArdle provides you with unparalleled legal experience spanning the course of 25 years.
                                    </p>

                                    <p>
                                        If you need to speak with an attorney, schedule a free consultation with us today.
                                    </p>
                                </div>
                            </article>

                            {/* CTA Section */}
                            <div className="mt-16 p-8 bg-primary/5 border-2 border-primary/20 rounded-lg">
                                <h3 className="text-2xl font-display font-bold mb-4 text-foreground">Need Experienced Legal Representation?</h3>
                                <p className="text-muted-foreground mb-6">
                                    Get the professional, experienced counsel you deserve. Schedule a free consultation today.
                                </p>
                                <Link to="/contact">
                                    <Button size="lg" variant="hero">
                                        Schedule Free Consultation
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default FamilyMemberRepresentation;
