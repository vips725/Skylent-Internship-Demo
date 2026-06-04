import { useState } from "react";
import { Award, Download, Search, CheckCircle, XCircle } from "lucide-react";
import { toast } from "sonner";

const certs = [
  { id: "CERT-001", user: "James Carter", course: "React & TypeScript Mastery", issued: "Jan 15, 2025", valid: true, score: 94 },
  { id: "CERT-002", user: "Aryan Kapoor", course: "Python for Data Science", issued: "Feb 10, 2025", valid: true, score: 88 },
  { id: "CERT-003", user: "Priya Sharma", course: "AWS Cloud Practitioner", issued: "Feb 28, 2025", valid: true, score: 91 },
  { id: "CERT-004", user: "Kofi Mensah", course: "Node.js Backend Architecture", issued: "Mar 5, 2025", valid: true, score: 82 },
  { id: "CERT-005", user: "Yuki Tanaka", course: "SQL & Database Design", issued: "Mar 20, 2025", valid: false, score: 71 },
  { id: "CERT-006", user: "Emma Watson", course: "UI/UX Design Fundamentals", issued: "Apr 1, 2025", valid: true, score: 96 },
  { id: "CERT-007", user: "Alex Johnson", course: "React & TypeScript Mastery", issued: "Jan 15, 2025", valid: true, score: 89 },
];

export default function AdminCertificates() {
  const [search, setSearch] = useState("");

  const filtered = certs.filter(c =>
    c.user.toLowerCase().includes(search.toLowerCase()) ||
    c.course.toLowerCase().includes(search.toLowerCase()) ||
    c.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="text-2xl font-bold text-white">Certificates</h1>
        <p className="text-slate-400 text-sm mt-0.5">Track and manage all issued certificates</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Total Issued", value: certs.length },
          { label: "Valid", value: certs.filter(c => c.valid).length },
          { label: "Revoked", value: certs.filter(c => !c.valid).length },
          { label: "This Month", value: 3 },
        ].map((s, i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-white">{s.value}</p>
            <p className="text-xs text-slate-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by user, course, or certificate ID..."
          className="w-full bg-slate-900 border border-slate-800 text-slate-300 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 placeholder-slate-600" />
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-800/30">
                {["Certificate ID", "Recipient", "Course", "Issued", "Score", "Status", "Actions"].map(h => (
                  <th key={h} className="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {filtered.map((c, i) => (
                <tr key={i} className="hover:bg-slate-800/20 transition-colors">
                  <td className="py-3 px-4 font-mono text-xs text-slate-500">{c.id}</td>
                  <td className="py-3 px-4 text-slate-300 font-medium text-sm">{c.user}</td>
                  <td className="py-3 px-4 text-slate-400 text-xs max-w-xs truncate">{c.course}</td>
                  <td className="py-3 px-4 text-slate-500 text-xs">{c.issued}</td>
                  <td className="py-3 px-4">
                    <span className={`text-sm font-bold ${c.score >= 90 ? "text-emerald-400" : c.score >= 75 ? "text-amber-400" : "text-red-400"}`}>{c.score}%</span>
                  </td>
                  <td className="py-3 px-4">
                    {c.valid ? (
                      <span className="flex items-center gap-1 text-xs text-emerald-400"><CheckCircle className="w-3.5 h-3.5" /> Valid</span>
                    ) : (
                      <span className="flex items-center gap-1 text-xs text-red-400"><XCircle className="w-3.5 h-3.5" /> Revoked</span>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => toast.success("Certificate downloaded")} className="text-xs text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1">
                        <Download className="w-3 h-3" /> Export
                      </button>
                      {c.valid ? (
                        <button onClick={() => toast.warning("Certificate revoked")} className="text-xs text-red-400/60 hover:text-red-400 font-medium">Revoke</button>
                      ) : (
                        <button onClick={() => toast.success("Certificate reinstated")} className="text-xs text-emerald-400/60 hover:text-emerald-400 font-medium">Reinstate</button>
                      )}
                    </div>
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
