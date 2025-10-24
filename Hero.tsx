import { Button } from "@/components/ui/button";
import { Shield, Lock, Users } from "lucide-react";
import heroImage from "@/assets/hero-cyber.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Cyber Security Network" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 backdrop-blur-sm border border-primary/20 mb-4">
            <Shield className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">Trusted by 50,000+ learners worldwide</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Master{" "}
            <span className="bg-gradient-accent bg-clip-text text-transparent">
              Cyber Security
            </span>
            <br />
            at Your Own Pace
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From complete beginners to advanced professionals. Learn the essential skills to protect 
            digital assets and build a secure future with our comprehensive courses.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button variant="hero" size="lg">
              Start Learning Free
            </Button>
            <Button variant="outline" size="lg">
              Explore Courses
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-2 text-3xl font-bold text-primary">
                <Users className="w-8 h-8" />
                50K+
              </div>
              <p className="text-sm text-muted-foreground">Active Learners</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-2 text-3xl font-bold text-primary">
                <Shield className="w-8 h-8" />
                100+
              </div>
              <p className="text-sm text-muted-foreground">Expert Courses</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-2 text-3xl font-bold text-primary">
                <Lock className="w-8 h-8" />
                24/7
              </div>
              <p className="text-sm text-muted-foreground">Learning Support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
