import { useEffect } from 'react'
import { useStudent } from '../../stores/student'
import { useAuth } from '../../stores/auth'
import { BookOpenIcon, ClipboardDocumentCheckIcon, ChartBarIcon, BellIcon } from '@heroicons/react/24/outline'

export default function DashboardPage() {
  const store = useStudent()
  const auth = useAuth()

  useEffect(() => {
    store.fetchDashboard()
    store.fetchCourses().then(courseList => {
      if (courseList.length > 0) store.fetchExams(courseList)
    })
  }, [])

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Welcome back, {auth.user?.name || 'Student'}</h1>
        <p className="text-gray-500 mt-1">Here's your academic overview for this semester.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
              <BookOpenIcon className="w-5 h-5 text-indigo-600" />
            </div>
            <span className="text-sm font-medium text-gray-500">Courses</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{store.dashboardStats.enrollments || store.courses.length}</p>
          <p className="text-xs text-gray-400 mt-1">Enrolled courses</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
              <ChartBarIcon className="w-5 h-5 text-emerald-600" />
            </div>
            <span className="text-sm font-medium text-gray-500">GPA</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{store.performance.overallGPA}</p>
          <p className="text-xs text-emerald-600 mt-1">+0.07 from last semester</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
              <ClipboardDocumentCheckIcon className="w-5 h-5 text-amber-600" />
            </div>
            <span className="text-sm font-medium text-gray-500">Assignments</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{store.dashboardStats.assignments}</p>
          <p className="text-xs text-gray-400 mt-1">{store.dashboardStats.submissions} submitted</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-rose-100 rounded-lg flex items-center justify-center">
              <BellIcon className="w-5 h-5 text-rose-600" />
            </div>
            <span className="text-sm font-medium text-gray-500">Notifications</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{store.notifications.filter(n => n.unread).length}</p>
          <p className="text-xs text-gray-400 mt-1">Unread alerts</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Course List */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">My Courses</h2>
          {store.courses.length === 0 ? (
            <p className="text-gray-400 text-sm">No enrolled courses yet.</p>
          ) : (
            <div className="space-y-4">
              {store.courses.map(c => (
                <div key={c.id} className="flex items-center gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{c.name}</p>
                    <p className="text-xs text-gray-500">{c.instructor} - {c.schedule}</p>
                  </div>
                  <span className="text-xs font-semibold px-2 py-1 rounded bg-blue-100 text-blue-700">{c.code}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Alerts</h2>
          <div className="space-y-3">
            {store.notifications.map(n => (
              <div key={n.id}
                className={`p-3 rounded-lg text-sm ${n.unread ? 'bg-indigo-50 border border-indigo-100' : 'bg-gray-50'}`}
              >
                <p className={n.unread ? 'text-gray-900 font-medium' : 'text-gray-600'}>{n.text}</p>
                <p className="text-xs text-gray-400 mt-1">{n.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
