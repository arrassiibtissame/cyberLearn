import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-card border border-primary/20 p-12 md:p-16">
          {/* Decorative Elements */}
          <div className="absolute inset-0 bg-gradient-accent opacity-10" />
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-cyber-blue/20 rounded-full blur-3xl" />

          <div className="relative z-10 text-center space-y-6 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold">
              Ready to Start Your Cyber Security Journey?
            </h2>
            <p className="text-xl text-muted-foreground">
              Join thousands of learners building a safer digital future. Start learning today with our free introductory courses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Button variant="hero" size="lg">
                Get Started Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button variant="outline" size="lg">
                View All Courses
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
