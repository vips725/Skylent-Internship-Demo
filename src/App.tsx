import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "next-themes";
import NotFound from "@/pages/not-found";
import { AuthProvider } from "./context/AuthContext";
import { AdminProvider, useAdmin } from "./context/AdminContext";
import { AppLayout } from "./components/layout/AppLayout";
import { AdminLayout } from "./components/layout/AdminLayout";

// Student pages
import Dashboard from "./pages/dashboard";
import Courses from "./pages/courses";
import CourseDetail from "./pages/course-detail";
import LessonPlayer from "./pages/lesson-player";
import Quizzes from "./pages/quizzes";
import Progress from "./pages/progress";
import Certificates from "./pages/certificates";
import Profile from "./pages/profile";

// Admin pages
import AdminLogin from "./pages/admin-login";
import AdminDashboard from "./pages/admin-dashboard";
import AdminUsers from "./pages/admin-users";
import AdminCourses from "./pages/admin-courses";
import AdminAnalytics from "./pages/admin-analytics";
import AdminReports from "./pages/admin-reports";
import AdminEngagement from "./pages/admin-engagement";
import AdminCertificates from "./pages/admin-certificates";

const queryClient = new QueryClient();

function AdminRoutes() {
  const { admin } = useAdmin();
  return (
    <Switch>
      <Route path="/admin" component={AdminLogin} />
      <Route path="/admin/dashboard">
        {admin ? <AdminLayout><AdminDashboard /></AdminLayout> : <Redirect to="/admin" />}
      </Route>
      <Route path="/admin/users">
        {admin ? <AdminLayout><AdminUsers /></AdminLayout> : <Redirect to="/admin" />}
      </Route>
      <Route path="/admin/courses">
        {admin ? <AdminLayout><AdminCourses /></AdminLayout> : <Redirect to="/admin" />}
      </Route>
      <Route path="/admin/analytics">
        {admin ? <AdminLayout><AdminAnalytics /></AdminLayout> : <Redirect to="/admin" />}
      </Route>
      <Route path="/admin/reports">
        {admin ? <AdminLayout><AdminReports /></AdminLayout> : <Redirect to="/admin" />}
      </Route>
      <Route path="/admin/engagement">
        {admin ? <AdminLayout><AdminEngagement /></AdminLayout> : <Redirect to="/admin" />}
      </Route>
      <Route path="/admin/certificates">
        {admin ? <AdminLayout><AdminCertificates /></AdminLayout> : <Redirect to="/admin" />}
      </Route>
    </Switch>
  );
}

function StudentRoutes() {
  return (
    <AppLayout>
      <Switch>
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/courses" component={Courses} />
        <Route path="/courses/:id" component={CourseDetail} />
        <Route path="/learn/:courseId/:lessonId" component={LessonPlayer} />
        <Route path="/quizzes" component={Quizzes} />
        <Route path="/progress" component={Progress} />
        <Route path="/certificates" component={Certificates} />
        <Route path="/profile" component={Profile} />
        <Route path="/">
          <Redirect to="/dashboard" />
        </Route>
        <Route component={NotFound} />
      </Switch>
    </AppLayout>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/admin/:rest*" component={AdminRoutes} />
      <Route path="/admin" component={AdminRoutes} />
      <Route component={StudentRoutes} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <AdminProvider>
            <TooltipProvider>
              <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
                <Router />
              </WouterRouter>
              <Toaster richColors />
            </TooltipProvider>
          </AdminProvider>
        </AuthProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
