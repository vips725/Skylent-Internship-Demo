import { useAuth } from "../context/AuthContext";
import { mockCourses } from "../data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Flame, Clock, PlayCircle, CheckCircle2, TrendingUp, BookOpen, Award } from "lucide-react";
import { Link } from "wouter";

export default function Dashboard() {
  const { user } = useAuth();
  
  const inProgressCourses = mockCourses.filter(c => c.progress > 0 && c.progress < 100);
  const completedCoursesCount = mockCourses.filter(c => c.progress === 100).length;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user?.name.split(" ")[0]}!</h1>
          <p className="text-muted-foreground mt-1">You're making great progress. Keep it up!</p>
        </div>
        
        <div className="flex items-center gap-3 bg-orange-500/10 text-orange-600 dark:text-orange-500 px-4 py-2 rounded-full font-medium">
          <Flame className="w-5 h-5" />
          <span>{user?.streak}-day streak</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-primary/5 border-primary/10 shadow-none">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Courses Completed</p>
                <h3 className="text-3xl font-bold text-primary">{completedCoursesCount}</h3>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <CheckCircle2 className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Hours Studied</p>
                <h3 className="text-3xl font-bold">42.5</h3>
              </div>
              <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
                <Clock className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Certificates</p>
                <h3 className="text-3xl font-bold">{user?.certificatesEarned}</h3>
              </div>
              <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                <Award className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Quizzes Passed</p>
                <h3 className="text-3xl font-bold">14</h3>
              </div>
              <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-500">
                <Target className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Area */}
      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Left Column: Continue Learning */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tight">Continue Learning</h2>
            <Link href="/courses">
              <Button variant="ghost" size="sm" className="text-primary">View All Courses</Button>
            </Link>
          </div>

          <div className="space-y-4">
            {inProgressCourses.map((course) => (
              <Card key={course.id} className="overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
                <div className="flex flex-col sm:flex-row">
                  <div className={`h-32 sm:h-auto sm:w-48 ${course.thumbnailColor} flex items-center justify-center p-6 shrink-0`}>
                    <BookOpen className="w-12 h-12 text-white/80" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-center">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-lg line-clamp-1">{course.title}</h3>
                        <p className="text-sm text-muted-foreground">{course.instructor}</p>
                      </div>
                    </div>
                    
                    <div className="mt-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                    </div>

                    <div className="mt-4 flex justify-end">
                      <Link href={`/courses/${course.id}`}>
                        <Button className="w-full sm:w-auto">
                          <PlayCircle className="w-4 h-4 mr-2" />
                          Resume Course
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Right Column: Weekly Goal & Activity */}
        <div className="space-y-6">
          <Card className="shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-base font-semibold">Weekly Study Goal</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-3xl font-bold text-primary">12</span>
                    <span className="text-muted-foreground ml-1">/ 15 hours</span>
                  </div>
                  <span className="text-sm font-medium text-primary">80%</span>
                </div>
                <Progress value={80} className="h-3" />
                <p className="text-sm text-muted-foreground">You're on track to meet your goal!</p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-base font-semibold">Upcoming Deadlines</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { title: "React State Quiz", date: "Tomorrow, 10:00 AM", type: "Quiz" },
                  { title: "Python Assignment", date: "Friday, 11:59 PM", type: "Assignment" },
                  { title: "Design System Project", date: "Next Monday", type: "Project" }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="w-2 h-2 mt-2 rounded-full bg-primary shrink-0" />
                    <div>
                      <p className="font-medium text-sm">{item.title}</p>
                      <p className="text-xs text-muted-foreground">{item.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}

function Target(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}
