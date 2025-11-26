import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Scale, Award, Shield, Gavel, Users, Star } from "lucide-react";
import { Link } from "react-router-dom";
import attorney1 from "@/assets/attorney-1.jpg";

const Summary = () => {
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
                                Meet Erin McArdle
                            </h1>
                            <p className="text-xl text-slate-200 max-w-2xl mx-auto">
                                Unlike any other attorney in the Tri-Cities Area
                            </p>
                        </div>
                    </div>
                </section>

                {/* Main Content */}
                <section className="py-24 bg-gradient-to-b from-white to-slate-50">
                    <div className="container px-4 mx-auto max-w-6xl">

                        {/* Qualifications Overview */}
                        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-8 text-center">
                                Credentials & Recognition
                            </h2>

                            <div className="grid md:grid-cols-3 gap-6 mb-8">
                                <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-slate-50 rounded-xl">
                                    <Scale className="h-12 w-12 text-blue-600 mx-auto mb-3" />
                                    <h4 className="font-bold text-slate-800 mb-2">TBA Member</h4>
                                    <p className="text-sm text-slate-600">Tennessee Bar Association</p>
                                    <p className="text-xs text-slate-500 mt-1">Past Board Member</p>
                                </div>

                                <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-slate-50 rounded-xl">
                                    <Award className="h-12 w-12 text-purple-600 mx-auto mb-3" />
                                    <h4 className="font-bold text-slate-800 mb-2">ABA Member</h4>
                                    <p className="text-sm text-slate-600">American Bar Association</p>
                                    <p className="text-xs text-slate-500 mt-1">Past Board Member</p>
                                </div>

                                <div className="text-center p-6 bg-gradient-to-br from-amber-50 to-slate-50 rounded-xl">
                                    <Star className="h-12 w-12 text-amber-600 mx-auto mb-3" />
                                    <h4 className="font-bold text-slate-800 mb-2">AV Preeminent®</h4>
                                    <p className="text-sm text-slate-600">Martindale-Hubbell</p>
                                    <p className="text-xs text-slate-500 mt-1">Highest Peer Rating</p>
                                </div>
                            </div>

                            {/* Professional Profile Links */}
                            <div className="border-t border-slate-200 pt-6">
                                <h3 className="text-lg font-semibold text-slate-700 mb-4 text-center">Professional Profiles</h3>
                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <a
                                        href="https://www.distinguishedcounsel.org/members/eriin-mcardle/35721/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-md hover:shadow-lg"
                                    >
                                        <Award className="h-5 w-5" />
                                        <span className="font-semibold">Distinguished Counsel</span>
                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                        </svg>
                                    </a>
                                    <a
                                        href="https://www.lawinfo.com/lawfirm/tennessee/johnson-city/erin-mcardle-law/b8dce1be-92fe-400b-9522-23ccdb84e0bc.html?npcmp=lcv:badge:li_badge"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-slate-700 to-slate-800 text-white rounded-lg hover:from-slate-800 hover:to-slate-900 transition-all duration-200 shadow-md hover:shadow-lg"
                                    >
                                        <Scale className="h-5 w-5" />
                                        <span className="font-semibold">LawInfo Profile</span>
                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Introduction & Photo */}
                        <div className="grid md:grid-cols-5 gap-12 mb-12">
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

                            <div className="md:col-span-3 flex flex-col justify-center">
                                <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
                                    I am Erin McArdle
                                </h2>
                                <p className="text-lg text-slate-700 leading-relaxed mb-4">
                                    You will find I am unlike any other attorney in the Tri-Cities Area. Not only do I have over 25 years of courtroom experience as a seasoned Prosecutor, a Department of Children's Services Attorney, and a private attorney; I have personal legal experience on a totally different level.
                                </p>
                            </div>
                        </div>

                        {/* Personal Experience */}
                        <div className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-2xl p-8 md:p-12 mb-12 border-l-4 border-amber-500">
                            <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">
                                A Unique Perspective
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
                                <p className="font-semibold text-slate-800">
                                    Because of that experience, I have now been a part of every side of the law. I've been on both sides of the table. My experience in all areas of the law, my experience in the courtroom, and the things I have personally experienced are now available to you as a client.
                                </p>
                            </div>
                        </div>

                        {/* Experience Highlights */}
                        <div className="grid md:grid-cols-2 gap-8 mb-12">
                            <div className="bg-white rounded-xl p-8 shadow-lg border-t-4 border-blue-600">
                                <Gavel className="h-12 w-12 text-blue-600 mb-4" />
                                <h4 className="text-xl font-bold text-slate-800 mb-3">Difficult Cases</h4>
                                <p className="text-slate-700 leading-relaxed">
                                    Many other defense lawyers don't have my level of experience with difficult cases like murder, robbery, and assault. I'm not afraid to try difficult cases and I am ready to go to trial for you.
                                </p>
                            </div>

                            <div className="bg-white rounded-xl p-8 shadow-lg border-t-4 border-purple-600">
                                <Users className="h-12 w-12 text-purple-600 mb-4" />
                                <h4 className="text-xl font-bold text-slate-800 mb-3">Juvenile Law Expertise</h4>
                                <p className="text-slate-700 leading-relaxed">
                                    My years as counsel for the Department of Children's Services gave me invaluable and unmatched insight into juvenile law issues.
                                </p>
                            </div>
                        </div>

                        {/* Key Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                            <div className="text-center p-6 bg-white rounded-xl shadow-md">
                                <div className="text-4xl font-bold text-blue-600 mb-2">25+</div>
                                <div className="text-sm text-slate-600">Years Experience</div>
                            </div>
                            <div className="text-center p-6 bg-white rounded-xl shadow-md">
                                <div className="text-4xl font-bold text-purple-600 mb-2">1000s</div>
                                <div className="text-sm text-slate-600">Cases Handled</div>
                            </div>
                            <div className="text-center p-6 bg-white rounded-xl shadow-md">
                                <div className="text-4xl font-bold text-amber-600 mb-2">Former</div>
                                <div className="text-sm text-slate-600">Prosecutor</div>
                            </div>
                            <div className="text-center p-6 bg-white rounded-xl shadow-md">
                                <div className="text-4xl font-bold text-rose-600 mb-2">Both</div>
                                <div className="text-sm text-slate-600">Sides of Law</div>
                            </div>
                        </div>

                        {/* Final Statement */}
                        <div className="bg-gradient-to-r from-slate-800 to-blue-900 rounded-2xl p-8 md:p-12 text-center text-white mb-12">
                            <Shield className="h-16 w-16 mx-auto mb-6 text-amber-400" />
                            <h3 className="text-2xl md:text-3xl font-bold mb-4">
                                Ready to Fight for You
                            </h3>
                            <p className="text-xl text-slate-200 max-w-3xl mx-auto">
                                Erin McArdle Law is well-equipped to handle complex legal issues and will fight for you!
                            </p>
                        </div>

                        {/* CTA */}
                        <div className="text-center">
                            <h3 className="text-2xl font-bold text-slate-800 mb-4">
                                Get the Representation You Deserve
                            </h3>
                            <p className="text-lg text-slate-600 mb-8">
                                Experience, credentials, and a personal understanding of what you're going through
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

export default Summary;
