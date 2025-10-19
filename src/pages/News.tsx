import { Calendar, ArrowRight } from "lucide-react";

const newsItems = [
  {
    date: "March 15, 2025",
    category: "Award",
    title: "Best Event Management Company 2025",
    excerpt: "We're honored to receive the prestigious Best Event Management Company award for our innovative approaches and exceptional execution.",
    image: "award",
  },
  {
    date: "February 28, 2025",
    category: "Partnership",
    title: "Collaboration with Premium Venues Across Delhi",
    excerpt: "Exciting new partnerships with Delhi's most sought-after venues, bringing exclusive access to our clients.",
    image: "partnership",
  },
  {
    date: "February 10, 2025",
    category: "Feature",
    title: "Featured in Luxury Wedding Magazine",
    excerpt: "Our signature wedding designs were featured in the latest edition of India's leading luxury wedding publication.",
    image: "feature",
  },
  {
    date: "January 20, 2025",
    category: "Event",
    title: "Record-Breaking Corporate Gala Success",
    excerpt: "Successfully executed the largest corporate annual gala with over 2,000 attendees, setting new standards in event excellence.",
    image: "event",
  },
  {
    date: "January 5, 2025",
    category: "Expansion",
    title: "New Service Offerings Launched",
    excerpt: "Introducing comprehensive destination wedding planning and international event management services.",
    image: "expansion",
  },
  {
    date: "December 15, 2024",
    category: "Recognition",
    title: "Client Testimonials Reach All-Time High",
    excerpt: "Achieving a 100% satisfaction rate across all events with glowing reviews from our valued clients.",
    image: "recognition",
  },
];

export default function News() {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-20 gradient-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h1 className="font-script text-6xl md:text-7xl mb-6">
            News & Updates
          </h1>
          <p className="font-serif text-xl md:text-2xl max-w-3xl mx-auto">
            Stay updated with our latest achievements, collaborations, and industry recognition
          </p>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsItems.map((item, index) => (
              <article
                key={index}
                className="glass-card rounded-2xl overflow-hidden shadow-soft hover:shadow-dramatic transition-all duration-500 transform hover:-translate-y-2 animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Image Placeholder */}
                <div className="aspect-video gradient-primary relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white p-6">
                      <div className="font-script text-3xl mb-2">{item.category}</div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-4">
                    <Calendar className="w-4 h-4" />
                    <span className="font-serif">{item.date}</span>
                  </div>
                  
                  <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-serif font-medium mb-4">
                    {item.category}
                  </span>

                  <h3 className="font-serif text-2xl font-bold text-primary mb-4 hover:text-gradient transition-colors cursor-pointer">
                    {item.title}
                  </h3>

                  <p className="font-serif text-lg text-foreground/80 mb-6">
                    {item.excerpt}
                  </p>

                  <button className="group flex items-center space-x-2 text-primary hover:text-accent transition-colors font-serif font-semibold">
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center glass-card rounded-2xl p-12 shadow-elevated">
            <h2 className="font-script text-4xl md:text-5xl text-gradient mb-6">
              Stay in the Loop
            </h2>
            <p className="font-serif text-lg text-foreground/80 mb-8">
              Subscribe to our newsletter for exclusive updates, event tips, and industry insights
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 rounded-full border border-border bg-background/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary font-serif"
              />
              <button className="gradient-primary text-white hover:opacity-90 transition-opacity shadow-soft px-8 py-3 rounded-full font-serif font-semibold whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
