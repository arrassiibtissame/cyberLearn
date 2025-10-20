import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Clock, Users, Award, CheckCircle, PlayCircle, FileText, Target } from "lucide-react";
import { useParams, Link } from "react-router-dom";

import engineersImage from "@/assets/course-engineers.jpg";

const CourseDetail = () => {
  const { id } = useParams();

  const course = {
    title: "Advanced Penetration Testing",
    level: "Advanced",
    duration: "12 weeks",
    students: "1,234",
    rating: "4.9",
    price: "$199",
    image: engineersImage,
    description: "Master ethical hacking and security testing techniques with hands-on labs and real-world scenarios.",
    instructor: "Dr. Sarah Johnson",
    instructorBio: "15+ years in cybersecurity, OSCP certified",
  };

  const modules = [
    { title: "Introduction to Penetration Testing", lessons: 8, duration: "2 hours" },
    { title: "Network Reconnaissance", lessons: 12, duration: "3 hours" },
    { title: "Vulnerability Assessment", lessons: 10, duration: "2.5 hours" },
    { title: "Exploitation Techniques", lessons: 15, duration: "4 hours" },
    { title: "Post-Exploitation", lessons: 10, duration: "3 hours" },
    { title: "Reporting and Documentation", lessons: 6, duration: "1.5 hours" },
  ];

  const skills = [
    "Network security testing",
    "Web application security",
    "Exploit development",
    "Privilege escalation",
    "Security reporting",
    "OWASP Top 10",
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-24">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Course Header */}
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="space-y-4">
                <Link to="/courses" className="text-primary hover:underline text-sm">
                  ← Back to Courses
                </Link>
                <h1 className="text-4xl md:text-5xl font-bold">{course.title}</h1>
                <p className="text-xl text-muted-foreground">{course.description}</p>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-primary" />
                  <span>{course.rating} Rating</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  <span>{course.students} Students</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <span>{course.duration}</span>
                </div>
                <Badge variant="secondary">{course.level}</Badge>
              </div>

              <div className="relative h-[400px] rounded-lg overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-hero flex items-center justify-center">
                  <Button size="lg" className="gap-2">
                    <PlayCircle className="w-5 h-5" />
                    Preview Course
                  </Button>
                </div>
              </div>
            </div>

            {/* Enrollment Card */}
            <div className="lg:col-span-1">
              <Card className="p-6 bg-gradient-card border-border sticky top-24 space-y-6">
                <div className="text-center space-y-2">
                  <div className="text-4xl font-bold text-primary">{course.price}</div>
                  <p className="text-sm text-muted-foreground">One-time payment</p>
                </div>

                <Button className="w-full" size="lg" variant="hero">
                  Enroll Now
                </Button>

                <div className="space-y-3">
                  <h3 className="font-bold">This course includes:</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      <span>61 video lessons</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      <span>Hands-on lab access</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      <span>Downloadable resources</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      <span>Certificate of completion</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      <span>Lifetime access</span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Course Content Tabs */}
          <Tabs defaultValue="curriculum" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
              <TabsTrigger value="skills">Skills</TabsTrigger>
              <TabsTrigger value="instructor">Instructor</TabsTrigger>
            </TabsList>

            <TabsContent value="curriculum" className="space-y-4 mt-6">
              {modules.map((module, index) => (
                <Card key={index} className="p-6 bg-gradient-card border-border hover:border-primary/50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold flex items-center gap-2">
                        <FileText className="w-5 h-5 text-primary" />
                        Module {index + 1}: {module.title}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{module.lessons} lessons</span>
                        <span>•</span>
                        <span>{module.duration}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="skills" className="space-y-4 mt-6">
              <Card className="p-6 bg-gradient-card border-border">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" />
                  What You'll Learn
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {skills.map((skill, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="instructor" className="space-y-4 mt-6">
              <Card className="p-6 bg-gradient-card border-border">
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold">{course.instructor}</h3>
                  <p className="text-muted-foreground">{course.instructorBio}</p>
                  <div className="flex items-center gap-6 text-sm">
                    <div className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-primary" />
                      <span>4.9 Instructor Rating</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-primary" />
                      <span>15,234 Students</span>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CourseDetail;