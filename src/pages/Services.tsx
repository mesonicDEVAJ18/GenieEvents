import { 
  Palette, 
  Sparkles, 
  Users, 
  Shirt, 
  Camera, 
  Mail, 
  UtensilsCrossed, 
  MapPin, 
  Music,
  Star
} from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Decor Production",
    description: "Transform spaces with stunning visual narratives, from concept to installation",
  },
  {
    icon: Sparkles,
    title: "Mehandi Artist",
    description: "Traditional and contemporary mehandi designs by master artists",
  },
  {
    icon: Users,
    title: "Hospitality & Guest Management",
    description: "Seamless guest experiences with dedicated coordination and care",
  },
  {
    icon: Shirt,
    title: "Fashion Designers / Trousseaux",
    description: "Bespoke couture and curated trousseau collections for special occasions",
  },
  {
    icon: Sparkles,
    title: "Makeup Artist",
    description: "Professional makeup services for flawless, camera-ready looks",
  },
  {
    icon: Camera,
    title: "Photographers",
    description: "Award-winning photographers capturing every precious moment",
  },
  {
    icon: Mail,
    title: "Invitations",
    description: "Bespoke invitation designs that set the tone for your event",
  },
  {
    icon: UtensilsCrossed,
    title: "Best Catering Services in Delhi",
    description: "Exquisite culinary experiences with multi-cuisine expertise",
  },
  {
    icon: MapPin,
    title: "Venue Booking",
    description: "Access to premium venues perfectly suited to your event",
  },
  {
    icon: Music,
    title: "Entertainment",
    description: "World-class performers and entertainment tailored to your audience",
  },
  {
    icon: Star,
    title: "Bride & Groom Special Entry",
    description: "Spectacular grand entrances that leave lasting impressions",
  },
];

export default function Services() {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-20 gradient-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h1 className="font-script text-6xl md:text-7xl mb-6">
            Comprehensive Services
          </h1>
          <p className="font-serif text-xl md:text-2xl max-w-3xl mx-auto">
            End-to-end event management solutions designed to exceed expectations at every touchpoint
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="group glass-card rounded-2xl p-8 shadow-soft hover:shadow-dramatic transition-all duration-500 transform hover:-translate-y-3 animate-fade-up"
                  style={{ animationDelay: `${index * 0.08}s` }}
                >
                  <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-primary mb-4 group-hover:text-gradient transition-colors">
                    {service.title}
                  </h3>
                  <p className="font-serif text-lg text-foreground/80">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-script text-5xl md:text-6xl text-gradient mb-6">
              Why Choose Us
            </h2>
            <p className="font-serif text-xl text-muted-foreground max-w-2xl mx-auto">
              Excellence in every detail
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "15+ Years", desc: "Of industry expertise" },
              { title: "500+ Events", desc: "Successfully executed" },
              { title: "100% Satisfaction", desc: "Client happiness guaranteed" },
              { title: "24/7 Support", desc: "Dedicated assistance" },
            ].map((stat, index) => (
              <div 
                key={index} 
                className="text-center p-8 rounded-2xl glass-card shadow-soft hover:shadow-elevated transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="font-serif text-4xl font-bold text-gradient mb-3">{stat.title}</h3>
                <p className="font-serif text-lg text-foreground/70">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 gradient-overlay">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-script text-5xl md:text-6xl text-primary mb-6">
            Let's Create Something Extraordinary
          </h2>
          <p className="font-serif text-xl text-foreground/80 mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your event vision
          </p>
          <a 
            href="/contact" 
            className="inline-block gradient-primary text-white hover:opacity-90 transition-opacity shadow-dramatic text-lg px-10 py-4 rounded-full font-serif font-semibold"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </div>
  );
}
