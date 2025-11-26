import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Scale, Award, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import attorney1 from "@/assets/attorney-1.jpg";

const MyStory = () => {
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
                            <h1 className="text-5xl md:text-6xl font-bold font-display text-white mb-6">
                                My Story
                            </h1>
                            <p className="text-xl text-slate-200 max-w-2xl mx-auto">
                                A unique perspective from both sides of the law
                            </p>
                        </div>
                    </div>
                </section>

                {/* Story Content */}
                <section className="py-24 bg-gradient-to-b from-white to-slate-50">
                    <div className="container px-4 mx-auto max-w-5xl">
                        <div className="grid md:grid-cols-5 gap-12 mb-16">
                            {/* Photo */}
                            <div className="md:col-span-2">
                                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                                    <img
                                        src={attorney1}
                                        alt="Erin McArdle"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent" />
                                </div>
                            </div>

                            {/* Introduction */}
                            <div className="md:col-span-3 flex flex-col justify-center">
                                <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
                                    I am Erin McArdle
                                </h2>
                                <p className="text-lg text-slate-700 leading-relaxed mb-4">
                                    You will find I am unlike any other attorney in the Tri-Cities Area. Not only do I have over 25 years of courtroom experience as a seasoned Prosecutor, a Department of Children's Services Attorney, and a private attorney; I have personal legal experience on a totally different level.
                                </p>
                            </div>
                        </div>

                        {/* The Turning Point */}
                        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-12 border-l-4 border-amber-500">
                            <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">
                                A Life-Changing Experience
                            </h3>
                            <div className="space-y-4 text-lg text-slate-700 leading-relaxed">
                                <p>
                                    During my 14th year as a Prosecutor, I was wrongfully charged by the United States Federal Government with a crime I did not commit.
                                </p>
                                <p className="text-2xl font-bold text-amber-600 my-6">
                                    I BEAT THAT CHARGE! I WON MY CASE BEFORE ANY TRIAL!
                                </p>
                                <p>
                                    I know from personal, first-hand experience what it is to experience the shame of accusation, the guilt of the allegations, to not know what your life is going to look like, and having your fate left in the hands of others.
                                </p>
                            </div>
                        </div>

                        {/* What This Means for You */}
                        <div className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-2xl p-8 md:p-12 mb-12">
                            <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6 text-center">
                                What This Means for You
                            </h3>
                            <p className="text-lg text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-8">
                                Because of that experience, I have now been a part of every side of the law. I've been on both sides of the table. My experience in all areas of the law, my experience in the courtroom, and the things I have personally experienced are now available to you as a client.
                            </p>

                            {/* Key Strengths */}
                            <div className="grid md:grid-cols-3 gap-6 mt-8">
                                <div className="text-center p-6 bg-white rounded-xl shadow-md">
                                    <Scale className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                                    <h4 className="font-bold text-slate-800 mb-2">Both Sides</h4>
                                    <p className="text-sm text-slate-600">Experience as both prosecutor and defendant</p>
                                </div>
                                <div className="text-center p-6 bg-white rounded-xl shadow-md">
                                    <Award className="h-12 w-12 text-amber-600 mx-auto mb-4" />
                                    <h4 className="font-bold text-slate-800 mb-2">25+ Years</h4>
                                    <p className="text-sm text-slate-600">Extensive courtroom experience</p>
                                </div>
                                <div className="text-center p-6 bg-white rounded-xl shadow-md">
                                    <Shield className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                                    <h4 className="font-bold text-slate-800 mb-2">Personal Understanding</h4>
                                    <p className="text-sm text-slate-600">I know what you're going through</p>
                                </div>
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="text-center">
                            <h3 className="text-2xl font-bold text-slate-800 mb-4">
                                Ready to Work Together?
                            </h3>
                            <p className="text-lg text-slate-600 mb-8">
                                Let my unique experience work for you
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Button size="lg" className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700" asChild>
                                    <Link to="/contact#contact">Schedule Free Consultation</Link>
                                </Button>
                                <Button size="lg" variant="outline" asChild>
                                    <a href="tel:423-328-7991">Call (423) 328-7991</a>
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default MyStory;
