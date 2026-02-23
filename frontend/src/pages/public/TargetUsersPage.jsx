import { AcademicCapIcon, UserGroupIcon, BuildingLibraryIcon } from '@heroicons/react/24/outline'

const sections = [
  {
    icon: BuildingLibraryIcon,
    title: 'Universities & Institutions',
    color: 'violet',
    desc: 'Transform your institution with AI-powered academic tools that improve student outcomes and operational efficiency.',
    benefits: [
      'Centralized dashboard for monitoring institutional performance',
      'Data-driven insights for curriculum development and resource allocation',
      'Reduced administrative burden through automation',
      'Improved student retention rates with early warning systems',
      'Comprehensive reporting for accreditation requirements',
    ],
  },
  {
    icon: AcademicCapIcon,
    title: 'Students',
    color: 'indigo',
    desc: 'Get personalized academic guidance, smart study tools, and performance insights to excel in your studies.',
    benefits: [
      'AI-powered personalized study plans and course recommendations',
      'Smart exam preparation with practice tests and feedback',
      'Real-time performance tracking with actionable improvement tips',
      'Automated schedule optimization for better time management',
      'Career-aligned learning path suggestions',
    ],
  },
  {
    icon: UserGroupIcon,
    title: 'Instructors',
    color: 'emerald',
    desc: 'Powerful teaching tools that save time and provide deep insights into student learning and engagement.',
    benefits: [
      'AI-assisted exam generation with automatic difficulty calibration',
      'Detailed student analytics and engagement tracking',
      'Content management system for lectures and materials',
      'Automated grading and plagiarism detection',
      'Performance reports for identifying struggling students',
    ],
  },
]

const colorMap = {
  indigo: { bg: 'bg-indigo-100', text: 'text-indigo-600', bullet: 'bg-indigo-500' },
  emerald: { bg: 'bg-emerald-100', text: 'text-emerald-600', bullet: 'bg-emerald-500' },
  violet: { bg: 'bg-violet-100', text: 'text-violet-600', bullet: 'bg-violet-500' },
}

export default function TargetUsersPage() {
  return (
    <div className="py-16">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Who Is It For?</h1>
          <p className="text-lg text-gray-600">Smart Academic Advisor is designed for everyone involved in the academic process — from institutions to individual learners.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {sections.map((s, i) => (
          <div
            key={s.title}
            className={`rounded-2xl p-8 lg:p-12 border ${
              i % 2 === 0 ? 'bg-white border-gray-100 shadow-sm' : 'bg-gradient-to-br from-gray-50 to-indigo-50/30 border-gray-100'
            }`}
          >
            <div className="lg:flex items-start gap-10">
              <div className="lg:w-1/3 mb-6 lg:mb-0">
                <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-4 ${colorMap[s.color].bg}`}>
                  <s.icon className={`w-8 h-8 ${colorMap[s.color].text}`} />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{s.title}</h2>
                <p className="text-gray-600">{s.desc}</p>
              </div>
              <div className="lg:w-2/3">
                <h3 className="font-semibold text-gray-900 mb-4">Key Benefits</h3>
                <ul className="space-y-3">
                  {s.benefits.map(b => (
                    <li key={b} className="flex items-start gap-3">
                      <span className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${colorMap[s.color].bullet}`}></span>
                      <span className="text-gray-700">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}
