import { Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'

import PublicLayout from './layouts/PublicLayout'
import StudentLayout from './layouts/StudentLayout'
import InstructorLayout from './layouts/InstructorLayout'
import AdminLayout from './layouts/AdminLayout'

const HomePage = lazy(() => import('./pages/public/HomePage'))
const AboutPage = lazy(() => import('./pages/public/AboutPage'))
const FeaturesPage = lazy(() => import('./pages/public/FeaturesPage'))
const TargetUsersPage = lazy(() => import('./pages/public/TargetUsersPage'))
const ContactPage = lazy(() => import('./pages/public/ContactPage'))
const LoginPage = lazy(() => import('./pages/public/LoginPage'))

const StudentDashboard = lazy(() => import('./pages/student/DashboardPage'))
const StudyPlanPage = lazy(() => import('./pages/student/StudyPlanPage'))
const CampusMapPage = lazy(() => import('./pages/student/CampusMapPage'))
const StudentExamsPage = lazy(() => import('./pages/student/ExamsPage'))
const PerformancePage = lazy(() => import('./pages/student/PerformancePage'))
const StudentCoursesPage = lazy(() => import('./pages/student/CoursesPage'))

const InstructorDashboard = lazy(() => import('./pages/instructor/DashboardPage'))
const InstructorCoursesPage = lazy(() => import('./pages/instructor/CoursesPage'))
const InstructorExamsPage = lazy(() => import('./pages/instructor/ExamsPage'))
const AnalyticsPage = lazy(() => import('./pages/instructor/AnalyticsPage'))

const AdminDashboard = lazy(() => import('./pages/admin/DashboardPage'))
const UsersPage = lazy(() => import('./pages/admin/UsersPage'))
const CoursesAdminPage = lazy(() => import('./pages/admin/CoursesPage'))
const SectionsAdminPage = lazy(() => import('./pages/admin/SectionsPage'))
const UniversityPage = lazy(() => import('./pages/admin/UniversityPage'))
const SettingsPage = lazy(() => import('./pages/admin/SettingsPage'))

function Loading() {
  return <div className="flex items-center justify-center min-h-[50vh] text-gray-400">Loading...</div>
}

export default function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/target-users" element={<TargetUsersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Route>
        <Route path="/student" element={<StudentLayout />}>
          <Route index element={<StudentDashboard />} />
          <Route path="study-plan" element={<StudyPlanPage />} />
          <Route path="courses" element={<StudentCoursesPage />} />
          <Route path="campus-map" element={<CampusMapPage />} />
          <Route path="exams" element={<StudentExamsPage />} />
          <Route path="performance" element={<PerformancePage />} />
        </Route>
        <Route path="/instructor" element={<InstructorLayout />}>
          <Route index element={<InstructorDashboard />} />
          <Route path="courses" element={<InstructorCoursesPage />} />
          <Route path="exams" element={<InstructorExamsPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
        </Route>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="courses" element={<CoursesAdminPage />} />
          <Route path="sections" element={<SectionsAdminPage />} />
          <Route path="university" element={<UniversityPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
