import { Scale } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-card border-t-2 border-primary/20 text-foreground py-12">
      <div className="container px-4 mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Scale className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold font-display">Erin McArdle Law</span>
            </div>
            <p className="text-muted-foreground mb-4 max-w-md">
              Over 25 years of courtroom experience as a Prosecutor, a Department of Children's Services Attorney, and a private attorney.
              Working to protect your rights in Johnson City, TN & the Tri-Cities Area.
            </p>
          </div>

          <div>
            <h3 className="font-semibold font-display mb-4 text-lg text-foreground">Quick Links</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="/about/my-story" className="hover:text-primary transition-colors">Meet Me</a></li>
              <li><a href="/#practice-areas" className="hover:text-primary transition-colors">Practice Areas</a></li>
              <li><a href="/testimonials" className="hover:text-primary transition-colors">Testimonials</a></li>
              <li><a href="/contact" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold font-display mb-4 text-lg text-foreground">Contact Us</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>3107 W. Market Street, Suite 1</li>
              <li>Johnson City, TN 37604</li>
              <li><a href="tel:423-328-7991" className="hover:text-primary transition-colors">(423) 328-7991</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-center sm:text-left">
              © {new Date().getFullYear()} Erin McArdle Law. All rights reserved.
            </p>
            <div className="flex gap-4 text-sm text-muted-foreground">
              <a href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</a>
              <span>•</span>
              <a href="/terms-of-service" className="hover:text-primary transition-colors">Terms of Service</a>
              <span>•</span>
              <a href="/sitemap" className="hover:text-primary transition-colors">Sitemap</a>
            </div>
          </div>
          <p className="mt-4 text-center text-muted-foreground text-sm">
            The information on this website is for general information purposes only and is not legal advice.
          </p>
        </div>
      </div>
    </footer>
  );
};
