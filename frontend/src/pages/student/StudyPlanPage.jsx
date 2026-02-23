import { useStudent } from '../../stores/student'
import { CalendarDaysIcon, SparklesIcon } from '@heroicons/react/24/outline'

export default function StudyPlanPage() {
  const store = useStudent()

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Study Plan</h1>
        <p className="text-gray-500 mt-1">{store.studyPlan.semester} &mdash; {store.studyPlan.totalCredits} credits</p>
      </div>

      {/* Weekly Schedule */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
        <div className="flex items-center gap-3 mb-6">
          <CalendarDaysIcon className="w-5 h-5 text-indigo-600" />
          <h2 className="text-lg font-bold text-gray-900">Weekly Schedule</h2>
        </div>
        <div className="overflow-x-auto">
          <div className="min-w-[600px] space-y-4">
            {store.studyPlan.weeklySchedule.map(day => (
              <div key={day.day} className="flex items-start gap-4">
                <div className="w-28 flex-shrink-0 pt-2">
                  <span className="text-sm font-semibold text-gray-900">{day.day}</span>
                </div>
                <div className="flex-1 flex flex-wrap gap-3">
                  {day.slots.map(slot => (
                    <div key={slot.time} className="flex-1 min-w-[200px] bg-indigo-50 border border-indigo-100 rounded-lg p-3">
                      <p className="text-xs text-indigo-600 font-medium mb-1">{slot.time}</p>
                      <p className="text-sm font-semibold text-gray-900">{slot.course}</p>
                      <p className="text-xs text-gray-500">{slot.room}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Suggested Courses */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-6">
          <SparklesIcon className="w-5 h-5 text-amber-500" />
          <h2 className="text-lg font-bold text-gray-900">AI-Suggested Courses</h2>
          <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">AI Recommendation</span>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          {store.studyPlan.suggestedCourses.map(c => (
            <div key={c.code} className="border border-gray-200 rounded-lg p-4 hover:border-indigo-300 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">{c.code}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">{c.name}</h3>
              <p className="text-xs text-gray-500">{c.reason}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
