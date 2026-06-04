import { useRoute, Link, useLocation } from "wouter";
import { mockCourses } from "../data/mockData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Star, Users, Clock, ChevronLeft, PlayCircle, CheckCircle, Lock } from "lucide-react";

export default function CourseDetail() {
  const [match, params] = useRoute("/courses/:id");
  const [, setLocation] = useLocation();
  
  if (!match) return null;
  
  const course = mockCourses.find(c => c.id === params?.id);
  
  if (!course) {
    return <div className="p-8 text-center">Course not found</div>;
  }

  const isEnrolled = course.progress > 0 || course.id === "c3"; // Just for mock demo purposes, let's treat some as enrolled

  const handleEnrollOrContinue = () => {
    if (course.modules.length > 0 && course.modules[0].lessons.length > 0) {
      setLocation(`/learn/${course.id}/${course.modules[0].lessons[0].id}`);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500 pb-12">
      {/* Top Breadcrumb & Header */}
      <div>
        <Link href="/courses">
          <Button variant="ghost" size="sm" className="mb-4 text-muted-foreground -ml-2">
            <ChevronLeft className="w-4 h-4 mr-1" /> Back to Catalog
          </Button>
        </Link>
        
        <div className="grid md:grid-cols-3 gap-8 items-start">
          {/* Main Info */}
          <div className="md:col-span-2 space-y-6">
            <div className="flex gap-2 mb-3">
              <Badge>{course.category}</Badge>
              {course.progress > 0 && <Badge variant="secondary">In Progress</Badge>}
            </div>
            
            <h1 className="text-4xl font-bold tracking-tight">{course.title}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {course.description}
            </p>

            <div className="flex flex-wrap items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary text-xs">
                  {course.instructor.charAt(0)}
                </div>
                <span className="font-medium">{course.instructor}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="font-medium">{course.rating}</span>
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Users className="w-4 h-4" />
                <span>{course.enrolled.toLocaleString()} enrolled</span>
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>{course.duration} total</span>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="text-xl font-semibold mb-4">What you'll learn</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {course.skills.map((skill, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="text-xl font-semibold mb-4">Syllabus</h3>
              {course.modules.length > 0 ? (
                <Accordion type="single" collapsible className="w-full" defaultValue="m1">
                  {course.modules.map((mod, index) => (
                    <AccordionItem key={mod.id} value={mod.id}>
                      <AccordionTrigger className="hover:no-underline hover:bg-muted/50 px-4 rounded-md">
                        <div className="flex flex-col items-start text-left">
                          <span className="font-semibold">Module {index + 1}: {mod.title}</span>
                          <span className="text-sm text-muted-foreground font-normal mt-1">
                            {mod.lessons.length} lessons
                          </span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pt-4 pb-2 px-4 space-y-2">
                        {mod.lessons.map((lesson, lIndex) => (
                          <div key={lesson.id} className="flex items-center justify-between py-2 border-b last:border-0 border-border/50">
                            <div className="flex items-center gap-3">
                              {lesson.completed ? (
                                <CheckCircle className="w-4 h-4 text-green-500" />
                              ) : (
                                <PlayCircle className="w-4 h-4 text-muted-foreground" />
                              )}
                              <span className={lesson.completed ? "text-muted-foreground line-through" : ""}>
                                {index + 1}.{lIndex + 1} {lesson.title}
                              </span>
                            </div>
                            <span className="text-sm text-muted-foreground">{lesson.duration}</span>
                          </div>
                        ))}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              ) : (
                <div className="bg-muted/30 border border-dashed rounded-lg p-6 text-center text-muted-foreground">
                  Syllabus content is being updated for this course.
                </div>
              )}
            </div>

            <Separator />

            <div>
              <h3 className="text-xl font-semibold mb-4">Instructor</h3>
              <div className="bg-card border rounded-lg p-6 flex gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center font-bold text-xl text-primary shrink-0">
                  {course.instructor.charAt(0)}
                </div>
                <div>
                  <h4 className="font-semibold text-lg">{course.instructor}</h4>
                  <p className="text-muted-foreground mt-2">{course.instructorBio}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="md:sticky md:top-24 space-y-6">
            <div className="bg-card border rounded-xl overflow-hidden shadow-sm">
              <div className={`h-40 w-full ${course.thumbnailColor} flex items-center justify-center`}>
                <PlayCircle className="w-16 h-16 text-white/80" />
              </div>
              <div className="p-6">
                <div className="text-2xl font-bold mb-4">Free Demo</div>
                
                <Button className="w-full h-12 text-base mb-3" onClick={handleEnrollOrContinue}>
                  {course.progress > 0 ? "Continue Learning" : "Enroll Now"}
                </Button>
                
                <p className="text-xs text-center text-muted-foreground mb-6">
                  Includes lifetime access and certificate of completion.
                </p>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Course type</span>
                    <span className="font-medium">100% Online</span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Skill level</span>
                    <span className="font-medium">Beginner to Advanced</span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Language</span>
                    <span className="font-medium">English</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
