import { useState } from "react";
import { FileText, Download, Calendar, TrendingUp, Users, Award, BookOpen } from "lucide-react";
import { toast } from "sonner";

const reports = [
  {
    id: 1, title: "Monthly Enrollment Report", description: "Total enrollments, new users, and course starts for the current month.",
    type: "Enrollment", generated: "Jun 1, 2025", size: "2.4 MB", icon: Users, color: "text-indigo-400", bg: "bg-indigo-500/10"
  },
  {
    id: 2, title: "Course Completion Summary", description: "Completion rates and dropout analysis across all active courses.",
    type: "Completion", generated: "Jun 1, 2025", size: "1.8 MB", icon: BookOpen, color: "text-emerald-400", bg: "bg-emerald-500/10"
  },
  {
    id: 3, title: "Certificate Issuance Log", description: "All certificates issued, filtered by course and date range.",
    type: "Certificates", generated: "May 31, 2025", size: "0.9 MB", icon: Award, color: "text-amber-400", bg: "bg-amber-500/10"
  },
  {
    id: 4, title: "Revenue & Financial Report", description: "Subscription revenue, refunds, and payment success rates.",
    type: "Financial", generated: "Jun 1, 2025", size: "3.1 MB", icon: TrendingUp, color: "text-purple-400", bg: "bg-purple-500/10"
  },
  {
    id: 5, title: "User Engagement Report", description: "Session times, streak data, and quiz performance averages.",
    type: "Engagement", generated: "May 30, 2025", size: "2.0 MB", icon: Calendar, color: "text-rose-400", bg: "bg-rose-500/10"
  },
];

export default function AdminReports() {
  const [generating, setGenerating] = useState<number | null>(null);

  const handleGenerate = (id: number, title: string) => {
    setGenerating(id);
    setTimeout(() => {
      setGenerating(null);
      toast.success(`"${title}" generated successfully!`);
    }, 1500);
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Reports</h1>
          <p className="text-slate-400 text-sm mt-0.5">Generate and download platform reports</p>
        </div>
        <button onClick={() => toast.info("Scheduled reports coming soon")}
          className="flex items-center gap-2 border border-slate-700 text-slate-300 hover:border-indigo-500 hover:text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
          <Calendar className="w-4 h-4" /> Schedule Reports
        </button>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Reports Generated", value: "142", sub: "This month" },
          { label: "Downloads", value: "89", sub: "This month" },
          { label: "Scheduled", value: "4", sub: "Active" },
          { label: "Last Export", value: "2h ago", sub: "CSV format" },
        ].map((s, i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-white">{s.value}</p>
            <p className="text-xs text-slate-400 mt-0.5">{s.label}</p>
            <p className="text-xs text-slate-600 mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Report Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reports.map(report => (
          <div key={report.id} className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors">
            <div className="flex items-start gap-4">
              <div className={`w-10 h-10 rounded-xl ${report.bg} flex items-center justify-center shrink-0`}>
                <report.icon className={`w-5 h-5 ${report.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-white text-sm">{report.title}</h3>
                  <span className="text-xs bg-slate-800 text-slate-400 px-2 py-0.5 rounded-md shrink-0">{report.type}</span>
                </div>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{report.description}</p>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-3 text-xs text-slate-600">
                    <span>Generated: {report.generated}</span>
                    <span>{report.size}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleGenerate(report.id, report.title)}
                      disabled={generating === report.id}
                      className="flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 font-medium transition-colors disabled:opacity-50"
                    >
                      {generating === report.id ? (
                        <span className="w-3 h-3 border border-indigo-400/30 border-t-indigo-400 rounded-full animate-spin" />
                      ) : (
                        <FileText className="w-3.5 h-3.5" />
                      )}
                      {generating === report.id ? "Generating..." : "Regenerate"}
                    </button>
                    <button onClick={() => toast.success("Download started")}
                      className="flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 font-medium transition-colors">
                      <Download className="w-3.5 h-3.5" /> Export
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Custom Report Builder */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
        <h3 className="font-semibold text-white mb-1">Custom Report Builder</h3>
        <p className="text-xs text-slate-500 mb-4">Build a tailored report by selecting the data you need</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">Report Type</label>
            <select className="w-full bg-slate-800 border border-slate-700 text-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500">
              <option>User Activity</option>
              <option>Course Performance</option>
              <option>Financial Summary</option>
              <option>Certificate Audit</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">Date Range</label>
            <select className="w-full bg-slate-800 border border-slate-700 text-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 3 months</option>
              <option>Custom range</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">Format</label>
            <select className="w-full bg-slate-800 border border-slate-700 text-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500">
              <option>PDF</option>
              <option>CSV</option>
              <option>Excel</option>
            </select>
          </div>
        </div>
        <button onClick={() => toast.success("Custom report generation started!")}
          className="mt-4 flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
          <FileText className="w-4 h-4" /> Generate Custom Report
        </button>
      </div>
    </div>
  );
}
