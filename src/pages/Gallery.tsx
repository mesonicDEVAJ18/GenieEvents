import { useState } from "react";

const galleryItems = [
  { id: 1, category: "Wedding", caption: "Elegant ceremony decor with rose installations" },
  { id: 2, category: "Corporate", caption: "Modern product launch event setup" },
  { id: 3, category: "Social", caption: "Luxury birthday celebration" },
  { id: 4, category: "Wedding", caption: "Grand reception hall transformation" },
  { id: 5, category: "Corporate", caption: "Professional conference staging" },
  { id: 6, category: "Social", caption: "Intimate anniversary dinner" },
  { id: 7, category: "Wedding", caption: "Outdoor wedding ceremony" },
  { id: 8, category: "Corporate", caption: "Brand activation event" },
  { id: 9, category: "Social", caption: "Themed party decoration" },
];

const categories = ["All", "Wedding", "Corporate", "Social"];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredItems = selectedCategory === "All" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-20 gradient-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h1 className="font-script text-6xl md:text-7xl mb-6">
            Our Portfolio
          </h1>
          <p className="font-serif text-xl md:text-2xl max-w-3xl mx-auto">
            A glimpse into our world of extraordinary events and celebrations
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-12 bg-card sticky top-20 z-40 shadow-soft">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`font-serif text-lg px-8 py-3 rounded-full transition-all duration-300 ${
                  selectedCategory === category
                    ? "gradient-primary text-white shadow-elevated"
                    : "bg-muted text-foreground hover:bg-primary/20"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-2xl shadow-elevated hover:shadow-dramatic transition-all duration-500 animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-[4/3] bg-gradient-primary relative">
                  {/* Placeholder for image - would be replaced with actual images */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white p-8">
                      <div className="font-script text-4xl mb-2">{item.category}</div>
                      <div className="font-serif text-sm opacity-80">Event #{item.id}</div>
                    </div>
                  </div>
                </div>
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-accent/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6">
                  <div className="text-center">
                    <span className="inline-block px-4 py-1 bg-background/20 rounded-full text-background text-sm font-serif mb-3">
                      {item.category}
                    </span>
                    <p className="font-serif text-lg text-background">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 gradient-overlay">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-script text-5xl md:text-6xl text-primary mb-6">
            Ready to See Your Vision Come to Life?
          </h2>
          <p className="font-serif text-xl text-foreground/80 mb-8 max-w-2xl mx-auto">
            Let's discuss how we can create stunning visuals for your event
          </p>
          <a 
            href="/contact" 
            className="inline-block gradient-primary text-white hover:opacity-90 transition-opacity shadow-dramatic text-lg px-10 py-4 rounded-full font-serif font-semibold"
          >
            Start Planning
          </a>
        </div>
      </section>
    </div>
  );
}
