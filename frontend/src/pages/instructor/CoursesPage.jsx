import { useState, useEffect } from 'react'
import { useInstructor } from '../../stores/instructor'

export default function CoursesPage() {
  const store = useInstructor()
  const [selectedCourse, setSelectedCourse] = useState(null)

  useEffect(() => {
    store.fetchCourses().then(list => {
      if (list.length > 0) setSelectedCourse(list[0].id)
    })
  }, [])

  const selectedCourseData = store.courses.find(c => c.id === selectedCourse)

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Course Management</h1>
          <p className="text-gray-500 mt-1">Manage your courses.</p>
        </div>
      </div>

      {store.courses.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
          <p className="text-gray-400">No courses assigned to you yet.</p>
        </div>
      ) : (
        <>
          {/* Course Selector */}
          <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
            {store.courses.map(c => (
              <button
                key={c.id}
                onClick={() => setSelectedCourse(c.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedCourse === c.id ? 'bg-emerald-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-emerald-300'
                }`}
              >
                {c.code} — {c.name}
              </button>
            ))}
          </div>

          {/* Course Details */}
          {selectedCourseData && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">{selectedCourseData.name}</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-500">Course Code</p>
                  <p className="text-lg font-bold text-gray-900">{selectedCourseData.code}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-500">Course ID</p>
                  <p className="text-lg font-bold text-gray-900">#{selectedCourseData.id}</p>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
