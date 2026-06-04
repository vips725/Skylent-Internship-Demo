import { mockProgressData, mockSkillsData } from "../data/mockData";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  PieChart, Pie, Cell
} from "recharts";
import { Trophy, Award, Flame, Target, Star, ShieldCheck } from "lucide-react";
import { useTheme } from "next-themes";

export default function Progress() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const barColor = isDark ? "#8b5cf6" : "#7c3aed"; // primary
  const radarColor = isDark ? "#10b981" : "#059669"; // emerald
  
  const courseStatusData = [
    { name: "Completed", value: 3, color: "#10b981" },
    { name: "In Progress", value: 4, color: "#3b82f6" },
    { name: "Not Started", value: 1, color: "#94a3b8" }
  ];

  const badges = [
    { title: "Fast Learner", description: "Complete a course in half the estimated time", icon: Flame, unlocked: true, color: "text-orange-500", bg: "bg-orange-500/10" },
    { title: "Quiz Master", description: "Score 100% on 5 quizzes", icon: Target, unlocked: true, color: "text-purple-500", bg: "bg-purple-500/10" },
    { title: "Night Owl", description: "Study for 10 hours between 10PM and 4AM", icon: Star, unlocked: true, color: "text-yellow-500", bg: "bg-yellow-500/10" },
    { title: "Polyglot", description: "Complete courses in 3 different categories", icon: Trophy, unlocked: true, color: "text-blue-500", bg: "bg-blue-500/10" },
    { title: "Consistency King", description: "Achieve a 30-day streak", icon: ShieldCheck, unlocked: false, color: "text-muted-foreground", bg: "bg-muted" },
    { title: "Subject Matter Expert", description: "Complete all courses in a category", icon: Award, unlocked: false, color: "text-muted-foreground", bg: "bg-muted" }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">My Progress</h1>
        <p className="text-muted-foreground">Track your learning journey and view your achievements.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Study Hours Chart */}
        <Card className="lg:col-span-2 shadow-sm">
          <CardHeader>
            <CardTitle>Weekly Study Hours</CardTitle>
            <CardDescription>Your learning activity over the last 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mockProgressData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#333" : "#e5e7eb"} />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: isDark ? "#9ca3af" : "#6b7280" }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: isDark ? "#9ca3af" : "#6b7280" }} />
                  <RechartsTooltip 
                    cursor={{ fill: isDark ? "#333" : "#f3f4f6" }}
                    contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
                  />
                  <Bar dataKey="hours" fill={barColor} radius={[4, 4, 0, 0]} maxBarSize={50} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Course Completion Donut */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Course Status</CardTitle>
            <CardDescription>Overview of your enrollments</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <div className="h-56 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={courseStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {courseStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none flex-col">
                <span className="text-3xl font-bold">8</span>
                <span className="text-xs text-muted-foreground uppercase tracking-wider">Courses</span>
              </div>
            </div>
            
            <div className="w-full space-y-2 mt-4">
              {courseStatusData.map((item, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-muted-foreground">{item.name}</span>
                  </div>
                  <span className="font-medium">{item.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Skills Radar */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Skill Proficiency</CardTitle>
            <CardDescription>Based on completed courses and quizzes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={mockSkillsData}>
                  <PolarGrid stroke={isDark ? "#333" : "#e5e7eb"} />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: isDark ? "#9ca3af" : "#6b7280", fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                  <Radar name="Skills" dataKey="A" stroke={radarColor} fill={radarColor} fillOpacity={0.4} />
                  <RechartsTooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Badges Gallery */}
        <Card className="lg:col-span-2 shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Achievements</CardTitle>
                <CardDescription>Badges earned from milestones</CardDescription>
              </div>
              <div className="text-sm font-medium bg-primary/10 text-primary px-3 py-1 rounded-full">
                4 / 6 Unlocked
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {badges.map((badge, i) => (
                <div key={i} className={`flex items-start gap-3 p-4 rounded-xl border transition-colors ${
                  badge.unlocked ? "bg-card border-border hover:border-primary/30" : "bg-muted/30 border-dashed opacity-60"
                }`}>
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${badge.bg}`}>
                    <badge.icon className={`w-6 h-6 ${badge.color}`} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm mb-1">{badge.title}</h4>
                    <p className="text-xs text-muted-foreground">{badge.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
