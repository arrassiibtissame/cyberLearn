import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Baby, Briefcase, Code2, ArrowRight } from "lucide-react";

const paths = [
  {
    icon: Baby,
    title: "For Kids",
    description: "Fun, interactive lessons teaching digital safety and basic security concepts through games and stories.",
    features: ["Age-appropriate content", "Gamified learning", "Parental dashboard", "Safe browsing basics"],
    color: "text-cyber-green",
  },
  {
    icon: Briefcase,
    title: "For Adults",
    description: "Practical security knowledge for everyday digital life, from password management to identifying threats.",
    features: ["Real-world scenarios", "Privacy protection", "Identity security", "Workplace security"],
    color: "text-primary",
  },
  {
    icon: Code2,
    title: "For Engineers",
    description: "Advanced technical training in penetration testing, secure coding, and enterprise security architecture.",
    features: ["Hands-on labs", "Industry certifications", "Advanced techniques", "Career advancement"],
    color: "text-tech-purple",
  },
];

const LearningPaths = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            Choose Your Learning Path
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Tailored curriculum designed for every skill level and learning goal
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {paths.map((path, index) => {
            const Icon = path.icon;
            return (
              <Card
                key={index}
                className="p-8 bg-gradient-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-glow group"
              >
                <div className="space-y-6">
                  <div className={`w-16 h-16 rounded-lg bg-card flex items-center justify-center ${path.color} group-hover:animate-glow-pulse`}>
                    <Icon className="w-8 h-8" />
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold">{path.title}</h3>
                    <p className="text-muted-foreground">{path.description}</p>
                  </div>

                  <ul className="space-y-2">
                    {path.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
                    Get Started
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LearningPaths;
