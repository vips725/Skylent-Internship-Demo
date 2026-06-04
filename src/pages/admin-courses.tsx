import { useState } from "react";
import { mockCourses } from "../data/mockData";
import { Edit, Trash2, Eye, Plus, Star, Users, Clock, BookOpen, TrendingUp, TrendingDown } from "lucide-react";
import { toast } from "sonner";

export default function AdminCourses() {
  const [courses, setCourses] = useState(mockCourses);
  const [showAdd, setShowAdd] = useState(false);
  const [newCourse, setNewCourse] = useState({ title: "", category: "", instructor: "", duration: "" });

  const handleDelete = (id: string) => {
    setCourses(prev => prev.filter(c => c.id !== id));
    toast.success("Course removed");
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourse.title) return;
    setCourses(prev => [...prev, {
      id: `c${Date.now()}`,
      ...newCourse,
      rating: 4.5, enrolled: 0, progress: 0,
      instructorBio: "", description: "New course",
      skills: [], thumbnailColor: "bg-violet-500", modules: []
    }]);
    setNewCourse({ title: "", category: "", instructor: "", duration: "" });
    setShowAdd(false);
    toast.success("Course added successfully!");
  };

  const totalEnrolled = courses.reduce((a, c) => a + c.enrolled, 0);
  const avgRating = (courses.reduce((a, c) => a + c.rating, 0) / courses.length).toFixed(1);

  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Course Management</h1>
          <p className="text-slate-400 text-sm mt-0.5">Manage your course catalog</p>
        </div>
        <button onClick={() => setShowAdd(!showAdd)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
          <Plus className="w-4 h-4" /> Add Course
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Total Courses", value: courses.length, icon: BookOpen },
          { label: "Total Enrolled", value: `${(totalEnrolled/1000).toFixed(1)}k`, icon: Users },
          { label: "Avg Rating", value: avgRating, icon: Star },
          { label: "Active Today", value: 6, icon: TrendingUp },
        ].map((s, i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-slate-500">{s.label}</p>
              <s.icon className="w-4 h-4 text-indigo-400" />
            </div>
            <p className="text-2xl font-bold text-white">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Add Course Form */}
      {showAdd && (
        <div className="bg-slate-900 border border-indigo-500/30 rounded-xl p-5">
          <h3 className="text-base font-semibold text-white mb-4">Add New Course</h3>
          <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: "Course Title", key: "title", placeholder: "e.g. Advanced Go Programming" },
              { label: "Category", key: "category", placeholder: "e.g. Backend" },
              { label: "Instructor", key: "instructor", placeholder: "e.g. Ken Thompson" },
              { label: "Duration", key: "duration", placeholder: "e.g. 32h" },
            ].map(field => (
              <div key={field.key}>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">{field.label}</label>
                <input
                  value={newCourse[field.key as keyof typeof newCourse]}
                  onChange={e => setNewCourse({ ...newCourse, [field.key]: e.target.value })}
                  placeholder={field.placeholder}
                  className="w-full bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 placeholder-slate-600"
                />
              </div>
            ))}
            <div className="col-span-full flex gap-3 justify-end pt-2">
              <button type="button" onClick={() => setShowAdd(false)} className="px-4 py-2 text-sm text-slate-400 hover:text-white border border-slate-700 rounded-lg transition-colors">Cancel</button>
              <button type="submit" className="px-4 py-2 text-sm bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors font-medium">Add Course</button>
            </div>
          </form>
        </div>
      )}

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {courses.map((course) => (
          <div key={course.id} className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-slate-700 transition-colors group">
            <div className={`h-24 ${course.thumbnailColor} flex items-center justify-center relative`}>
              <BookOpen className="w-10 h-10 text-white/40" />
              <div className="absolute top-2 right-2 flex gap-1">
                <span className="text-xs bg-black/30 text-white px-2 py-0.5 rounded-full">{course.category}</span>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-white text-sm line-clamp-1 mb-1">{course.title}</h3>
              <p className="text-xs text-slate-500 mb-3">{course.instructor}</p>
              
              <div className="flex items-center gap-3 text-xs text-slate-500 mb-3">
                <span className="flex items-center gap-1"><Star className="w-3 h-3 fill-amber-400 text-amber-400" />{course.rating}</span>
                <span className="flex items-center gap-1"><Users className="w-3 h-3" />{(course.enrolled/1000).toFixed(1)}k</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{course.duration}</span>
              </div>

              {/* Enrollment trend */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1 text-xs">
                  {course.enrolled > 5000 ? (
                    <><TrendingUp className="w-3 h-3 text-emerald-400" /><span className="text-emerald-400">High demand</span></>
                  ) : (
                    <><TrendingDown className="w-3 h-3 text-slate-500" /><span className="text-slate-500">Growing</span></>
                  )}
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${course.progress > 0 ? "bg-emerald-500/10 text-emerald-400" : "bg-slate-800 text-slate-500"}`}>
                  {course.progress > 0 ? "Active" : "Published"}
                </span>
              </div>

              <div className="flex gap-2 pt-2 border-t border-slate-800">
                <button className="flex-1 flex items-center justify-center gap-1.5 text-xs text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 py-1.5 rounded-md transition-colors">
                  <Eye className="w-3.5 h-3.5" /> View
                </button>
                <button className="flex-1 flex items-center justify-center gap-1.5 text-xs text-slate-400 hover:text-amber-400 hover:bg-amber-500/10 py-1.5 rounded-md transition-colors" onClick={() => toast.info("Edit coming soon")}>
                  <Edit className="w-3.5 h-3.5" /> Edit
                </button>
                <button className="flex-1 flex items-center justify-center gap-1.5 text-xs text-slate-400 hover:text-red-400 hover:bg-red-500/10 py-1.5 rounded-md transition-colors" onClick={() => handleDelete(course.id)}>
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
