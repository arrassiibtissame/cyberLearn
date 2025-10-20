import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Shield, Target, Users, Award } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Shield,
      title: "Security First",
      description: "We prioritize the safety and privacy of our learners above all else.",
    },
    {
      icon: Target,
      title: "Excellence",
      description: "Delivering high-quality, industry-relevant content that drives results.",
    },
    {
      icon: Users,
      title: "Community",
      description: "Building a supportive environment where learners grow together.",
    },
    {
      icon: Award,
      title: "Recognition",
      description: "Providing certifications that are valued by employers worldwide.",
    },
  ];

  const team = [
    {
      name: "Dr. Sarah Johnson",
      role: "Chief Security Officer",
      bio: "15+ years in cybersecurity, OSCP certified",
    },
    {
      name: "Michael Chen",
      role: "Head of Curriculum",
      bio: "Former security consultant at Fortune 500 companies",
    },
    {
      name: "Emily Rodriguez",
      role: "Lead Instructor",
      bio: "Certified ethical hacker with 10+ years teaching experience",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-24">
        <div className="max-w-6xl mx-auto space-y-20">
          {/* Header */}
          <div className="text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold">
              About <span className="bg-gradient-accent bg-clip-text text-transparent">CyberLearn</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We're on a mission to make cyber security education accessible to everyone, 
              from curious kids to seasoned professionals.
            </p>
          </div>

          {/* Mission */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-center">Our Mission</h2>
            <Card className="p-8 md:p-12 bg-gradient-card border-border text-center">
              <p className="text-lg leading-relaxed">
                In an increasingly digital world, cyber security knowledge is no longer optional—it's essential. 
                CyberLearn was founded with the vision of democratizing cyber security education, providing 
                world-class training that's accessible, engaging, and practical for learners of all ages and 
                skill levels.
              </p>
            </Card>
          </div>

          {/* Values */}
          <div className="space-y-12">
            <h2 className="text-3xl font-bold text-center">Our Values</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <Card
                    key={index}
                    className="p-6 bg-gradient-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-glow"
                  >
                    <div className="space-y-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold">{value.title}</h3>
                      <p className="text-muted-foreground">{value.description}</p>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Team */}
          <div className="space-y-12">
            <h2 className="text-3xl font-bold text-center">Meet Our Team</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <Card
                  key={index}
                  className="p-6 bg-gradient-card border-border text-center space-y-4"
                >
                  <div className="w-24 h-24 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="w-12 h-12 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{member.name}</h3>
                    <p className="text-primary">{member.role}</p>
                  </div>
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6">
            <Card className="p-6 bg-gradient-card border-border text-center">
              <div className="text-4xl font-bold text-primary mb-2">50K+</div>
              <div className="text-sm text-muted-foreground">Active Learners</div>
            </Card>
            <Card className="p-6 bg-gradient-card border-border text-center">
              <div className="text-4xl font-bold text-primary mb-2">100+</div>
              <div className="text-sm text-muted-foreground">Expert Courses</div>
            </Card>
            <Card className="p-6 bg-gradient-card border-border text-center">
              <div className="text-4xl font-bold text-primary mb-2">95%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </Card>
            <Card className="p-6 bg-gradient-card border-border text-center">
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Support</div>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;