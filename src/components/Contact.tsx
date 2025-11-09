import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, MapPin, Phone, Loader2 } from "lucide-react"; // ⬅️ Added spinner icon

const Contact = () => {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xwprvqqp", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        form.reset(); // ✅ clears the form
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
      // ⏱️ Automatically clear status after 5s
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section
      id="contact"
      className="py-12 md:py-20 px-4 bg-gradient-to-b from-card to-secondary/30"
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 md:mb-12 text-center text-foreground">
          Get In Touch
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Left: Info */}
          <div className="space-y-4 md:space-y-6">
            <p className="text-base sm:text-lg text-muted-foreground">
              I'm always open to discussing new projects, creative ideas, or
              opportunities to be part of your vision.
            </p>

            <div className="space-y-3 md:space-y-4">
              <Card className="p-3 md:p-4 flex items-center gap-3 border-border hover:shadow-smooth-md transition-shadow">
                <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs md:text-sm text-muted-foreground">Email</p>
                  <p className="font-medium text-foreground text-sm md:text-base truncate">
                    rahullsharma.online@gmail.com
                  </p>
                </div>
              </Card>

              <Card className="p-3 md:p-4 flex items-center gap-3 border-border hover:shadow-smooth-md transition-shadow">
                <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs md:text-sm text-muted-foreground">Phone</p>
                  <p className="font-medium text-foreground text-sm md:text-base">
                    +91 840485 6253
                  </p>
                </div>
              </Card>

              <Card className="p-3 md:p-4 flex items-center gap-3 border-border hover:shadow-smooth-md transition-shadow">
                <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs md:text-sm text-muted-foreground">Location</p>
                  <p className="font-medium text-foreground text-sm md:text-base">
                    Kolkata, India
                  </p>
                </div>
              </Card>
            </div>
          </div>

          {/* Right: Form */}
          <Card className="p-4 md:p-6 border-border">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full px-3 md:px-4 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary transition-shadow text-sm md:text-base"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full px-3 md:px-4 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary transition-shadow text-sm md:text-base"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={4}
                  required
                  className="w-full px-3 md:px-4 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary transition-shadow resize-none text-sm md:text-base"
                  placeholder="Your message..."
                />
              </div>

              <Button
                type="submit"
                className="w-full flex items-center justify-center"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Send Message"
                )}
              </Button>

              {status === "success" && (
                <p className="text-green-600 text-center text-sm md:text-base mt-2">
                  ✅ Message sent successfully! I’ll get back to you soon.
                </p>
              )}
              {status === "error" && (
                <p className="text-red-600 text-center text-sm md:text-base mt-2">
                  ❌ Something went wrong. Please try again later.
                </p>
              )}
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
