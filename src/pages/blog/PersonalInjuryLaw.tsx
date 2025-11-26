import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const PersonalInjuryLaw = () => {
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
                                    Personal Injury
                                </span>
                            </div>

                            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-foreground">
                                What Falls Under Personal Injury Law? The 5 Most Common Cases
                            </h1>

                            <div className="flex items-center gap-4 text-muted-foreground mb-8">
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4" />
                                    <span>November 25, 2024</span>
                                </div>
                                <span>•</span>
                                <span>8 min read</span>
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
                                        If you recently sustained an injury due to someone else's negligence, chances are you are eligible to file a personal injury suit against the responsible individual, organization, or government entity. However, understanding what falls under personal injury is complicated. Fortunately, at Erin McArdle Law, we are the premier criminal and personal injury law firm in Johnson City, TN. With over 25 years of experience, we have worked successfully in all aspects of law, and we can help you with all your legal needs.
                                    </p>

                                    <p className="text-xl font-semibold text-foreground mt-8">
                                        Here are the 5 most common personal injury cases:
                                    </p>

                                    <h2 className="text-3xl font-display font-bold mt-12 mb-6 text-foreground">
                                        Auto Accidents
                                    </h2>

                                    <p>
                                        Auto accident cases involve drivers, passengers, and pedestrians injured by cars, trucks, bicycles, and motorcycles.
                                    </p>

                                    <p>
                                        The accident must result from someone else's provable negligence, like speeding, drunk driving, or reckless driving. If you were involved in an accident due to someone's negligent driving, the culpable party can be held financially responsible for resulting injuries and damages.
                                    </p>

                                    <p>
                                        Typically, plaintiffs need to collect and present medical documentation detailing injuries sustained, insurance information, and police reports surrounding the accident.
                                    </p>

                                    <h2 className="text-3xl font-display font-bold mt-12 mb-6 text-foreground">
                                        Medical Malpractice
                                    </h2>

                                    <p>
                                        Medical malpractice cases involve instances where patients incur injuries because of a health care professional's negligence or inappropriate treatment. Examples of medical malpractice include:
                                    </p>

                                    <ul className="list-disc pl-6 space-y-2 text-foreground/90">
                                        <li>Misdiagnosis</li>
                                        <li>Delayed diagnosis</li>
                                        <li>Improper treatment</li>
                                        <li>Surgical errors</li>
                                        <li>Medication mistakes</li>
                                        <li>Anesthesia errors</li>
                                        <li>Pharmacy errors</li>
                                        <li>Birth injury</li>
                                        <li>Failure to diagnose serious conditions</li>
                                    </ul>

                                    <p>
                                        Ultimately, these claims arise when treatment falls below the appropriate standard of care, and victims receive compensation for physical, emotional, and financial damages.
                                    </p>

                                    <p>
                                        Still, bad results don't always constitute malpractice, so contacting an attorney is critical so they can evaluate your situation and determine if you have a case.
                                    </p>

                                    <h2 className="text-3xl font-display font-bold mt-12 mb-6 text-foreground">
                                        Product Liability
                                    </h2>

                                    <p>
                                        Product liability cases arise when a person incurs injury due to using a product rendered dangerous due to manufacturing defects, design flaws, or improper warnings and manuals.
                                    </p>

                                    <p>
                                        Victims in these cases are entitled to compensation for injuries and other damages. Still, not all injuries are eligible for product liability claims. Injuries sustained because of 'unavoidably dangerous' products do not constitute product liability claims.
                                    </p>

                                    <p>
                                        To understand if your injury falls under personal injury law, contact a personal injury attorney. Only they have the legal experience and expertise to make that determination.
                                    </p>

                                    <h2 className="text-3xl font-display font-bold mt-12 mb-6 text-foreground">
                                        Slip and Falls
                                    </h2>

                                    <p>
                                        People injured due to slip and fall accidents on public or private property can also be entitled to compensation for their injuries and other damages.
                                    </p>

                                    <p>
                                        Typically, these cases hinge on the safety of the environment. If an environment is unreasonably or unexpectedly dangerous, victims usually have a case for compensation due to this negligence. Still, not all injuries lead to liability.
                                    </p>

                                    <p>
                                        Contacting a personal injury lawyer to evaluate the situation and laws in the place where the injury occurred is the only way to know the extent of a property owner's legal liability.
                                    </p>

                                    <h2 className="text-3xl font-display font-bold mt-12 mb-6 text-foreground">
                                        Wrongful Death
                                    </h2>

                                    <p>
                                        Wrongful death claims arise when someone's death is caused by another person's negligence, like an accident or unmarked construction site.
                                    </p>

                                    <p>
                                        In these situations, their family deserves compensation. The fatalities in these cases provide unique opportunities for compensation otherwise unavailable. Compensation can include damages and resulting medical and funeral expenses burdening their family.
                                    </p>

                                    <p>
                                        Still, these cases are just scratching the surface of personal injury case types. If you are wondering if your case falls under personal injury law, at Erin McArdle Law, we can evaluate your case and get you the compensation you deserve.
                                    </p>

                                    <h2 className="text-3xl font-display font-bold mt-12 mb-6 text-foreground">
                                        Schedule a consultation to get the compensation you deserve!
                                    </h2>

                                    <p>
                                        Understanding what falls under personal injury law is complicated. Fortunately, at Erin McArdle Law, we can determine if your case constitutes a personal injury claim and get you your deserved compensation. With over 25 years of experience, we understand the magnitude of these cases and how they impact your life. Our passion is helping you move on from these traumatic incidents. Schedule a consultation now to get started!
                                    </p>
                                </div>
                            </article>

                            {/* CTA Section */}
                            <div className="mt-16 p-8 bg-primary/5 border-2 border-primary/20 rounded-lg">
                                <h3 className="text-2xl font-display font-bold mb-4 text-foreground">Need Help with a Personal Injury Case?</h3>
                                <p className="text-muted-foreground mb-6">
                                    Get the compensation you deserve. Schedule a free consultation to discuss your personal injury case.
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

export default PersonalInjuryLaw;
