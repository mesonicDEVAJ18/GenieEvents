import { Award, Target, Heart, Users } from "lucide-react";

const values = [
  {
    icon: Award,
    title: "Excellence",
    description: "We pursue perfection in every detail, delivering events that exceed expectations and create lasting impressions.",
  },
  {
    icon: Target,
    title: "Precision",
    description: "Meticulous planning and flawless execution are at the core of everything we do, ensuring seamless experiences.",
  },
  {
    icon: Heart,
    title: "Passion",
    description: "Our love for creating memorable moments drives us to transform visions into extraordinary realities.",
  },
  {
    icon: Users,
    title: "Partnership",
    description: "We believe in collaborative relationships, working closely with clients to bring their unique stories to life.",
  },
];

const team = [
  { name: "Creative Director", role: "Visionary leadership and artistic direction" },
  { name: "Operations Manager", role: "Seamless execution and logistics coordination" },
  { name: "Design Team", role: "Innovative concepts and stunning visual narratives" },
  { name: "Production Specialists", role: "Technical expertise and on-site excellence" },
];

export default function About() {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-20 gradient-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h1 className="font-script text-6xl md:text-7xl mb-6">
            Our Story
          </h1>
          <p className="font-serif text-xl md:text-2xl max-w-3xl mx-auto">
            Fifteen years of transforming moments into masterpieces through passion, precision, and unparalleled creativity
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="glass-card rounded-2xl p-12 shadow-elevated mb-16 animate-fade-up">
              <h2 className="font-serif text-4xl font-bold text-gradient mb-8">
                Who We Are
              </h2>
              <div className="space-y-6 font-serif text-lg text-foreground/80">
                <p>
                  Founded in 2010, Moments & Masterpieces has grown from a passionate vision into Delhi's premier event management company. We specialize in crafting extraordinary experiences that blend creativity, precision, and timeless elegance.
                </p>
                <p>
                  Our journey began with a simple belief: every event, whether intimate or grand, deserves meticulous attention to detail and artistic excellence. Today, with over 500 successful events and 10,000+ satisfied clients, we continue to set new standards in the industry.
                </p>
                <p>
                  From luxurious weddings to high-profile corporate events, from intimate social gatherings to large-scale brand activations, we bring the same level of dedication and expertise to every project. Our comprehensive suite of services ensures that every aspect of your event is handled with care and professionalism.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-script text-5xl md:text-6xl text-gradient mb-6">
              Our Values
            </h2>
            <p className="font-serif text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we create
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="text-center glass-card rounded-2xl p-8 shadow-soft hover:shadow-elevated transition-all duration-300 transform hover:-translate-y-2 animate-fade-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-primary mb-4">
                    {value.title}
                  </h3>
                  <p className="font-serif text-base text-foreground/70">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-script text-5xl md:text-6xl text-gradient mb-6">
              Our Team
            </h2>
            <p className="font-serif text-xl text-muted-foreground max-w-2xl mx-auto">
              Talented professionals dedicated to your success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {team.map((member, index) => (
              <div
                key={index}
                className="text-center glass-card rounded-2xl p-8 shadow-soft hover:shadow-elevated transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-24 h-24 rounded-full gradient-primary mx-auto mb-6" />
                <h3 className="font-serif text-xl font-bold text-primary mb-2">
                  {member.name}
                </h3>
                <p className="font-serif text-sm text-foreground/70">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-24 gradient-overlay">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-script text-5xl md:text-6xl text-primary mb-6">
              Our Achievements
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { number: "15+", label: "Years of Excellence" },
              { number: "500+", label: "Events Executed" },
              { number: "10K+", label: "Happy Clients" },
              { number: "50+", label: "Awards Won" },
            ].map((stat, index) => (
              <div key={index} className="text-center animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="font-serif text-5xl md:text-6xl font-bold text-gradient mb-3">
                  {stat.number}
                </div>
                <div className="font-serif text-base md:text-lg text-foreground/70">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 gradient-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-script text-5xl md:text-6xl mb-6">
            Join Our Journey
          </h2>
          <p className="font-serif text-xl md:text-2xl mb-12 max-w-2xl mx-auto">
            Let's create your next masterpiece together
          </p>
          <a 
            href="/contact" 
            className="inline-block bg-white text-primary hover:bg-white/90 transition-colors shadow-dramatic text-lg px-10 py-4 rounded-full font-serif font-semibold"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </div>
  );
}
