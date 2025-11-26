import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const blogPosts = [
  {
    category: "About",
    title: "Introduction to Erin McArdle Law",
    excerpt: "Learn about Erin McArdle's unique experience as both a former prosecutor and someone who faced criminal charges, giving her unparalleled insight into defending your case.",
    date: "November 25, 2024",
    slug: "/blog/introduction-to-erin-mcardle-law",
    readTime: "5 min read"
  },
  {
    category: "Personal Injury",
    title: "What Falls Under Personal Injury Law? The 5 Most Common Cases",
    excerpt: "Understanding auto accidents, medical malpractice, product liability, slip and falls, and wrongful death claims in Tennessee.",
    date: "November 25, 2024",
    slug: "/blog/personal-injury-law-5-common-cases",
    readTime: "8 min read"
  },
  {
    category: "Criminal Defense",
    title: "Can a Lawyer Represent a Family Member in Criminal Court?",
    excerpt: "Exploring the benefits and downsides of having a family member represent you in criminal court, and when it's the right choice.",
    date: "November 25, 2024",
    slug: "/blog/family-member-representation",
    readTime: "7 min read"
  },
  {
    category: "Criminal Defense",
    title: "How to Find a Good Criminal Defense Attorney",
    excerpt: "Five essential tips for choosing the right criminal defense attorney, from responsiveness to local court experience and transparent billing.",
    date: "November 25, 2024",
    slug: "/blog/find-good-criminal-defense-attorney",
    readTime: "6 min read"
  },
];

const categories = ["All", "About", "Criminal Defense", "Personal Injury"];

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts = selectedCategory === "All"
    ? blogPosts
    : blogPosts.filter(post => post.category === selectedCategory);

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Legal Resources & Blog
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Expert insights on criminal defense, juvenile law, family law, and personal injury
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "hero" : "outline"}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post, idx) => (
                  <Link key={idx} to={post.slug}>
                    <Card className="p-6 hover-lift h-full cursor-pointer">
                      <div className="mb-4">
                        <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-accent/10 text-accent">
                          {post.category}
                        </span>
                      </div>
                      <h3 className="text-xl font-display font-bold mb-3">{post.title}</h3>
                      <p className="text-muted-foreground mb-4 line-clamp-3">{post.excerpt}</p>
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          <span>{post.date}</span>
                        </div>
                        <span>{post.readTime}</span>
                      </div>
                      <div className="mt-4 flex items-center text-accent font-semibold">
                        Read More <ArrowRight className="h-4 w-4 ml-2" />
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-display font-bold mb-6">Need Legal Help?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Reading is helpful, but personalized legal advice is better. Schedule a free consultation today.
              </p>
              <Link to="/contact">
                <Button size="lg" variant="hero">
                  Get Your Free Consultation
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
