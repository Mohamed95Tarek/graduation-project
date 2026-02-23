import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAdmin } from '../../stores/admin'
import { UsersIcon, BookOpenIcon, BuildingLibraryIcon, AcademicCapIcon, UserGroupIcon, ShieldCheckIcon } from '@heroicons/react/24/outline'

const iconMap = {
  'Total Users': UsersIcon,
  'Students': AcademicCapIcon,
  'Instructors': UserGroupIcon,
  'Courses': BookOpenIcon,
  'Admins': ShieldCheckIcon,
}

const colorMap = {
  'Total Users': 'bg-violet-100 text-violet-600',
  'Students': 'bg-blue-100 text-blue-600',
  'Instructors': 'bg-emerald-100 text-emerald-600',
  'Courses': 'bg-amber-100 text-amber-600',
  'Admins': 'bg-indigo-100 text-indigo-600',
}

const quickActions = [
  { label: 'Add New User', to: '/admin/users', desc: 'Create student or instructor accounts' },
  { label: 'Manage Departments', to: '/admin/university', desc: 'Add or edit university departments' },
  { label: 'System Settings', to: '/admin/settings', desc: 'Configure AI and system options' },
  { label: 'View Reports', to: '/admin/university', desc: 'Access performance reports' },
]

export default function DashboardPage() {
  const store = useAdmin()
  const stats = store.systemStats

  useEffect(() => {
    store.fetchStats()
  }, [])

  const cards = [
    { label: 'Total Users', value: stats.totalUsers },
    { label: 'Students', value: stats.totalStudents },
    { label: 'Instructors', value: stats.totalInstructors },
    { label: 'Courses', value: stats.totalCourses },
    { label: 'Admins', value: stats.totalAdmins },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-500 mt-1">System overview and quick actions.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {cards.map(c => {
          const Icon = iconMap[c.label]
          return (
            <div key={c.label} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorMap[c.label]}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-900">{c.value}</p>
              <p className="text-xs text-gray-500 mt-1">{c.label}</p>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map(a => (
            <Link key={a.label} to={a.to}
              className="p-4 border border-gray-200 rounded-lg hover:border-violet-300 hover:bg-violet-50 transition-colors"
            >
              <h3 className="text-sm font-semibold text-gray-900 mb-1">{a.label}</h3>
              <p className="text-xs text-gray-500">{a.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
