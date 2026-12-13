import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import ProtectedRoute from './components/ProtectedRoute';
import { PageLoader } from './components/LoadingSpinner';
import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';
import Home from './pages/Home';

// The landing page ships with the initial bundle; every other page is loaded
// on demand so the first paint stays fast on slow mobile connections.
const FindJobs = lazy(() => import('./pages/FindJobs'));
const PrivateJobs = lazy(() => import('./pages/PrivateJobs'));
const GovernmentJobs = lazy(() => import('./pages/GovernmentJobs'));
const JobDetails = lazy(() => import('./pages/JobDetails'));
const Companies = lazy(() => import('./pages/Companies'));
const CompanyDetails = lazy(() => import('./pages/CompanyDetails'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const EmployerLogin = lazy(() => import('./pages/EmployerLogin'));
const AdminLogin = lazy(() => import('./pages/AdminLogin'));
const NotFound = lazy(() => import('./pages/NotFound'));
const DashboardHome = lazy(() => import('./pages/dashboard/DashboardHome'));
const Profile = lazy(() => import('./pages/dashboard/Profile'));
const Resume = lazy(() => import('./pages/dashboard/Resume'));
const Applications = lazy(() => import('./pages/dashboard/Applications'));
const SavedJobs = lazy(() => import('./pages/dashboard/SavedJobs'));
const NotificationsPage = lazy(() => import('./pages/shared/NotificationsPage'));
const SettingsPage = lazy(() => import('./pages/shared/SettingsPage'));
const EmployerDashboard = lazy(() => import('./pages/employer/EmployerDashboard'));
const CompanyProfile = lazy(() => import('./pages/employer/CompanyProfile'));
const PostJob = lazy(() => import('./pages/employer/PostJob'));
const ManageEmployerJobs = lazy(() => import('./pages/employer/ManageJobs'));
const Applicants = lazy(() => import('./pages/employer/Applicants'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const ManageUsers = lazy(() => import('./pages/admin/ManageUsers'));
const ManageEmployers = lazy(() => import('./pages/admin/ManageEmployers'));
const ManageAdminJobs = lazy(() => import('./pages/admin/ManageJobs'));
const PendingApprovals = lazy(() => import('./pages/admin/PendingApprovals'));
const GovernmentVerification = lazy(() => import('./pages/admin/GovernmentVerification'));
const AdminApplications = lazy(() => import('./pages/admin/AdminApplications'));
const Messages = lazy(() => import('./pages/admin/Messages'));

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="/jobs" element={<FindJobs />} />
          <Route path="/private-jobs" element={<PrivateJobs />} />
          <Route path="/government-jobs" element={<GovernmentJobs />} />
          <Route path="/jobs/private" element={<PrivateJobs />} />
          <Route path="/jobs/government" element={<GovernmentJobs />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route path="/companies" element={<Companies />} />
          <Route path="/companies/:id" element={<CompanyDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route
          path="/employer/login"
          element={
            <Suspense fallback={<PageLoader />}>
              <EmployerLogin />
            </Suspense>
          }
        />
        <Route
          path="/admin/login"
          element={
            <Suspense fallback={<PageLoader />}>
              <AdminLogin />
            </Suspense>
          }
        />

        <Route element={<ProtectedRoute roles={['jobseeker']} />}>
          <Route path="/dashboard" element={<DashboardLayout role="jobseeker" />}>
            <Route index element={<DashboardHome />} />
            <Route path="profile" element={<Profile />} />
            <Route path="resume" element={<Resume />} />
            <Route path="applications" element={<Applications />} />
            <Route path="saved-jobs" element={<SavedJobs />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute roles={['employer']} />}>
          <Route path="/employer" element={<DashboardLayout role="employer" />}>
            <Route index element={<EmployerDashboard />} />
            <Route path="profile" element={<CompanyProfile />} />
            <Route path="post-job" element={<PostJob />} />
            <Route path="jobs" element={<ManageEmployerJobs />} />
            <Route path="jobs/:id/edit" element={<PostJob />} />
            <Route path="applicants" element={<Applicants />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute roles={['admin']} />}>
          <Route path="/admin" element={<DashboardLayout role="admin" />}>
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<ManageUsers />} />
            <Route path="employers" element={<ManageEmployers />} />
            <Route path="jobs" element={<ManageAdminJobs />} />
            <Route path="post-job" element={<PostJob />} />
            <Route path="jobs/:id/edit" element={<PostJob />} />
            <Route path="pending-approvals" element={<PendingApprovals />} />
            <Route path="government-verification" element={<GovernmentVerification />} />
            <Route path="applications" element={<AdminApplications />} />
            <Route path="messages" element={<Messages />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Route>

        <Route path="/dashboard/*" element={<Navigate to="/dashboard" replace />} />
        <Route path="/employer/*" element={<Navigate to="/employer" replace />} />
        <Route path="/admin/*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
