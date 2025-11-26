import { Button } from "@/components/ui/button";
import { Phone, ArrowRight, Scale, Shield, Award, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#8B7355] via-[#A0826D] to-[#6B5D52]">
      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 py-32 mx-auto">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm font-semibold mb-8 backdrop-blur-sm animate-fade-in">
            <Award className="h-4 w-4 text-white" />
            Former Prosecutor • 25+ Years Experience
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-display text-white mb-6 leading-tight animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            A FORMER PROSECUTOR
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#F5E6D3] via-[#FFD700] to-[#F5E6D3] mt-2">
              ON YOUR SIDE
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Get unparalleled legal representation from a former prosecutor who has handled thousands of criminal matters and tried difficult jury trials.
            <span className="block mt-2 text-[#FFD700] font-medium">
              Protecting your rights in Johnson City, TN & the Tri-Cities Area
            </span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Button
              size="xl"
              className="group bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-foreground shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/40 transition-all duration-300 text-lg px-8 py-6 h-auto"
              asChild
            >
              <a href="tel:423-328-7991">
                <Phone className="mr-2 h-5 w-5" />
                Call (423) 328-7991
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button
              size="xl"
              variant="outline"
              className="bg-background border-2 border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary text-lg px-8 py-6 h-auto transition-all duration-300"
              asChild
            >
              <Link to="/contact#contact">Free Consultation</Link>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="group p-6 rounded-2xl bg-card backdrop-blur-sm border border-border hover:bg-primary/5 hover:border-primary/30 transition-all duration-300 hover:scale-105 shadow-md">
              <Scale className="h-8 w-8 text-primary mx-auto mb-3" />
              <div className="text-3xl font-bold font-display text-foreground mb-1">25+</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Years Experience</div>
            </div>
            <div className="group p-6 rounded-2xl bg-card backdrop-blur-sm border border-border hover:bg-primary/5 hover:border-primary/30 transition-all duration-300 hover:scale-105 shadow-md">
              <TrendingUp className="h-8 w-8 text-primary mx-auto mb-3" />
              <div className="text-3xl font-bold font-display text-foreground mb-1">1000s</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Cases Handled</div>
            </div>
            <div className="group p-6 rounded-2xl bg-card backdrop-blur-sm border border-border hover:bg-primary/5 hover:border-primary/30 transition-all duration-300 hover:scale-105 shadow-md">
              <Shield className="h-8 w-8 text-primary mx-auto mb-3" />
              <div className="text-3xl font-bold font-display text-foreground mb-1">Former</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Prosecutor</div>
            </div>
            <div className="group p-6 rounded-2xl bg-card backdrop-blur-sm border border-border hover:bg-primary/5 hover:border-primary/30 transition-all duration-300 hover:scale-105 shadow-md">
              <Award className="h-8 w-8 text-primary mx-auto mb-3" />
              <div className="text-3xl font-bold font-display text-foreground mb-1">Proven</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Track Record</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

