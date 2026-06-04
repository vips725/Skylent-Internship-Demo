import { useState } from "react";
import { Search, Filter, MoreVertical, UserCheck, UserX, Mail, Eye, ChevronLeft, ChevronRight } from "lucide-react";

const allUsers = [
  { id: 1, name: "Priya Sharma", email: "priya@example.com", joined: "Jan 12, 2025", courses: 4, completion: 72, status: "Active", streak: 14 },
  { id: 2, name: "James Carter", email: "james@example.com", joined: "Feb 3, 2025", courses: 6, completion: 91, status: "Active", streak: 30 },
  { id: 3, name: "Liu Wei", email: "liu@example.com", joined: "Dec 20, 2024", courses: 2, completion: 45, status: "Active", streak: 5 },
  { id: 4, name: "Sofia Reyes", email: "sofia@example.com", joined: "Mar 8, 2025", courses: 3, completion: 33, status: "Inactive", streak: 0 },
  { id: 5, name: "Aryan Kapoor", email: "aryan@example.com", joined: "Nov 15, 2024", courses: 7, completion: 88, status: "Active", streak: 21 },
  { id: 6, name: "Emma Watson", email: "emma@example.com", joined: "Apr 1, 2025", courses: 1, completion: 20, status: "Active", streak: 3 },
  { id: 7, name: "Kofi Mensah", email: "kofi@example.com", joined: "Jan 28, 2025", courses: 5, completion: 60, status: "Active", streak: 9 },
  { id: 8, name: "Yuki Tanaka", email: "yuki@example.com", joined: "Feb 14, 2025", courses: 3, completion: 78, status: "Suspended", streak: 0 },
  { id: 9, name: "Alex Johnson", email: "alex@learnverse.io", joined: "Jan 2025", courses: 8, completion: 68, status: "Active", streak: 12 },
  { id: 10, name: "Amara Diallo", email: "amara@example.com", joined: "Mar 22, 2025", courses: 2, completion: 40, status: "Active", streak: 6 },
];

const avatarColors = ["bg-indigo-500","bg-emerald-500","bg-amber-500","bg-rose-500","bg-purple-500","bg-blue-500","bg-teal-500","bg-pink-500","bg-cyan-500","bg-orange-500"];

export default function AdminUsers() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);

  const filtered = allUsers.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "All" || u.status === filter;
    return matchSearch && matchFilter;
  });

  const stats = [
    { label: "Total Users", value: allUsers.length },
    { label: "Active", value: allUsers.filter(u => u.status === "Active").length },
    { label: "Inactive", value: allUsers.filter(u => u.status === "Inactive").length },
    { label: "Suspended", value: allUsers.filter(u => u.status === "Suspended").length },
  ];

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="text-2xl font-bold text-white">User Management</h1>
        <p className="text-slate-400 text-sm mt-0.5">Manage and track all registered users</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {stats.map((s, i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-white">{s.value}</p>
            <p className="text-xs text-slate-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search users..."
            className="w-full bg-slate-900 border border-slate-800 text-slate-300 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 placeholder-slate-600"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-500" />
          {["All","Active","Inactive","Suspended"].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${filter === f ? "bg-indigo-600 text-white" : "bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-800/30">
                <th className="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider">User</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider hidden md:table-cell">Joined</th>
                <th className="text-center py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider">Courses</th>
                <th className="text-center py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider hidden lg:table-cell">Completion</th>
                <th className="text-center py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider hidden lg:table-cell">Streak</th>
                <th className="text-center py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                <th className="text-right py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {filtered.map((user, i) => (
                <tr key={user.id} className="hover:bg-slate-800/20 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 ${avatarColors[i % avatarColors.length]}`}>
                        {user.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div>
                        <p className="font-medium text-slate-200 text-sm">{user.name}</p>
                        <p className="text-xs text-slate-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-slate-500 text-sm hidden md:table-cell">{user.joined}</td>
                  <td className="py-3 px-4 text-center text-slate-300 font-medium">{user.courses}</td>
                  <td className="py-3 px-4 hidden lg:table-cell">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-20 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${user.completion}%`, backgroundColor: user.completion >= 70 ? "#10b981" : user.completion >= 40 ? "#f59e0b" : "#ef4444" }} />
                      </div>
                      <span className="text-xs text-slate-400">{user.completion}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center hidden lg:table-cell">
                    <span className={`text-xs font-medium ${user.streak >= 10 ? "text-amber-400" : user.streak > 0 ? "text-slate-300" : "text-slate-600"}`}>
                      {user.streak > 0 ? `🔥 ${user.streak}d` : "—"}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${
                      user.status === "Active" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                      user.status === "Suspended" ? "bg-red-500/10 text-red-400 border-red-500/20" :
                      "bg-slate-700 text-slate-400 border-slate-600"
                    }`}>{user.status}</span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-1.5 text-slate-500 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-md transition-colors" title="View">
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 text-slate-500 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-md transition-colors" title="Email">
                        <Mail className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 text-slate-500 hover:text-white hover:bg-slate-700 rounded-md transition-colors" title="More">
                        <MoreVertical className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between px-4 py-3 border-t border-slate-800 bg-slate-800/20">
          <p className="text-xs text-slate-500">{filtered.length} users found</p>
          <div className="flex items-center gap-2">
            <button className="p-1.5 text-slate-500 hover:text-white hover:bg-slate-800 rounded-md transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs text-slate-400 px-2">Page {page}</span>
            <button className="p-1.5 text-slate-500 hover:text-white hover:bg-slate-800 rounded-md transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
