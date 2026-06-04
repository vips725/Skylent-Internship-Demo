import { useRoute, Link, useLocation } from "wouter";
import { mockCourses } from "../data/mockData";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Play, CheckCircle, Menu, BookOpen } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function LessonPlayer() {
  const [match, params] = useRoute("/learn/:courseId/:lessonId");
  const [, setLocation] = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (!match) return null;

  const course = mockCourses.find(c => c.id === params?.courseId);
  if (!course) return <div>Course not found</div>;

  let currentModuleIndex = -1;
  let currentLessonIndex = -1;

  // Find the indices
  course.modules.forEach((mod, mIdx) => {
    mod.lessons.forEach((les, lIdx) => {
      if (les.id === params?.lessonId) {
        currentModuleIndex = mIdx;
        currentLessonIndex = lIdx;
      }
    });
  });

  if (currentModuleIndex === -1 || currentLessonIndex === -1) {
    return <div>Lesson not found</div>;
  }

  const currentModule = course.modules[currentModuleIndex];
  const currentLesson = currentModule.lessons[currentLessonIndex];

  // Navigation Logic
  const hasNext = currentLessonIndex < currentModule.lessons.length - 1 || currentModuleIndex < course.modules.length - 1;
  const hasPrev = currentLessonIndex > 0 || currentModuleIndex > 0;

  const goNext = () => {
    if (currentLessonIndex < currentModule.lessons.length - 1) {
      setLocation(`/learn/${course.id}/${currentModule.lessons[currentLessonIndex + 1].id}`);
    } else if (currentModuleIndex < course.modules.length - 1) {
      setLocation(`/learn/${course.id}/${course.modules[currentModuleIndex + 1].lessons[0].id}`);
    }
  };

  const goPrev = () => {
    if (currentLessonIndex > 0) {
      setLocation(`/learn/${course.id}/${currentModule.lessons[currentLessonIndex - 1].id}`);
    } else if (currentModuleIndex > 0) {
      const prevMod = course.modules[currentModuleIndex - 1];
      setLocation(`/learn/${course.id}/${prevMod.lessons[prevMod.lessons.length - 1].id}`);
    }
  };

  const SidebarContent = () => (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b">
        <h3 className="font-semibold line-clamp-2">{course.title}</h3>
        <p className="text-sm text-muted-foreground mt-1">Course Content</p>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {course.modules.map((mod, mIdx) => (
          <div key={mod.id} className="space-y-2">
            <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wider">
              Module {mIdx + 1}: {mod.title}
            </h4>
            <div className="space-y-1">
              {mod.lessons.map((lesson) => {
                const isActive = lesson.id === currentLesson.id;
                return (
                  <Link key={lesson.id} href={`/learn/${course.id}/${lesson.id}`}>
                    <div className={`p-3 rounded-lg text-sm transition-colors cursor-pointer flex items-start gap-3 ${
                      isActive ? "bg-primary text-primary-foreground" : "hover:bg-muted"
                    }`}>
                      {lesson.completed ? (
                        <CheckCircle className={`w-4 h-4 shrink-0 mt-0.5 ${isActive ? "text-primary-foreground" : "text-green-500"}`} />
                      ) : (
                        <Play className={`w-4 h-4 shrink-0 mt-0.5 ${isActive ? "text-primary-foreground" : "text-muted-foreground"}`} />
                      )}
                      <div>
                        <div className={lesson.completed && !isActive ? "line-through opacity-70" : ""}>{lesson.title}</div>
                        <div className={`text-xs mt-1 ${isActive ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                          {lesson.duration}
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="h-[calc(100vh-theme(spacing.20))] md:h-[calc(100vh-theme(spacing.8))] -mx-6 -my-6 md:-m-10 flex flex-col animate-in fade-in duration-300">
      {/* Top Nav */}
      <div className="h-14 border-b bg-background flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-4">
          <Link href={`/courses/${course.id}`}>
            <Button variant="ghost" size="icon" className="text-muted-foreground hidden md:flex">
              <ChevronLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="text-sm font-medium hidden md:block">
            <span className="text-muted-foreground">{course.title}</span>
            <span className="mx-2 text-muted-foreground">/</span>
            <span>{currentLesson.title}</span>
          </div>
          
          <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm" className="md:hidden">
                <Menu className="w-4 h-4 mr-2" /> Content
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-80">
              <SidebarContent />
            </SheetContent>
          </Sheet>
        </div>
        
        <Button variant="outline" size="sm" className="gap-2">
          <CheckCircle className="w-4 h-4 text-green-500" /> 
          <span className="hidden sm:inline">Mark as complete</span>
        </Button>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Main Player Area */}
        <div className="flex-1 flex flex-col overflow-y-auto bg-muted/20">
          <div className="w-full max-w-5xl mx-auto p-4 md:p-6 lg:p-8 flex-1 flex flex-col">
            {/* Video Placeholder */}
            <div className="w-full aspect-video bg-black rounded-xl overflow-hidden relative shadow-lg group">
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/30 transition-colors">
                <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center cursor-pointer hover:bg-white/30 transition-all hover:scale-105">
                  <Play className="w-10 h-10 text-white fill-white ml-2" />
                </div>
              </div>
              {/* Fake progress bar */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                <div className="h-full bg-primary w-1/3"></div>
              </div>
            </div>

            {/* Lesson Details */}
            <div className="mt-8 flex-1">
              <h1 className="text-3xl font-bold tracking-tight mb-2">{currentLesson.title}</h1>
              <p className="text-muted-foreground">Module {currentModuleIndex + 1}: {currentModule.title}</p>
              
              <div className="mt-8 p-6 bg-card border rounded-xl prose dark:prose-invert max-w-none">
                <h3>Lesson Notes</h3>
                <p>Welcome to {currentLesson.title}. In this lesson, we will cover the core concepts associated with this topic. Please ensure you have completed the prerequisite readings before proceeding.</p>
                <ul>
                  <li>Key concept #1 and why it matters</li>
                  <li>Common pitfalls to avoid</li>
                  <li>Practical application in real-world scenarios</li>
                </ul>
                <p>Don't forget to take the quiz at the end of the module to test your knowledge.</p>
              </div>
            </div>

            {/* Prev/Next Navigation */}
            <div className="mt-8 pt-6 border-t flex items-center justify-between">
              <Button variant="outline" onClick={goPrev} disabled={!hasPrev} className="h-12 px-6">
                <ChevronLeft className="w-4 h-4 mr-2" /> Previous
              </Button>
              <Button onClick={goNext} disabled={!hasNext} className="h-12 px-6">
                Next <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>

        {/* Desktop Sidebar */}
        <div className="w-80 border-l bg-card hidden md:block shrink-0 overflow-hidden">
          <SidebarContent />
        </div>
      </div>
    </div>
  );
}
