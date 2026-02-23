import { Outlet, Navigate } from 'react-router-dom'
import Sidebar from '../components/common/Sidebar'
import TopBar from '../components/common/TopBar'
import { useAuth } from '../stores/auth'
import {
  HomeIcon,
  BookOpenIcon,
  DocumentPlusIcon,
  ChartBarSquareIcon,
} from '@heroicons/react/24/outline'

const links = [
  { name: 'Dashboard', to: '/instructor', icon: HomeIcon },
  { name: 'Course Management', to: '/instructor/courses', icon: BookOpenIcon },
  { name: 'Exam Generator', to: '/instructor/exams', icon: DocumentPlusIcon },
  { name: 'Student Analytics', to: '/instructor/analytics', icon: ChartBarSquareIcon },
]

export default function InstructorLayout() {
  const { isLoggedIn, role, loading } = useAuth()

  if (loading) return <div className="min-h-screen flex items-center justify-center"><p className="text-gray-500">Loading...</p></div>
  if (!isLoggedIn || role !== 'instructor') return <Navigate to="/login" replace />

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar title="Instructor Portal" links={links} color="emerald" />
      <div className="lg:ml-64 transition-all duration-300">
        <TopBar />
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
