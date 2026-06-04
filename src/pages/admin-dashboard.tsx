import { useState } from "react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";
import {
  Users, BookOpen, Award, TrendingUp, DollarSign,
  ArrowUpRight, ArrowDownRight, Activity, Clock, Star, Eye
} from "lucide-react";

const revenueData = [
  { month: "Jan", revenue: 18400, users: 320 },
  { month: "Feb", revenue: 22100, users: 410 },
  { month: "Mar", revenue: 19800, users: 380 },
  { month: "Apr", revenue: 27500, users: 520 },
  { month: "May", revenue: 31200, users: 610 },
  { month: "Jun", revenue: 29800, users: 590 },
  { month: "Jul", revenue: 35400, users: 720 },
];

const coursePopularity = [
  { name: "React & TS", enrollments: 1240 },
  { name: "Python DS", enrollments: 980 },
  { name: "UI/UX", enrollments: 620 },
  { name: "ML PyTorch", enjoyments: 410, enrollments: 410 },
  { name: "Node.js", enrollments: 730 },
  { name: "AWS", enrollments: 1500 },
];

const categoryData = [
  { name: "Web Dev", value: 38, color: "#6366f1" },
  { name: "Data Science", value: 24, color: "#10b981" },
  { name: "Design", value: 16, color: "#f59e0b" },
  { name: "AI/ML", value: 12, color: "#ef4444" },
  { name: "Cloud", value: 10, color: "#3b82f6" },
];

const recentActivity = [
  { user: "Priya Sharma", action: "Enrolled in React & TypeScript Mastery", time: "2m ago", avatar: "PS" },
  { user: "James Carter", action: "Completed Python for Data Science", time: "14m ago", avatar: "JC" },
  { user: "Liu Wei", action: "Earned UI/UX Design Certificate", time: "28m ago", avatar: "LW" },
  { user: "Sofia Reyes", action: "Started Machine Learning with PyTorch", time: "1h ago", avatar: "SR" },
  { user: "Aryan Kapoor", action: "Scored 100% on JavaScript Quiz", time: "2h ago", avatar: "AK" },
  { user: "Emma Watson", action: "Enrolled in AWS Cloud Practitioner", time: "3h ago", avatar: "EW" },
];

const colors = ["#6366f1","#8b5cf6","#a78bfa"];

export default function AdminDashboard() {
  const [period, setPeriod] = useState<"week"|"month"|"year">("month");

  const stats = [
    { label: "Total Users", value: "14,832", change: "+12.4%", up: true, icon: Users, color: "text-indigo-400", bg: "bg-indigo-500/10", border: "border-indigo-500/20" },
    { label: "Active Courses", value: "8", change: "+2 new", up: true, icon: BookOpen, color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
    { label: "Certificates Issued", value: "3,241", change: "+8.1%", up: true, icon: Award, color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" },
    { label: "Avg. Completion Rate", value: "67.3%", change: "-1.2%", up: false, icon: TrendingUp, color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" },
    { label: "Monthly Revenue", value: "$35,400", change: "+18.7%", up: true, icon: DollarSign, color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/20" },
    { label: "Avg. Session Time", value: "42 min", change: "+5 min", up: true, icon: Clock, color: "text-rose-400", bg: "bg-rose-500/10", border: "border-rose-500/20" },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Admin Dashboard</h1>
          <p className="text-slate-400 text-sm mt-0.5">Platform overview and key metrics</p>
        </div>
        <div className="flex items-center gap-1 bg-slate-800 rounded-lg p-1">
          {(["week","month","year"] as const).map(p => (
            <button key={p} onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-all ${period === p ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"}`}>
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        {stats.map((stat, i) => (
          <div key={i} className={`bg-slate-900 border ${stat.border} rounded-xl p-4 md:p-5`}>
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{stat.label}</p>
              <div className={`w-8 h-8 rounded-lg ${stat.bg} flex items-center justify-center`}>
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
              </div>
            </div>
            <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
            <div className="flex items-center gap-1">
              {stat.up ? <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" /> : <ArrowDownRight className="w-3.5 h-3.5 text-red-400" />}
              <span className={`text-xs font-medium ${stat.up ? "text-emerald-400" : "text-red-400"}`}>{stat.change}</span>
              <span className="text-xs text-slate-600">vs last {period}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue Area Chart */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-semibold text-white">Revenue & Enrollments</h3>
              <p className="text-xs text-slate-500 mt-0.5">7-month trend</p>
            </div>
            <Activity className="w-5 h-5 text-slate-600" />
          </div>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="userGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#475569", fontSize: 11 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#475569", fontSize: 11 }} />
                <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: "8px", color: "#e2e8f0" }} />
                <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2} fill="url(#revGrad)" name="Revenue ($)" />
                <Area type="monotone" dataKey="users" stroke="#10b981" strokeWidth={2} fill="url(#userGrad)" name="New Users" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Pie */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="mb-5">
            <h3 className="font-semibold text-white">Enrollment by Category</h3>
            <p className="text-xs text-slate-500 mt-0.5">Current distribution</p>
          </div>
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                  {categoryData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: "8px", color: "#e2e8f0" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 mt-2">
            {categoryData.map((item, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-400">{item.name}</span>
                </div>
                <span className="text-slate-300 font-medium">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Course Popularity + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Course Bar Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-semibold text-white">Course Enrollments</h3>
              <p className="text-xs text-slate-500 mt-0.5">By course title</p>
            </div>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={coursePopularity} layout="vertical" margin={{ left: 0, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: "#475569", fontSize: 10 }} />
                <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 11 }} width={70} />
                <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: "8px", color: "#e2e8f0" }} />
                <Bar dataKey="enrollments" fill="#6366f1" radius={[0, 4, 4, 0]} maxBarSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-white">Live Activity Feed</h3>
              <p className="text-xs text-slate-500 mt-0.5">Real-time platform events</p>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-xs text-emerald-400">Live</span>
            </div>
          </div>
          <div className="space-y-3">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 ${
                  colors[i % colors.length] === "#6366f1" ? "bg-indigo-500" :
                  colors[i % colors.length] === "#8b5cf6" ? "bg-purple-500" : "bg-violet-500"
                }`}>
                  {item.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-slate-300">{item.user}</p>
                  <p className="text-xs text-slate-500 line-clamp-1">{item.action}</p>
                </div>
                <span className="text-xs text-slate-600 shrink-0">{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Rated Courses Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-white">Top Performing Courses</h3>
          <Eye className="w-4 h-4 text-slate-600" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-800">
                <th className="text-left py-2 px-2 text-xs font-medium text-slate-500 uppercase tracking-wider">Course</th>
                <th className="text-left py-2 px-2 text-xs font-medium text-slate-500 uppercase tracking-wider">Category</th>
                <th className="text-right py-2 px-2 text-xs font-medium text-slate-500 uppercase tracking-wider">Enrolled</th>
                <th className="text-right py-2 px-2 text-xs font-medium text-slate-500 uppercase tracking-wider">Rating</th>
                <th className="text-right py-2 px-2 text-xs font-medium text-slate-500 uppercase tracking-wider">Completion</th>
                <th className="text-right py-2 px-2 text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {[
                { title: "AWS Cloud Practitioner", cat: "Cloud", enrolled: "15,000", rating: 4.8, completion: 71, status: "Active" },
                { title: "React & TypeScript Mastery", cat: "Web Dev", enrolled: "12,400", rating: 4.9, completion: 68, status: "Active" },
                { title: "Python for Data Science", cat: "Data Science", enrolled: "9,800", rating: 4.8, completion: 54, status: "Active" },
                { title: "Node.js Backend Architecture", cat: "Backend", enrolled: "7,300", rating: 4.6, completion: 62, status: "Active" },
                { title: "SQL & Database Design", cat: "Backend", enrolled: "8,700", rating: 4.5, completion: 58, status: "Active" },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-3 px-2 text-slate-300 font-medium">{row.title}</td>
                  <td className="py-3 px-2">
                    <span className="text-xs bg-slate-800 text-slate-400 px-2 py-0.5 rounded-md">{row.cat}</span>
                  </td>
                  <td className="py-3 px-2 text-right text-slate-400">{row.enrolled}</td>
                  <td className="py-3 px-2 text-right">
                    <span className="flex items-center justify-end gap-1">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span className="text-slate-300">{row.rating}</span>
                    </span>
                  </td>
                  <td className="py-3 px-2 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${row.completion}%` }} />
                      </div>
                      <span className="text-slate-400 text-xs">{row.completion}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-2 text-right">
                    <span className="text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full">{row.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
