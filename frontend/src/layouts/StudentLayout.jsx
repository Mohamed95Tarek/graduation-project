import { Outlet, Navigate } from 'react-router-dom'
import { useMemo } from 'react'
import Sidebar from '../components/common/Sidebar'
import TopBar from '../components/common/TopBar'
import { useAuth } from '../stores/auth'
import { useStudent } from '../stores/student'
import {
  HomeIcon,
  CalendarDaysIcon,
  BookOpenIcon,
  ClipboardDocumentCheckIcon,
  ChartBarIcon,
  MapPinIcon
} from '@heroicons/react/24/outline'

const links = [
  { name: 'Dashboard', to: '/student', icon: HomeIcon },
  { name: 'Study Plan', to: '/student/study-plan', icon: CalendarDaysIcon },
  { name: 'Courses', to: '/student/courses', icon: BookOpenIcon },
  { name: 'Smart Exams', to: '/student/exams', icon: ClipboardDocumentCheckIcon },
  { name: 'Performance', to: '/student/performance', icon: ChartBarIcon },
  { name: 'Campus Map', to: '/student/campus-map', icon: MapPinIcon },
]

export default function StudentLayout() {
  const { isLoggedIn, role, loading } = useAuth()
  const store = useStudent()
  const unreadCount = useMemo(() => store.notifications.filter(n => n.unread).length, [store.notifications])

  if (loading) return <div className="min-h-screen flex items-center justify-center"><p className="text-gray-500">Loading...</p></div>
  if (!isLoggedIn || role !== 'student') return <Navigate to="/login" replace />

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar title="Student Portal" links={links} color="indigo" />
      <div className="lg:ml-64 transition-all duration-300">
        <TopBar notificationCount={unreadCount} />
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
