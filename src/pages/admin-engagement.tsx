import { MessageSquare, ThumbsUp, AlertCircle, CheckCircle, Clock, Star } from "lucide-react";
import { toast } from "sonner";

const feedback = [
  { user: "Priya Sharma", course: "React & TypeScript Mastery", rating: 5, comment: "Absolutely loved this course! Clear explanations, great projects.", time: "2h ago", avatar: "PS", sentiment: "positive" },
  { user: "James Carter", course: "Python for Data Science", rating: 4, comment: "Very thorough content. Would love more practice exercises.", time: "5h ago", avatar: "JC", sentiment: "positive" },
  { user: "Liu Wei", course: "UI/UX Design Fundamentals", rating: 3, comment: "Good content but the video quality could be improved.", time: "1d ago", avatar: "LW", sentiment: "neutral" },
  { user: "Sofia Reyes", course: "Machine Learning with PyTorch", rating: 2, comment: "Moves too fast in advanced sections. Needs better explanations.", time: "1d ago", avatar: "SR", sentiment: "negative" },
  { user: "Aryan Kapoor", course: "Node.js Backend Architecture", rating: 5, comment: "Best backend course I've ever taken. Highly recommend.", time: "2d ago", avatar: "AK", sentiment: "positive" },
];

const supportTickets = [
  { id: "TK-001", user: "Yuki Tanaka", issue: "Video not loading on lesson 4", status: "Open", priority: "High", created: "1h ago" },
  { id: "TK-002", user: "Emma Watson", issue: "Certificate not generating after completion", status: "In Progress", priority: "High", created: "3h ago" },
  { id: "TK-003", user: "Kofi Mensah", issue: "Quiz timer is resetting unexpectedly", status: "In Progress", priority: "Medium", created: "6h ago" },
  { id: "TK-004", user: "Amara Diallo", issue: "Cannot enroll in AWS course", status: "Resolved", priority: "Low", created: "1d ago" },
  { id: "TK-005", user: "James Carter", issue: "Progress not syncing across devices", status: "Open", priority: "Medium", created: "2d ago" },
];

const avatarColors = ["bg-indigo-500","bg-emerald-500","bg-amber-500","bg-rose-500","bg-purple-500"];

export default function AdminEngagement() {
  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="text-2xl font-bold text-white">Engagement & Support</h1>
        <p className="text-slate-400 text-sm mt-0.5">User feedback, ratings, and support tickets</p>
      </div>

      {/* Engagement Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Total Reviews", value: "1,248", change: "+34 this week", icon: Star, color: "text-amber-400" },
          { label: "Avg Rating", value: "4.7", change: "Excellent", icon: ThumbsUp, color: "text-emerald-400" },
          { label: "Open Tickets", value: "12", change: "3 urgent", icon: AlertCircle, color: "text-red-400" },
          { label: "Avg Response Time", value: "2.4h", change: "Within SLA", icon: Clock, color: "text-indigo-400" },
        ].map((s, i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-slate-500">{s.label}</p>
              <s.icon className={`w-4 h-4 ${s.color}`} />
            </div>
            <p className="text-2xl font-bold text-white">{s.value}</p>
            <p className="text-xs text-slate-500 mt-0.5">{s.change}</p>
          </div>
        ))}
      </div>

      {/* Recent Reviews */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-white">Recent Course Reviews</h3>
          <span className="text-xs bg-slate-800 text-slate-400 px-2 py-1 rounded-md">Live updates</span>
        </div>
        <div className="space-y-4">
          {feedback.map((item, i) => (
            <div key={i} className="flex gap-3 pb-4 border-b border-slate-800/60 last:border-0 last:pb-0">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 ${avatarColors[i % avatarColors.length]}`}>
                {item.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-medium text-slate-200">{item.user}</span>
                  <span className="text-xs text-slate-500">on</span>
                  <span className="text-xs text-indigo-400">{item.course}</span>
                  <span className="ml-auto text-xs text-slate-600">{item.time}</span>
                </div>
                <div className="flex items-center gap-0.5 mt-1 mb-2">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} className={`w-3 h-3 ${s <= item.rating ? "fill-amber-400 text-amber-400" : "text-slate-700"}`} />
                  ))}
                </div>
                <p className="text-xs text-slate-400">{item.comment}</p>
              </div>
              <div className="flex flex-col gap-1 shrink-0">
                <button onClick={() => toast.success("Approved")} className="p-1 text-slate-600 hover:text-emerald-400 hover:bg-emerald-500/10 rounded transition-colors">
                  <CheckCircle className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => toast.info("Review flagged")} className="p-1 text-slate-600 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors">
                  <AlertCircle className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Support Tickets */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-white">Support Tickets</h3>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
            <span className="text-xs text-red-400">2 urgent</span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-800">
                {["Ticket", "User", "Issue", "Priority", "Status", "Actions"].map(h => (
                  <th key={h} className="text-left py-2 px-3 text-xs font-medium text-slate-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {supportTickets.map((t, i) => (
                <tr key={i} className="hover:bg-slate-800/20 transition-colors">
                  <td className="py-3 px-3 text-xs font-mono text-slate-500">{t.id}</td>
                  <td className="py-3 px-3 text-sm text-slate-300">{t.user}</td>
                  <td className="py-3 px-3 text-xs text-slate-400 max-w-xs truncate">{t.issue}</td>
                  <td className="py-3 px-3">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      t.priority === "High" ? "bg-red-500/10 text-red-400" :
                      t.priority === "Medium" ? "bg-amber-500/10 text-amber-400" :
                      "bg-slate-700 text-slate-400"
                    }`}>{t.priority}</span>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      t.status === "Open" ? "bg-blue-500/10 text-blue-400" :
                      t.status === "In Progress" ? "bg-amber-500/10 text-amber-400" :
                      "bg-emerald-500/10 text-emerald-400"
                    }`}>{t.status}</span>
                  </td>
                  <td className="py-3 px-3">
                    <button onClick={() => toast.info(`Opening ${t.id}`)} className="text-xs text-indigo-400 hover:text-indigo-300 font-medium">
                      View
                    </button>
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
