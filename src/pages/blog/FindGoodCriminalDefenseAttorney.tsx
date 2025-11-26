import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const FindGoodCriminalDefenseAttorney = () => {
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
                                How to Find a Good Criminal Defense Attorney
                            </h1>

                            <div className="flex items-center gap-4 text-muted-foreground mb-8">
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4" />
                                    <span>November 25, 2024</span>
                                </div>
                                <span>•</span>
                                <span>6 min read</span>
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
                                        Finding an excellent criminal defense attorney to represent you should be your number one priority if you face a criminal charge. That's because the right attorney can make all the difference in putting up the best defense possible. While searching for a criminal defense attorney may seem daunting, it's arguably one of the most critical steps of your entire case.
                                    </p>

                                    <p className="text-xl font-semibold text-foreground mt-8">
                                        Here are several tips on how to find a good criminal defense attorney.
                                    </p>

                                    <h2 className="text-3xl font-display font-bold mt-12 mb-6 text-foreground">
                                        1. Choose a criminal defense attorney that's responsive
                                    </h2>

                                    <p>
                                        Time is of the essence when you're facing a criminal charge. When you reach out to a lawyer, they should respond right away. Their legal team should be able to arrange a meeting with you within a few days. If they're quick to respond to your inquiry, they will probably be equally on the ball when defending you in court.
                                    </p>

                                    <h2 className="text-3xl font-display font-bold mt-12 mb-6 text-foreground">
                                        2. Select an attorney that specializes in criminal law
                                    </h2>

                                    <p>
                                        While the attorney you choose doesn't need to practice criminal law exclusively, they should at least specialize in it. If you don't see anything about criminal law on the attorney's website, it's likely that they're not the right lawyer for your needs. That's because regular involvement in criminal law requires that your attorney stay up to date on the nuances of this type of law and the best possible defenses.
                                    </p>

                                    <h2 className="text-3xl font-display font-bold mt-12 mb-6 text-foreground">
                                        3. Find someone with local court experience
                                    </h2>

                                    <p>
                                        While you should find a lawyer qualified in criminal law, it's just as vital that you find someone with experience in the local courts. This aspect of deciding on the right attorney tends to go overlooked, but local relationships and connections can go a long way when fighting a criminal charge. Choosing a lawyer with local court experience will also give insight into the judge you might face during your court case.
                                    </p>

                                    <h2 className="text-3xl font-display font-bold mt-12 mb-6 text-foreground">
                                        4. Make sure to check each lawyer's credentials
                                    </h2>

                                    <p>
                                        Before you decide on an attorney, you will want to look into their background and record when winning court cases. You can check reputable sources like the state bar to see if a lawyer has any formal discipline on their record. But you shouldn't stop there. You can ask any lawyer you are interested in for references. These people have first-hand knowledge of how an attorney operates and can help offer you insight into how they will handle your case.
                                    </p>

                                    <h2 className="text-3xl font-display font-bold mt-12 mb-6 text-foreground">
                                        5. Look for a transparent attorney
                                    </h2>

                                    <p>
                                        The best attorneys are straightforward — especially when it comes to payment. They should explain in simple terms how they bill and give you an idea of what you can expect regarding their fees for services and the total cost for your defense up front. You should also ask what their services include and make sure that your attorney can mount a strong defense for your case.
                                    </p>

                                    <h2 className="text-3xl font-display font-bold mt-12 mb-6 text-foreground">
                                        Contact Erin McArdle Law if you need a good criminal defense attorney
                                    </h2>

                                    <p>
                                        I bring over 25 years of courtroom experience to my clients facing criminal charges in Tennessee. But, I also know what it's like to be charged with a crime you did not commit. After 14 years of practicing law, the U.S. Government brought charges against me, which I beat before ever going to trial. I can do the same for you.
                                    </p>

                                    <p>
                                        You get decades of expertise when you hire me as a criminal defense attorney. You also get compassionate, transparent guidance through the legal system. It can feel like the whole world is against you when your child or loved one is charged with a crime. I'll stand by your side with a tenacious defense.
                                    </p>

                                    <p>
                                        Book an appointment for a consultation with Erin McArdle Law to work with Johnson City's trusted criminal defense attorney.
                                    </p>
                                </div>
                            </article>

                            {/* CTA Section */}
                            <div className="mt-16 p-8 bg-primary/5 border-2 border-primary/20 rounded-lg">
                                <h3 className="text-2xl font-display font-bold mb-4 text-foreground">Facing Criminal Charges?</h3>
                                <p className="text-muted-foreground mb-6">
                                    Get experienced, compassionate legal representation from a former prosecutor. Schedule your free consultation today.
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

export default FindGoodCriminalDefenseAttorney;
