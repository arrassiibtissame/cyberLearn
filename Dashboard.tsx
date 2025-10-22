import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Award, BookOpen, Clock, TrendingUp, Target } from "lucide-react";

const Dashboard = () => {
  const enrolledCourses = [
    {
      title: "Cyber Security Fundamentals",
      progress: 65,
      totalLessons: 24,
      completedLessons: 16,
      nextLesson: "Password Management Best Practices",
    },
    {
      title: "Advanced Penetration Testing",
      progress: 30,
      totalLessons: 61,
      completedLessons: 18,
      nextLesson: "Network Reconnaissance Techniques",
    },
  ];

  const achievements = [
    { title: "First Course", icon: Award, earned: true },
    { title: "5 Courses", icon: BookOpen, earned: true },
    { title: "100 Hours", icon: Clock, earned: false },
    { title: "Perfect Score", icon: Target, earned: false },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-24">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Header */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">
              Welcome Back, <span className="bg-gradient-accent bg-clip-text text-transparent">Student</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Continue your learning journey
            </p>
          </div>

          {/* Stats Overview */}
          <div className="grid md:grid-cols-4 gap-6">
            <Card className="p-6 bg-gradient-card border-border">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Courses</span>
                  <BookOpen className="w-5 h-5 text-primary" />
                </div>
                <div className="text-3xl font-bold">2</div>
              </div>
            </Card>
            <Card className="p-6 bg-gradient-card border-border">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Hours Learned</span>
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div className="text-3xl font-bold">48</div>
              </div>
            </Card>
            <Card className="p-6 bg-gradient-card border-border">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Achievements</span>
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <div className="text-3xl font-bold">2</div>
              </div>
            </Card>
            <Card className="p-6 bg-gradient-card border-border">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Streak</span>
                  <TrendingUp className="w-5 h-5 text-primary" />
                </div>
                <div className="text-3xl font-bold">7 days</div>
              </div>
            </Card>
          </div>

          {/* Enrolled Courses */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">My Courses</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {enrolledCourses.map((course, index) => (
                <Card key={index} className="p-6 bg-gradient-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-glow">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold">{course.title}</h3>
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>{course.completedLessons} of {course.totalLessons} lessons</span>
                        <span>{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">Next lesson:</p>
                      <p className="font-medium">{course.nextLesson}</p>
                    </div>
                    <Button className="w-full" variant="outline">
                      Continue Learning
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Achievements</h2>
            <div className="grid md:grid-cols-4 gap-6">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon;
                return (
                  <Card
                    key={index}
                    className={`p-6 bg-gradient-card border-border text-center space-y-3 ${
                      achievement.earned ? "border-primary/50" : "opacity-50"
                    }`}
                  >
                    <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center ${
                      achievement.earned ? "bg-primary/20" : "bg-muted"
                    }`}>
                      <Icon className={`w-8 h-8 ${achievement.earned ? "text-primary" : "text-muted-foreground"}`} />
                    </div>
                    <h3 className="font-bold">{achievement.title}</h3>
                    {achievement.earned && <Badge variant="secondary">Earned</Badge>}
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;