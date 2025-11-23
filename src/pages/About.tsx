import Navbar from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Zap, Shield, Users, Sparkles } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized for performance with minimal overhead. Built to be lightweight and responsive.",
    },
    {
      icon: Shield,
      title: "Secure by Default",
      description: "Your data is protected with industry-standard security practices and encryption.",
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Work together seamlessly with real-time updates and shared workspaces.",
    },
    {
      icon: Sparkles,
      title: "Beautiful Design",
      description: "A carefully crafted interface that's both powerful and pleasant to use.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-secondary/20 to-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-6 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              About TaskFlow
            </span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            A modern task management solution designed for teams who value simplicity, 
            speed, and beautiful design. Built with cutting-edge technologies for optimal 
            performance on Azure and any cloud platform.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-16">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="p-6 space-y-4 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 animate-slide-up border-border/50 bg-card/80 backdrop-blur-sm"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
                <feature.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>

        {/* Technology Section */}
        <div className="max-w-4xl mx-auto space-y-8">
          <Card className="p-8 border-border/50 bg-card/80 backdrop-blur-sm">
            <h2 className="text-3xl font-bold mb-6">Built for the Cloud</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                TaskFlow is engineered to be lightweight and efficient, making it perfect for 
                deployment on Azure, AWS, or any modern cloud platform. The entire application 
                is optimized for fast loading times and minimal resource usage.
              </p>
              <p>
                Built with React, TypeScript, and Tailwind CSS, this application follows modern 
                web standards and best practices. The responsive design ensures a great experience 
                on any device, from mobile phones to desktop workstations.
              </p>
              <p>
                With its modular architecture and clean codebase, TaskFlow is easy to customize, 
                extend, and scale according to your needs. Whether you're managing personal tasks 
                or coordinating a large team, TaskFlow adapts to your workflow.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;
