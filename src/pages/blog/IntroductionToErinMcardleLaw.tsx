import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const IntroductionToErinMcardleLaw = () => {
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
                                    About
                                </span>
                            </div>

                            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-foreground">
                                Introduction to Erin McArdle Law
                            </h1>

                            <div className="flex items-center gap-4 text-muted-foreground mb-8">
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4" />
                                    <span>November 25, 2024</span>
                                </div>
                                <span>•</span>
                                <span>5 min read</span>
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
                                        If you've been charged with a crime, you need an attorney with experience to help you navigate the situation. A lawyer with the right expertise can help you explore and better understand your options for responding to the charge and determine the right course of action for preserving your freedom and your reputation. Working with an attorney is never a guarantee that you'll win your case if it goes to trial, but it is essential for getting the most comprehensive view of your situation possible and making informed choices.
                                    </p>

                                    <p>
                                        At Erin McArdle Law, you get much more than just another attorney with years of experience. As crucial as it is to have someone with a comprehensive understanding of the law as it relates to your case, it's nearly as important to have someone on your side who can truly empathize with you and understand your position. You're unlikely to find another attorney that can do that as well as Erin McArdle, who knows from first-hand experience what it's like to be the defendant in a federal criminal case.
                                    </p>

                                    <p>
                                        Criminal defense isn't the extent of what Erin McArdle can do for you, either. Having formerly worked as counsel for the Department of Children's Services, she's also well-equipped to assist you in juvenile and family law with a unique understanding you may not find with other attorneys. With the help of retired Judge Bruce McArdle, she can also help you in Social Security, disability, and personal injury cases, as well.
                                    </p>

                                    <h2 className="text-3xl font-display font-bold mt-12 mb-6 text-foreground">
                                        Who is Erin McArdle?
                                    </h2>

                                    <p>
                                        Before being charged with a federal crime she didn't commit, Erin McArdle spent 14 years as a prosecutor for criminal cases in Tennessee, as well as an attorney for the Department of Children's Services and a private attorney. Altogether, this amounts to over 25 years of cumulative courtroom experience. This long career was placed in jeopardy upon being charged with a crime, but before it went to trial, Erin was able to beat the charge.
                                    </p>

                                    <p>
                                        Despite the case not even going to trial, Erin experienced first-hand the kind of damage even a criminal charge can do to your personal and professional reputation. The silver lining, though, was the unique advantage this experience offered her; she now has direct experience in nearly every part of a criminal case, something many other defense attorneys can't offer, and truly understands the full breadth of concerns a defendant must face when they receive a charge.
                                    </p>

                                    <h2 className="text-3xl font-display font-bold mt-12 mb-6 text-foreground">
                                        What makes Erin McArdle the right attorney for you?
                                    </h2>

                                    <p>
                                        Between her own experiences as an attorney for the Department of Children's Services and with criminal cases in general, Erin McArdle is uniquely positioned to offer empathetic help and detailed expertise to clients facing criminal charges and juvenile or family law cases. No one can boast the same level of thorough understanding of every element of a criminal case, and her time working with the DPS has afforded her a thorough understanding of how the law relates to various circumstances of these cases.
                                    </p>

                                    <p>
                                        Erin McArdle's services don't end at these types of cases, either. Former Judge Bruce McArdle gives you the advantage that comes with 30 years of experience deciding social security cases. You can also find experienced help with a variety of disability and personal injury cases at Erin McArdle Law.
                                    </p>

                                    <h2 className="text-3xl font-display font-bold mt-12 mb-6 text-foreground">
                                        Schedule your consultation and benefit from unparalleled experience
                                    </h2>

                                    <p>
                                        No one can match the experience that you'll find at Erin McArdle Law. No matter what kind of case you're facing, you need an attorney with the empathy to understand your situation and help you through it, as well as the expertise to guide you toward the best options for moving forward.
                                    </p>
                                </div>
                            </article>

                            {/* CTA Section */}
                            <div className="mt-16 p-8 bg-primary/5 border-2 border-primary/20 rounded-lg">
                                <h3 className="text-2xl font-display font-bold mb-4 text-foreground">Ready to Get Started?</h3>
                                <p className="text-muted-foreground mb-6">
                                    Schedule a free consultation to discuss your case with an experienced attorney who understands what you're going through.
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

export default IntroductionToErinMcardleLaw;
