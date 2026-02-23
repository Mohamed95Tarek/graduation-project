import { useEffect } from 'react'
import { useInstructor } from '../../stores/instructor'
import { useAuth } from '../../stores/auth'
import { UsersIcon, BookOpenIcon, ChartBarIcon, ClipboardDocumentCheckIcon } from '@heroicons/react/24/outline'

export default function DashboardPage() {
  const store = useInstructor()
  const auth = useAuth()

  useEffect(() => {
    store.fetchDashboard()
    store.fetchCourses()
  }, [])

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Welcome, {auth.user?.name || 'Instructor'}</h1>
        <p className="text-gray-500 mt-1">Overview of your courses and student performance.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
              <BookOpenIcon className="w-5 h-5 text-emerald-600" />
            </div>
            <span className="text-sm font-medium text-gray-500">Courses</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{store.dashboardStats.courses || store.courses.length}</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <UsersIcon className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-sm font-medium text-gray-500">Enrolled Students</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{store.dashboardStats.enrollments || 0}</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
              <ChartBarIcon className="w-5 h-5 text-amber-600" />
            </div>
            <span className="text-sm font-medium text-gray-500">Assignments</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{store.dashboardStats.assignments || 0}</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-violet-100 rounded-lg flex items-center justify-center">
              <ClipboardDocumentCheckIcon className="w-5 h-5 text-violet-600" />
            </div>
            <span className="text-sm font-medium text-gray-500">Submissions</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{store.dashboardStats.submissions || 0}</p>
        </div>
      </div>

      {/* Courses List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">My Courses</h2>
        {store.courses.length === 0 ? (
          <p className="text-gray-400 text-sm">No courses assigned yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Course</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Code</th>
                </tr>
              </thead>
              <tbody>
                {store.courses.map(c => (
                  <tr key={c.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium text-gray-900">{c.name}</td>
                    <td className="py-3 px-4 text-gray-600">{c.code}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
