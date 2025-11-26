import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Award, Scale, Users, BookOpen, Star, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import attorney1 from "@/assets/attorney-1.jpg";

const MyQualifications = () => {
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
                                My Qualifications
                            </h1>
                            <p className="text-xl text-slate-200 max-w-2xl mx-auto">
                                Experience, credentials, and recognition that set me apart
                            </p>
                        </div>
                    </div>
                </section>

                {/* Main Content */}
                <section className="py-24 bg-gradient-to-b from-white to-slate-50">
                    <div className="container px-4 mx-auto max-w-6xl">

                        {/* Professional Experience Highlight */}
                        <div className="grid md:grid-cols-2 gap-12 mb-16">
                            <div className="flex flex-col justify-center">
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-700 text-sm font-semibold mb-6 w-fit">
                                    <Award className="h-4 w-4" />
                                    Specialized Experience
                                </div>
                                <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
                                    Unmatched Insight into Juvenile Law
                                </h2>
                                <p className="text-lg text-slate-700 leading-relaxed">
                                    My years as counsel for the Department of Children's Services gave me invaluable and unmatched insight into juvenile law issues.
                                </p>
                            </div>

                            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                                <img
                                    src={attorney1}
                                    alt="Erin McArdle"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent" />
                            </div>
                        </div>

                        {/* Professional Memberships & Recognition */}
                        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-12">
                            <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-8 text-center">
                                Professional Memberships & Recognition
                            </h3>

                            <div className="grid md:grid-cols-3 gap-8 mb-12">
                                {/* TBA */}
                                <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-slate-50 rounded-xl">
                                    <Scale className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                                    <h4 className="font-bold text-lg text-slate-800 mb-2">Tennessee Bar Association</h4>
                                    <p className="text-sm text-slate-600 mb-2">Active Member</p>
                                    <p className="text-xs text-slate-500">Past Board Member</p>
                                </div>

                                {/* ABA */}
                                <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-slate-50 rounded-xl">
                                    <BookOpen className="h-16 w-16 text-purple-600 mx-auto mb-4" />
                                    <h4 className="font-bold text-lg text-slate-800 mb-2">American Bar Association</h4>
                                    <p className="text-sm text-slate-600 mb-2">Active Member</p>
                                    <p className="text-xs text-slate-500">Past Board Member</p>
                                </div>

                                {/* AV Rating */}
                                <div className="text-center p-6 bg-gradient-to-br from-amber-50 to-slate-50 rounded-xl">
                                    <Star className="h-16 w-16 text-amber-600 mx-auto mb-4" />
                                    <h4 className="font-bold text-lg text-slate-800 mb-2">AV Preeminent®</h4>
                                    <p className="text-sm text-slate-600 mb-2">Martindale-Hubbell</p>
                                    <p className="text-xs text-slate-500">Highest Peer Rating</p>
                                </div>
                            </div>

                            {/* AV Preeminent Explanation */}
                            <div className="bg-gradient-to-r from-amber-500/10 to-amber-600/10 border-l-4 border-amber-500 rounded-lg p-6">
                                <div className="flex items-start gap-4">
                                    <Award className="h-8 w-8 text-amber-600 flex-shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-bold text-slate-800 mb-2">What is AV Preeminent®?</h4>
                                        <p className="text-slate-700 leading-relaxed">
                                            The AV Preeminent® rating is the highest possible peer rating from Martindale-Hubbell,
                                            signifying that Erin's peers rank her at the highest level of professional excellence
                                            for legal knowledge, communication skills, and ethical standards.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Experience Overview */}
                        <div className="grid md:grid-cols-2 gap-6 mb-12">
                            <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-8 border border-blue-100">
                                <Users className="h-12 w-12 text-blue-600 mb-4" />
                                <h4 className="text-xl font-bold text-slate-800 mb-3">Department of Children's Services</h4>
                                <p className="text-slate-700 leading-relaxed">
                                    Extensive experience as legal counsel, providing deep expertise in juvenile law and child welfare matters.
                                </p>
                            </div>

                            <div className="bg-gradient-to-br from-purple-50 to-white rounded-xl p-8 border border-purple-100">
                                <Shield className="h-12 w-12 text-purple-600 mb-4" />
                                <h4 className="text-xl font-bold text-slate-800 mb-3">Former Prosecutor</h4>
                                <p className="text-slate-700 leading-relaxed">
                                    Over 25 years of courtroom experience, handling thousands of criminal matters and trying difficult jury trials.
                                </p>
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="text-center bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-12">
                            <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
                                Experience You Can Trust
                            </h3>
                            <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
                                With top-tier credentials and decades of specialized experience,
                                I bring unparalleled expertise to your case.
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

export default MyQualifications;
