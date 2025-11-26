import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Star, Quote } from "lucide-react";
import { Link } from "react-router-dom";

const testimonials = [
    {
        id: 1,
        text: "Erin is an extremely knowledgeable criminal attorney-outstanding in every way! Always kept us updated and was easy to contact at any time. We are so thankful for her service. She is the best attorney we have ever had-made a very difficult situation in our lives disappear with ease. If you are looking for a compassionate, easy to work with attorney in the Johnson City area, Erin is the one!",
        author: "Michele",
        rating: 5
    },
    {
        id: 2,
        text: "Erin is an awesome attorney. My grandson was falsely accused of a domestic assault which could have ruined his career. She focused on the facts that proved his innocence and fought to get it dismissed. We were so pleased with her professionalism and her belief in her client. I don't have the words to express how grateful we are for having Erin as our attorney. Thank you from the bottom of our hearts.",
        author: "Jacqueline R.",
        rating: 5
    },
    {
        id: 3,
        text: "She is extremely knowledgable and professional. She was great at explaining our options/choices on deciding on how we should act on plea/deal that was offered to us! Also, she responded quickly to our questions when we left her messages. Definitely would HIGHLY recommend her (excellent communication) Very experienced!",
        author: "Karl A.",
        rating: 5
    },
    {
        id: 4,
        text: "If you were looking for a professional lawyer that knows the law, then you are looking at the right lawyer for you. I cannot say enough wonderful things about Erin. She was with us from the very beginning, and she made us feel secure and kept us informed of everything. It was our first time in a legal situation, and we are so thankful that she was on our side. She knew the law, informed us every step of the way of what we needed to do and what she was going to get done. Erin and her team were always there to answer questions and kept us up to date and informed. Thank you so much for representing us in our case that we won! Thank you!",
        author: "Barbara T.",
        rating: 5
    },
    {
        id: 5,
        text: "I want to say that for my first experience with an attorney, I am proud to have been with such an amazing lawyer. Erin McArdle is GREAT! She assisted me so well with my situation. Answered any and all questions and concerns I had. If I could give her 20 stars for her service, I would. I highly recommend anyone who needs a firm to represent them, that Erin McArdle Law is the one to use.",
        author: "Lisa T.",
        rating: 5
    },
    {
        id: 6,
        text: "I cannot say enough wonderful things about Erin McArdle Law! Mrs. McArdle is thorough, knowledgeable, patient, transparent, and kind. She took the time to answer all my questions and made sure I was comfortable every step of the way. I could not have navigated this process and stayed sane without her support and guidance. If you're in need of representation, you can find no one better to fight for you than Erin McArdle. Thank You for all you did for me! It was a pleasure working with you!",
        author: "Ardessa R.",
        rating: 5
    },
    {
        id: 7,
        text: "Very professional, always positive, and quick to respond!",
        author: "Zack H.",
        rating: 5
    },
    {
        id: 8,
        text: "Very professional, knowledgeable, and compassionate. I could not have had a better attorney. Ms. McArdle did everything to answer my questions, address my concerns, and brought us to a great outcome that I doubt I could have reached without her. If you are in need of an attorney, look no further. They do not get any better than Ms. McArdle!!",
        author: "Hanna D.",
        rating: 5
    },
    {
        id: 9,
        text: "Erin represented my boyfriend Robert Webster and was very professional. She exceeded all expectations and went above and beyond to assist in winning his case. I was very pleased with how she handled her business in the court room. If you need someone to represent you or a loved ones case, she is the one you should hire.",
        author: "Savanna W.",
        rating: 5
    },
    {
        id: 10,
        text: "I observed Erin Mcardle, in the courtroom when she represented my uncle and I was highly impressed with everything she did. She knows the law and explained everything to us from start to finish. She won the case and if I decide not to be a nurse criminal justice is where I will go. She impacted my interest in criminal justice that much.",
        author: "Amaya W.",
        rating: 5
    },
    {
        id: 11,
        text: "Erin is awesome! Knows her stuff in the courtroom and does not back down. Will go the extra mile to win the case. I have hired several attorneys and really said I would never hire attorney from this area again but Erin will now be my go to if ever I need one again. Wonderful experience.",
        author: "Gladys G.",
        rating: 5
    },
    {
        id: 12,
        text: "I would highly recommend this Law office to represent you as she has plenty years of experience and knows the law inside and out. She is very professional and works hard to help you with your case. I would talk to her before you talk to anyone else as I have had other lawyer's but hand down she is the BEST AROUND....",
        author: "Derek M.",
        rating: 5
    },
    {
        id: 13,
        text: "Can't even tell u how great of a lawyer she is done such a great job beyond belief would recommend her to anyone she's the best around!!! If u need someone that communicates with u and out u first then u need her she worked beyond belief in the court room and without her I don't know what I would do!!!! Thank u so much I appreciate all that u have done for me and my family!!",
        author: "Logan L.",
        rating: 5
    },
    {
        id: 14,
        text: "I would like to express my graditute and appreciation for ErinMcArdle. She is always prepared, non judgemental, and puts a tremendous amount of effort and time on your case. Not only did she work so hard to receive an amazing plea for my co-defendant, but she also worked out everything I needed on my behalf too! She is his attorney and not mine, but she really cared and took the time to help me as well! In my oppoinion, her attentiveness, intelligence, and knowledge of the law is the best representation you could ever ask for. I would give her 10 stars if I could! You couldnt ask for a better attorney.",
        author: "Tara H.",
        rating: 5
    },
    {
        id: 15,
        text: "I was facing the unimaginable and went thru 3 different lawyers before I hired Erin. She will work hard for you and get you the best outcome possible. If you have any legal issues rest assured she can and will do everything in her power to help you. If I could give 10 stars I would. Thank you very much for everything you've done for me and my family.",
        author: "Anthony H.",
        rating: 5
    },
    {
        id: 16,
        text: "Erin immediately addressed my case with heart from the moment I explained it. She was passionate and aggressive in a way that gave me hope and confidence in the outcome, and that's exactly what happened. She handled the opposition with class and integrity. I appreciate this win, Erin. Now I can move forward with my life from a good place.",
        author: "Lindsie H.",
        rating: 5
    },
    {
        id: 17,
        text: "In 2003 I was sentenced 28 years at 100%. In 2020 they changed the laws and I reached out to Erin. Erin remained fastidious and made sure to submit the motions and took the steps necessary to ensure that I was given a more accurate sentence based on what I was charged with. I was released in December of 2022. Her dedication and attention to detail was what got me released without having any additional hoops to jump through. I'm out and free and that's all thanks to Erin.",
        author: "Lacey W.",
        rating: 5
    },
    {
        id: 18,
        text: "She stayed in contact with us...did EXACTLY what she said she would do. Very professional..We got the needed results.. I would highly recommend!!!She is HIGHLY intelligent and knows her stuff!!!",
        author: "Stephy F.",
        rating: 5
    }
];

const Testimonials = () => {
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
                                Client Testimonials
                            </h1>
                            <p className="text-xl text-white/90 max-w-2xl mx-auto">
                                Read what our clients have to say about their experience with Erin McArdle Law
                            </p>
                        </div>
                    </div>
                </section>

                {/* Testimonials Grid */}
                <section className="py-24 bg-gradient-to-b from-white to-slate-50">
                    <div className="container px-4 mx-auto max-w-7xl">
                        {/* Stats Overview */}
                        <div className="grid md:grid-cols-3 gap-8 mb-16">
                            <div className="text-center p-8 bg-white rounded-xl shadow-lg">
                                <div className="text-5xl font-bold text-amber-600 mb-2">5.0</div>
                                <div className="flex justify-center gap-1 mb-2">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                                    ))}
                                </div>
                                <div className="text-sm text-slate-600">Average Rating</div>
                            </div>
                            <div className="text-center p-8 bg-white rounded-xl shadow-lg">
                                <div className="text-5xl font-bold text-primary mb-2">{testimonials.length}+</div>
                                <div className="text-sm text-slate-600 mt-4">Happy Clients</div>
                            </div>
                            <div className="text-center p-8 bg-white rounded-xl shadow-lg">
                                <div className="text-5xl font-bold text-primary mb-2">25+</div>
                                <div className="text-sm text-slate-600 mt-4">Years Experience</div>
                            </div>
                        </div>

                        {/* Testimonials */}
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {testimonials.map((testimonial, index) => (
                                <div
                                    key={testimonial.id}
                                    className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 border-amber-500"
                                    style={{
                                        animation: `fadeIn 0.5s ease-out ${index * 0.1}s both`
                                    }}
                                >
                                    <Quote className="h-10 w-10 text-amber-500/20 mb-4" />

                                    <div className="flex gap-1 mb-4">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                                        ))}
                                    </div>

                                    <p className="text-slate-700 leading-relaxed mb-6">
                                        "{testimonial.text}"
                                    </p>

                                    <div className="border-t border-slate-200 pt-4">
                                        <p className="font-semibold text-slate-800">{testimonial.author}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* CTA Section */}
                        <div className="mt-16 bg-gradient-to-r from-[#8B7355] to-[#A0826D] rounded-2xl p-12 text-center text-white">
                            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                                Ready to Get Started?
                            </h2>
                            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                                Join our satisfied clients and get the legal representation you deserve
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Button size="lg" className="bg-white text-foreground hover:bg-white/90" asChild>
                                    <Link to="/contact#contact">Schedule Free Consultation</Link>
                                </Button>
                                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
                                    <a href="tel:423-328-7991">Call (423) 328-7991</a>
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />

            <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
        </div>
    );
};

export default Testimonials;
