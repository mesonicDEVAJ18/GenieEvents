import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Calendar, Users } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${heroImage})`,
            filter: "brightness(0.7)",
          }}
        />
        <div className="gradient-overlay absolute inset-0" />
        
        <div className="relative z-10 container mx-auto px-6 text-center animate-fade-up">
          <h1 className="font-script text-6xl md:text-8xl lg:text-9xl mb-6 text-white drop-shadow-lg">
            Turning Moments Into Masterpieces
          </h1>
          <p className="font-serif text-xl md:text-2xl lg:text-3xl text-white/90 mb-12 max-w-3xl mx-auto">
            Creating unforgettable experiences with precision, passion, and unparalleled elegance
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/contact">
              <Button 
                size="lg" 
                className="gradient-primary text-white hover:opacity-90 transition-opacity shadow-dramatic text-lg px-8 py-6 rounded-full font-serif font-semibold"
              >
                Plan Your Event
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/gallery">
              <Button 
                size="lg" 
                variant="outline"
                className="bg-white/20 backdrop-blur-md text-white border-white/40 hover:bg-white/30 transition-all shadow-elevated text-lg px-8 py-6 rounded-full font-serif font-semibold"
              >
                View Our Work
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center animate-fade-in">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full gradient-primary mb-6">
                <Calendar className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-serif text-5xl font-bold text-gradient mb-4">500+</h3>
              <p className="font-serif text-xl text-muted-foreground">Events Executed</p>
            </div>
            <div className="text-center animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full gradient-primary mb-6">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-serif text-5xl font-bold text-gradient mb-4">10K+</h3>
              <p className="font-serif text-xl text-muted-foreground">Happy Clients</p>
            </div>
            <div className="text-center animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full gradient-primary mb-6">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-serif text-5xl font-bold text-gradient mb-4">15+</h3>
              <p className="font-serif text-xl text-muted-foreground">Years of Excellence</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Preview */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-script text-5xl md:text-6xl text-gradient mb-6">
              Our Signature Services
            </h2>
            <p className="font-serif text-xl text-muted-foreground max-w-2xl mx-auto">
              From conception to completion, we handle every detail with expertise and artistry
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Decor Production", desc: "Stunning visual narratives that transform spaces" },
              { title: "Complete Hospitality", desc: "Exceptional guest experiences from start to finish" },
              { title: "Premium Catering", desc: "Culinary excellence that delights every palate" },
            ].map((service, index) => (
              <div
                key={index}
                className="glass-card p-8 rounded-2xl shadow-elevated hover:shadow-dramatic transition-all duration-300 transform hover:-translate-y-2 animate-fade-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <h3 className="font-serif text-2xl font-bold text-primary mb-4">
                  {service.title}
                </h3>
                <p className="font-serif text-lg text-foreground/80">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services">
              <Button 
                size="lg"
                className="gradient-primary text-white hover:opacity-90 transition-opacity shadow-elevated text-lg px-8 py-4 rounded-full font-serif font-semibold"
              >
                Explore All Services
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 gradient-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-script text-5xl md:text-6xl mb-6">
            Ready to Create Magic?
          </h2>
          <p className="font-serif text-xl md:text-2xl mb-12 max-w-2xl mx-auto">
            Let's turn your vision into an extraordinary reality
          </p>
          <Link to="/contact">
            <Button 
              size="lg"
              className="bg-white text-primary hover:bg-white/90 transition-colors shadow-dramatic text-lg px-10 py-6 rounded-full font-serif font-semibold"
            >
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
