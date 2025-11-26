import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Scale, Menu, X, ChevronDown, Facebook, Phone } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
} from "@/components/ui/hover-card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MegaMenuPracticeAreas } from "./navigation/MegaMenuPracticeAreas";
import { DropdownMeetMe } from "./navigation/DropdownMeetMe";

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? "bg-background/95 backdrop-blur-md shadow-lg"
        : "bg-background/80 backdrop-blur-sm"
        }`}
    >
      <div className="container px-4 mx-auto">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <Scale className="h-8 w-8 text-accent transition-colors" />
            <span className="text-2xl font-bold text-foreground transition-colors">
              Erin McArdle Law
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {/* Practice Areas */}
            <HoverCard openDelay={50} closeDelay={100}>
              <HoverCardTrigger asChild>
                <button className="group inline-flex h-10 items-center justify-center rounded-md px-4 text-sm font-medium text-foreground hover:text-accent transition-colors">
                  Practice Areas
                  <ChevronDown className="ml-1 h-3 w-3 transition duration-200 group-data-[state=open]:rotate-180" />
                </button>
              </HoverCardTrigger>
              <HoverCardContent side="bottom" align="start" sideOffset={6} className="p-0 w-[600px]">
                <MegaMenuPracticeAreas />
              </HoverCardContent>
            </HoverCard>

            {/* Meet Me */}
            <HoverCard openDelay={50} closeDelay={100}>
              <HoverCardTrigger asChild>
                <button className="group inline-flex h-10 items-center justify-center rounded-md px-4 text-sm font-medium text-foreground hover:text-accent transition-colors">
                  Meet Me
                  <ChevronDown className="ml-1 h-3 w-3 transition duration-200 group-data-[state=open]:rotate-180" />
                </button>
              </HoverCardTrigger>
              <HoverCardContent side="bottom" align="start" sideOffset={6} className="p-0 w-[280px]">
                <DropdownMeetMe />
              </HoverCardContent>
            </HoverCard>

            {/* Testimonials */}
            <Link
              to="/testimonials"
              className="font-medium text-foreground hover:text-accent transition-colors"
            >
              Testimonials
            </Link>

            {/* Blog */}
            <Link
              to="/blog"
              className="font-medium text-foreground hover:text-accent transition-colors"
            >
              Blog
            </Link>

            <Link
              to="/contact"
              className="font-medium text-foreground hover:text-accent transition-colors"
            >
              Contact
            </Link>

            {/* Facebook Link */}
            <a
              href="https://www.facebook.com/people/Erin-McArdle-Law-PLLC/100086046832223/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center h-10 w-10 rounded-full bg-primary/10 hover:bg-primary/20 text-primary hover:text-primary/80 transition-colors"
              aria-label="Visit our Facebook page"
            >
              <Facebook className="h-5 w-5" />
            </a>

            {/* Phone Number */}
            <a
              href="tel:423-328-7991"
              className="flex items-center gap-2 font-medium text-foreground hover:text-accent transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>(423) 328-7991</span>
            </a>

            <Button variant="hero" asChild>
              <Link to="/contact#contact">Free Consultation</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6 text-foreground" />
            ) : (
              <Menu className="h-6 w-6 text-foreground" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden py-4 bg-background/95 backdrop-blur-md rounded-b-lg shadow-lg">
          <div className="flex flex-col gap-4">
            <Accordion type="single" collapsible className="w-full px-4">
              <AccordionItem value="practice-areas" className="border-b-0">
                <AccordionTrigger className="font-medium py-2">
                  Practice Areas
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col gap-2 pl-4">
                    <Link to="/criminal-defense" className="py-2 font-medium text-foreground hover:text-accent transition-colors">
                      Criminal Defense
                    </Link>
                    <Link to="/juvenile-law" className="py-2 font-medium text-foreground hover:text-accent transition-colors">
                      Juvenile Law
                    </Link>
                    <Link to="/family-law" className="py-2 font-medium text-foreground hover:text-accent transition-colors">
                      Family Law
                    </Link>
                    <Link to="/personal-injury" className="py-2 font-medium text-foreground hover:text-accent transition-colors">
                      Personal Injury
                    </Link>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="meet-me" className="border-b-0">
                <AccordionTrigger className="font-medium py-2">
                  Meet Me
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col gap-2 pl-4">
                    <Link to="/about/my-story" className="py-2 font-medium text-foreground hover:text-accent transition-colors">
                      My Story
                    </Link>
                    <Link to="/about/qualifications" className="py-2 font-medium text-foreground hover:text-accent transition-colors">
                      My Qualifications
                    </Link>
                    <Link to="/about/summary" className="py-2 font-medium text-foreground hover:text-accent transition-colors">
                      Summary
                    </Link>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <Link
              to="/blog"
              className="px-4 py-2 font-medium text-foreground hover:text-accent transition-colors"
            >
              Blog
            </Link>

            <Link
              to="/testimonials"
              className="px-4 py-2 font-medium text-foreground hover:text-accent transition-colors"
            >
              Testimonials
            </Link>

            <Link
              to="/contact"
              className="px-4 py-2 font-medium text-foreground hover:text-accent transition-colors"
            >
              Contact
            </Link>
            <div className="px-4">
              <Button variant="hero" className="w-full" asChild>
                <Link to="/contact#contact">Free Consultation</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
