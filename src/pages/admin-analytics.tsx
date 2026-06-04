import {
  LineChart, Line, BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { TrendingUp, Users, Clock, Award } from "lucide-react";

const dailyActive = [
  { day: "Mon", users: 820, sessions: 1240 },
  { day: "Tue", users: 1032, sessions: 1650 },
  { day: "Wed", users: 890, sessions: 1380 },
  { day: "Thu", users: 1150, sessions: 1820 },
  { day: "Fri", users: 980, sessions: 1560 },
  { day: "Sat", users: 760, sessions: 1100 },
  { day: "Sun", users: 640, sessions: 940 },
];

const retentionData = [
  { week: "W1", rate: 100 },
  { week: "W2", rate: 72 },
  { week: "W3", rate: 61 },
  { week: "W4", rate: 54 },
  { week: "W5", rate: 48 },
  { week: "W6", rate: 44 },
  { week: "W7", rate: 41 },
  { week: "W8", rate: 39 },
];

const completionByCategory = [
  { category: "Web Dev", rate: 74 },
  { category: "Data Science", rate: 61 },
  { category: "Design", rate: 68 },
  { category: "AI/ML", rate: 52 },
  { category: "Cloud", rate: 71 },
  { category: "Backend", rate: 65 },
];

const quizScores = [
  { quiz: "JS Fundamentals", avg: 76, passed: 84 },
  { quiz: "CSS Layout", avg: 82, passed: 91 },
  { quiz: "React Hooks", avg: 68, passed: 73 },
  { quiz: "Python DS", avg: 71, passed: 79 },
  { quiz: "Git & VCS", avg: 88, passed: 95 },
];

export default function AdminAnalytics() {
  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="text-2xl font-bold text-white">Analytics</h1>
        <p className="text-slate-400 text-sm mt-0.5">Deep insights into platform performance</p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Avg Daily Active Users", value: "893", change: "+14.2%", icon: Users, color: "text-indigo-400" },
          { label: "Avg Session Duration", value: "38 min", change: "+6 min", icon: Clock, color: "text-emerald-400" },
          { label: "Course Completion Rate", value: "67.3%", change: "+2.1%", icon: TrendingUp, color: "text-amber-400" },
          { label: "Certificates / Week", value: "142", change: "+22%", icon: Award, color: "text-purple-400" },
        ].map((k, i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-slate-500">{k.label}</p>
              <k.icon className={`w-4 h-4 ${k.color}`} />
            </div>
            <p className="text-2xl font-bold text-white mb-1">{k.value}</p>
            <p className="text-xs text-emerald-400 font-medium">{k.change} vs last week</p>
          </div>
        ))}
      </div>

      {/* Daily Active Users */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
        <h3 className="font-semibold text-white mb-1">Daily Active Users & Sessions</h3>
        <p className="text-xs text-slate-500 mb-5">This week's platform traffic</p>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={dailyActive}>
              <defs>
                <linearGradient id="userG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="sessG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#475569", fontSize: 11 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#475569", fontSize: 11 }} />
              <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: "8px", color: "#e2e8f0" }} />
              <Legend formatter={(v) => <span style={{ color: "#94a3b8", fontSize: 12 }}>{v}</span>} />
              <Area type="monotone" dataKey="users" name="Active Users" stroke="#6366f1" strokeWidth={2} fill="url(#userG)" />
              <Area type="monotone" dataKey="sessions" name="Sessions" stroke="#10b981" strokeWidth={2} fill="url(#sessG)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Two charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Retention Curve */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <h3 className="font-semibold text-white mb-1">User Retention Curve</h3>
          <p className="text-xs text-slate-500 mb-5">% of users still active after N weeks</p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={retentionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: "#475569", fontSize: 11 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#475569", fontSize: 11 }} domain={[0, 100]} />
                <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: "8px", color: "#e2e8f0" }} formatter={(v) => [`${v}%`, "Retention"]} />
                <Line type="monotone" dataKey="rate" stroke="#f59e0b" strokeWidth={2.5} dot={{ fill: "#f59e0b", r: 3 }} name="Retention %" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Completion by Category */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <h3 className="font-semibold text-white mb-1">Completion Rate by Category</h3>
          <p className="text-xs text-slate-500 mb-5">Average across enrolled users</p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={completionByCategory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="category" axisLine={false} tickLine={false} tick={{ fill: "#475569", fontSize: 10 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#475569", fontSize: 11 }} domain={[0, 100]} />
                <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: "8px", color: "#e2e8f0" }} formatter={(v) => [`${v}%`, "Completion"]} />
                <Bar dataKey="rate" name="Completion %" fill="#6366f1" radius={[3, 3, 0, 0]} maxBarSize={36} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Quiz Performance Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
        <h3 className="font-semibold text-white mb-1">Quiz Performance Overview</h3>
        <p className="text-xs text-slate-500 mb-5">Average scores and pass rates across all active quizzes</p>
        <div className="space-y-3">
          {quizScores.map((q, i) => (
            <div key={i} className="flex items-center gap-4">
              <p className="text-sm text-slate-400 w-36 shrink-0">{q.quiz}</p>
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${q.avg}%` }} />
                  </div>
                  <span className="text-xs text-slate-400 w-14 text-right">Avg: {q.avg}%</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${q.passed}%` }} />
                  </div>
                  <span className="text-xs text-slate-400 w-14 text-right">Pass: {q.passed}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
