import { useInstructor } from '../../stores/instructor'

export default function AnalyticsPage() {
  const store = useInstructor()
  const analytics = store.analytics

  const maxCount = Math.max(...analytics.gradeDistribution.map(g => g.count))

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Student Analytics</h1>
        <p className="text-gray-500 mt-1">Performance reports and engagement analysis for your students.</p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
          <p className="text-3xl font-bold text-emerald-600">{analytics.overallStats.totalStudents}</p>
          <p className="text-xs text-gray-500 mt-1">Total Students</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
          <p className="text-3xl font-bold text-blue-600">{analytics.overallStats.avgAttendance}%</p>
          <p className="text-xs text-gray-500 mt-1">Avg Attendance</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
          <p className="text-3xl font-bold text-amber-600">{analytics.overallStats.avgGrade}%</p>
          <p className="text-xs text-gray-500 mt-1">Avg Grade</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
          <p className="text-3xl font-bold text-green-600">{analytics.overallStats.passRate}%</p>
          <p className="text-xs text-gray-500 mt-1">Pass Rate</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Grade Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Grade Distribution</h2>
          <div className="space-y-4">
            {analytics.gradeDistribution.map(g => (
              <div key={g.range} className="flex items-center gap-4">
                <span className="w-24 text-sm text-gray-600 flex-shrink-0">{g.range}</span>
                <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full flex items-center justify-end pr-2 transition-all"
                    style={{ width: (g.count / maxCount * 100) + '%' }}
                  >
                    <span className="text-xs text-white font-bold">{g.count}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Engagement Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Weekly Engagement</h2>
          <div className="flex items-end gap-4 h-52">
            {analytics.engagementData.map(d => (
              <div key={d.week} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex gap-1 items-end justify-center" style={{ height: 180 }}>
                  <div className="w-1/3 bg-blue-400 rounded-t transition-all" style={{ height: (d.views / 100 * 100) + '%' }} title={'Views: ' + d.views + '%'}></div>
                  <div className="w-1/3 bg-emerald-400 rounded-t transition-all" style={{ height: (d.submissions / 100 * 100) + '%' }} title={'Submissions: ' + d.submissions + '%'}></div>
                </div>
                <span className="text-xs text-gray-500">{d.week.replace('Week ', 'W')}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-blue-400 rounded"></span>
              <span className="text-xs text-gray-500">Content Views</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-emerald-400 rounded"></span>
              <span className="text-xs text-gray-500">Submissions</span>
            </div>
          </div>
        </div>
      </div>

      {/* Student Performance Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Individual Performance Reports</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-600">Student</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-600">Course</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-600">Grade</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-600">Attendance</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-600">Status</th>
              </tr>
            </thead>
            <tbody>
              {store.students.map(s => (
                <tr key={s.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-900">{s.name}</td>
                  <td className="py-3 px-4 text-gray-600">{s.course}</td>
                  <td className="py-3 px-4 font-semibold">{s.grade}%</td>
                  <td className="py-3 px-4 text-gray-600">{s.attendance}%</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      s.grade >= 70 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>{s.grade >= 70 ? 'Passing' : 'At Risk'}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
