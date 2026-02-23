import { useState, useEffect } from 'react'
import { useStudent } from '../../stores/student'
import { BookOpenIcon } from '@heroicons/react/24/outline'

export default function CoursesPage() {
  const store = useStudent()
  const [selectedCourse, setSelectedCourse] = useState(null)

  useEffect(() => {
    store.fetchCourses()
  }, [])

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">My Courses</h1>
        <p className="text-gray-500 mt-1">Access your enrolled courses.</p>
      </div>

      {store.courses.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
          <p className="text-gray-400">You are not enrolled in any courses yet.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {store.courses.map(c => (
            <div
              key={c.id}
              onClick={() => setSelectedCourse(selectedCourse === c.id ? null : c.id)}
              className={`bg-white rounded-xl shadow-sm border p-5 cursor-pointer transition-all ${
                selectedCourse === c.id ? 'border-indigo-500 ring-2 ring-indigo-100' : 'border-gray-100 hover:border-indigo-200'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <BookOpenIcon className="w-5 h-5 text-indigo-600" />
                </div>
                <span className="text-xs font-mono text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">{c.code}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">{c.name}</h3>
              <p className="text-xs text-gray-500">{c.instructor} - {c.schedule}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
