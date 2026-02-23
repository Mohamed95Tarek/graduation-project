import { Outlet, Navigate } from 'react-router-dom'
import Sidebar from '../components/common/Sidebar'
import TopBar from '../components/common/TopBar'
import { useAuth } from '../stores/auth'
import {
  HomeIcon,
  UsersIcon,
  BuildingLibraryIcon,
  Cog6ToothIcon,
} from '@heroicons/react/24/outline'

const links = [
  { name: 'Dashboard', to: '/admin', icon: HomeIcon },
  { name: 'User Management', to: '/admin/users', icon: UsersIcon },
  { name: 'Course Management', to: '/admin/courses', icon: BuildingLibraryIcon },
  { name: 'Section Management', to: '/admin/sections', icon: BuildingLibraryIcon },
  { name: 'University Management', to: '/admin/university', icon: BuildingLibraryIcon },
  { name: 'System Settings', to: '/admin/settings', icon: Cog6ToothIcon },
]

export default function AdminLayout() {
  const { isLoggedIn, role, loading } = useAuth()

  if (loading) return <div className="min-h-screen flex items-center justify-center"><p className="text-gray-500">Loading...</p></div>
  if (!isLoggedIn || role !== 'admin') return <Navigate to="/login" replace />

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar title="Admin Panel" links={links} color="violet" />
      <div className="lg:ml-64 transition-all duration-300">
        <TopBar />
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
