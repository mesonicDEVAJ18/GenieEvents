import { useState } from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name must be less than 100 characters"),
  email: z.string().trim().email("Invalid email address").max(255, "Email must be less than 255 characters"),
  phone: z.string().trim().min(10, "Phone number must be at least 10 digits").max(15, "Phone number must be less than 15 digits"),
  message: z.string().trim().min(1, "Message is required").max(1000, "Message must be less than 1000 characters"),
});

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      contactSchema.parse(formData);
      
      toast({
        title: "Message Sent!",
        description: "We'll get back to you within 24 hours.",
      });
      
      setFormData({ name: "", email: "", phone: "", message: "" });
      setErrors({});
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0].toString()] = err.message;
          }
        });
        setErrors(newErrors);
      }
    }
  };

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-20 gradient-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h1 className="font-script text-6xl md:text-7xl mb-6">
            Let's Connect
          </h1>
          <p className="font-serif text-xl md:text-2xl max-w-3xl mx-auto">
            Ready to turn your vision into reality? Reach out and let's create something extraordinary together
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div className="glass-card rounded-2xl p-10 shadow-elevated animate-fade-up">
              <h2 className="font-serif text-3xl font-bold text-gradient mb-8">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block font-serif text-lg text-foreground mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-6 py-3 rounded-xl border ${errors.name ? 'border-destructive' : 'border-border'} bg-background/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary font-serif`}
                    placeholder="Enter your full name"
                  />
                  {errors.name && <p className="text-destructive text-sm mt-1 font-serif">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block font-serif text-lg text-foreground mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-6 py-3 rounded-xl border ${errors.email ? 'border-destructive' : 'border-border'} bg-background/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary font-serif`}
                    placeholder="your.email@example.com"
                  />
                  {errors.email && <p className="text-destructive text-sm mt-1 font-serif">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="phone" className="block font-serif text-lg text-foreground mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-6 py-3 rounded-xl border ${errors.phone ? 'border-destructive' : 'border-border'} bg-background/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary font-serif`}
                    placeholder="+91 98765 43210"
                  />
                  {errors.phone && <p className="text-destructive text-sm mt-1 font-serif">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="block font-serif text-lg text-foreground mb-2">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className={`w-full px-6 py-3 rounded-xl border ${errors.message ? 'border-destructive' : 'border-border'} bg-background/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary font-serif resize-none`}
                    placeholder="Tell us about your event..."
                  />
                  {errors.message && <p className="text-destructive text-sm mt-1 font-serif">{errors.message}</p>}
                </div>

                <Button
                  type="submit"
                  className="w-full gradient-primary text-white hover:opacity-90 transition-opacity shadow-elevated text-lg py-6 rounded-xl font-serif font-semibold"
                >
                  <Send className="mr-2 w-5 h-5" />
                  Send Message
                </Button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8 animate-fade-up" style={{ animationDelay: "0.2s" }}>
              <div className="glass-card rounded-2xl p-8 shadow-soft">
                <h2 className="font-serif text-3xl font-bold text-gradient mb-8">
                  Contact Information
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-primary mb-1">
                        Phone
                      </h3>
                      <p className="font-serif text-foreground/70">+91 98765 43210</p>
                      <p className="font-serif text-foreground/70">+91 98765 43211</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-primary mb-1">
                        Email
                      </h3>
                      <p className="font-serif text-foreground/70">info@moments.in</p>
                      <p className="font-serif text-foreground/70">events@moments.in</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-primary mb-1">
                        Office
                      </h3>
                      <p className="font-serif text-foreground/70">
                        123 Event Plaza,<br />
                        Connaught Place,<br />
                        New Delhi - 110001, India
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-8 shadow-soft">
                <h3 className="font-serif text-2xl font-bold text-primary mb-4">
                  Office Hours
                </h3>
                <div className="space-y-2 font-serif text-foreground/70">
                  <p>Monday - Friday: 9:00 AM - 7:00 PM</p>
                  <p>Saturday: 10:00 AM - 5:00 PM</p>
                  <p>Sunday: By Appointment</p>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-8 shadow-soft">
                <h3 className="font-serif text-2xl font-bold text-primary mb-4">
                  24/7 Emergency Support
                </h3>
                <p className="font-serif text-foreground/70 mb-2">
                  For urgent event-related matters
                </p>
                <p className="font-serif text-lg font-semibold text-primary">
                  +91 98765 99999
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
