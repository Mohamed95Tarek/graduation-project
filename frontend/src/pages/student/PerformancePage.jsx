import { useStudent } from '../../stores/student'
import { ArrowTrendingUpIcon, ArrowTrendingDownIcon, LightBulbIcon } from '@heroicons/react/24/outline'

export default function PerformancePage() {
  const store = useStudent()
  const perf = store.performance

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Performance Analysis</h1>
        <p className="text-gray-500 mt-1">Track your academic performance and get AI-powered improvement suggestions.</p>
      </div>

      {/* GPA Overview */}
      <div className="grid sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
          <p className="text-sm text-gray-500 mb-1">Overall GPA</p>
          <p className="text-4xl font-bold text-indigo-600">{perf.overallGPA}</p>
          <p className="text-xs text-gray-400 mt-1">out of 4.00</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
          <p className="text-sm text-gray-500 mb-1">Semester GPA</p>
          <p className="text-4xl font-bold text-emerald-600">{perf.semesterGPA}</p>
          <p className="text-xs text-emerald-600 mt-1">+0.07 improvement</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
          <p className="text-sm text-gray-500 mb-1">Credits Completed</p>
          <p className="text-4xl font-bold text-gray-900">{perf.totalCredits}</p>
          <p className="text-xs text-gray-400 mt-1">of 136 required</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Strengths */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <ArrowTrendingUpIcon className="w-5 h-5 text-green-600" />
            <h2 className="text-lg font-bold text-gray-900">Strengths</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {perf.strengths.map(s => (
              <span key={s} className="px-3 py-1.5 bg-green-50 text-green-700 text-sm rounded-full font-medium">{s}</span>
            ))}
          </div>
        </div>

        {/* Weaknesses */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <ArrowTrendingDownIcon className="w-5 h-5 text-red-500" />
            <h2 className="text-lg font-bold text-gray-900">Areas for Improvement</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {perf.weaknesses.map(w => (
              <span key={w} className="px-3 py-1.5 bg-red-50 text-red-700 text-sm rounded-full font-medium">{w}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* GPA Progress Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">GPA Progress Over Time</h2>
          <div className="flex items-end gap-6 h-48">
            {perf.semesterProgress.map(s => (
              <div key={s.semester} className="flex-1 flex flex-col items-center justify-end">
                <span className="text-sm font-bold text-indigo-600 mb-2">{s.gpa}</span>
                <div
                  className="w-full bg-indigo-500 rounded-t-lg transition-all"
                  style={{ height: ((s.gpa / 4.0) * 100) + '%' }}
                ></div>
                <span className="text-xs text-gray-500 mt-2 text-center">{s.semester.split(' ')[0]}<br />{s.semester.split(' ')[1]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Course Performance */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Course Performance</h2>
          <div className="space-y-4">
            {perf.coursePerformance.map(c => (
              <div key={c.course}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-700 font-medium">{c.course}</span>
                  <span className="text-gray-900 font-bold">{c.score}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full transition-all ${
                      c.score >= 85 ? 'bg-green-500' : c.score >= 70 ? 'bg-indigo-500' : 'bg-amber-500'
                    }`}
                    style={{ width: c.score + '%' }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Suggestions */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100 p-6">
        <div className="flex items-center gap-2 mb-4">
          <LightBulbIcon className="w-5 h-5 text-amber-500" />
          <h2 className="text-lg font-bold text-gray-900">AI Improvement Suggestions</h2>
          <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">AI Powered</span>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {perf.suggestions.map((s, i) => (
            <div key={i} className="bg-white rounded-lg p-4 border border-indigo-100">
              <p className="text-sm text-gray-700">{s}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
