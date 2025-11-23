import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { Card } from "@/components/ui/card";
import { BarChart3, Calendar, Bell, Palette } from "lucide-react";

const Index = () => {
  const highlights = [
    {
      icon: Calendar,
      title: "Smart Scheduling",
      description: "Intelligent task prioritization and deadline management.",
    },
    {
      icon: Bell,
      title: "Real-time Updates",
      description: "Stay notified with instant updates on task changes.",
    },
    {
      icon: BarChart3,
      title: "Progress Tracking",
      description: "Visualize your productivity with detailed analytics.",
    },
    {
      icon: Palette,
      title: "Customizable",
      description: "Tailor the experience to match your workflow perfectly.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      
      {/* Highlights Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-background to-secondary/20">
        <div className="container mx-auto">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">
              Everything You Need to Stay{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Organized
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Powerful features wrapped in a simple, intuitive interface
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item, index) => (
              <Card 
                key={index}
                className="p-6 space-y-4 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300 border-border/50 bg-card/80 backdrop-blur-sm animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border/50 bg-secondary/20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            © 2024 TaskFlow. Built with ❤️ for productivity enthusiasts.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
