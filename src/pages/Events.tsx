import { Briefcase, Heart, Rocket, PartyPopper } from "lucide-react";

const eventCategories = [
  {
    icon: Briefcase,
    title: "Corporate Events",
    description: "Professional conferences, product launches, and corporate celebrations executed with precision",
    features: ["Product Launches", "Conferences", "Team Building", "Annual Galas"],
  },
  {
    icon: Heart,
    title: "Weddings",
    description: "Dream weddings brought to life with meticulous planning and exquisite attention to detail",
    features: ["Traditional Ceremonies", "Destination Weddings", "Receptions", "Pre-Wedding Events"],
  },
  {
    icon: PartyPopper,
    title: "Social Celebrations",
    description: "Milestone birthdays, anniversaries, and special occasions made unforgettable",
    features: ["Birthday Parties", "Anniversaries", "Engagements", "Family Reunions"],
  },
  {
    icon: Rocket,
    title: "Brand Activations",
    description: "Immersive brand experiences that captivate audiences and drive engagement",
    features: ["Store Openings", "Pop-up Events", "Promotional Campaigns", "Fashion Shows"],
  },
];

export default function Events() {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-20 gradient-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h1 className="font-script text-6xl md:text-7xl mb-6">
            Event Experiences
          </h1>
          <p className="font-serif text-xl md:text-2xl max-w-3xl mx-auto">
            Every occasion is an opportunity to create lasting memories. Discover how we transform your vision into reality across diverse event categories.
          </p>
        </div>
      </section>

      {/* Event Categories */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {eventCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <div
                  key={index}
                  className="glass-card rounded-2xl p-10 shadow-elevated hover:shadow-dramatic transition-all duration-300 transform hover:-translate-y-2 animate-fade-up"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="flex items-start space-x-6 mb-6">
                    <div className="flex-shrink-0 w-16 h-16 rounded-full gradient-primary flex items-center justify-center">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-serif text-3xl font-bold text-primary mb-3">
                        {category.title}
                      </h3>
                      <p className="font-serif text-lg text-foreground/80">
                        {category.description}
                      </p>
                    </div>
                  </div>
                  
                  <div className="pl-22">
                    <h4 className="font-serif text-xl font-semibold text-accent mb-4">
                      We Specialize In:
                    </h4>
                    <ul className="space-y-2">
                      {category.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center font-serif text-lg text-foreground/70">
                          <span className="w-2 h-2 rounded-full bg-primary mr-3" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-script text-5xl md:text-6xl text-gradient mb-6">
              Our Process
            </h2>
            <p className="font-serif text-xl text-muted-foreground max-w-2xl mx-auto">
              A systematic approach to perfection
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", desc: "Understanding your vision and requirements" },
              { step: "02", title: "Planning", desc: "Detailed blueprints and creative concepts" },
              { step: "03", title: "Execution", desc: "Flawless implementation with expert teams" },
              { step: "04", title: "Delivery", desc: "An unforgettable experience for all" },
            ].map((process, index) => (
              <div key={index} className="text-center animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="font-script text-6xl text-gradient mb-4">{process.step}</div>
                <h3 className="font-serif text-2xl font-bold text-primary mb-3">{process.title}</h3>
                <p className="font-serif text-lg text-foreground/70">{process.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
