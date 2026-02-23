import { Link } from 'react-router-dom'
import {
  AcademicCapIcon,
  CpuChipIcon,
  ChartBarIcon,
  ClipboardDocumentCheckIcon,
  UserGroupIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline'

const features = [
  { icon: CpuChipIcon, title: 'AI-Powered Advising', desc: 'Get personalized academic guidance powered by advanced artificial intelligence algorithms.' },
  { icon: ChartBarIcon, title: 'Performance Analytics', desc: 'Track your progress with detailed charts, insights, and improvement suggestions.' },
  { icon: ClipboardDocumentCheckIcon, title: 'Smart Exam Generation', desc: 'AI-generated exams tailored to course content and student learning levels.' },
  { icon: AcademicCapIcon, title: 'Study Plan Optimizer', desc: 'Automated study plans based on your schedule, strengths, and goals.' },
  { icon: UserGroupIcon, title: 'Multi-Role Platform', desc: 'Designed for students, instructors, and administrators with tailored interfaces.' },
  { icon: SparklesIcon, title: 'Learning Path Suggestions', desc: 'Smart recommendations for courses and resources based on your career goals.' },
]

const stats = [
  { value: '1,200+', label: 'Active Students' },
  { value: '120+', label: 'Instructors' },
  { value: '85+', label: 'Courses' },
  { value: '95%', label: 'Satisfaction Rate' },
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-300 rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Smart Academic<br />
              <span className="text-indigo-200">Advisor</span>
            </h1>
            <p className="text-lg sm:text-xl text-indigo-100 mb-8 leading-relaxed">
              An AI-powered academic advisory system that helps students achieve their full potential through personalized guidance, smart exam generation, and data-driven insights.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/login" className="px-8 py-3 bg-white text-indigo-700 font-semibold rounded-lg hover:bg-indigo-50 transition-colors shadow-lg">
                Get Started
              </Link>
              <Link to="/features" className="px-8 py-3 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-colors">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-12 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(stat => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-extrabold text-indigo-600">{stat.value}</div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Platform Features</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Everything you need for a smarter academic experience, powered by cutting-edge AI technology.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map(f => (
              <div key={f.title} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                  <f.icon className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex items-center gap-16">
            <div className="lg:w-1/2 mb-10 lg:mb-0">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Powered by Advanced AI</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">Our system uses state-of-the-art machine learning models to analyze student performance, predict learning outcomes, and generate personalized recommendations.</p>
              <ul className="space-y-3">
                {[
                  'Natural Language Processing for content analysis',
                  'Predictive analytics for student performance',
                  'Adaptive learning path algorithms',
                  'Automated exam difficulty calibration',
                ].map(item => (
                  <li key={item} className="flex items-center gap-3 text-gray-700">
                    <span className="w-2 h-2 bg-indigo-600 rounded-full"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:w-1/2">
              <div className="bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl p-8 aspect-video flex items-center justify-center">
                <div className="text-center">
                  <CpuChipIcon className="w-20 h-20 text-indigo-500 mx-auto mb-4" />
                  <p className="text-indigo-700 font-semibold text-lg">AI Engine</p>
                  <p className="text-indigo-500 text-sm">Processing 10,000+ data points daily</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-indigo-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Transform Your Academic Journey?</h2>
          <p className="text-indigo-100 text-lg mb-8">Join thousands of students and instructors already using Smart Academic Advisor.</p>
          <Link to="/login" className="inline-block px-8 py-3 bg-white text-indigo-700 font-semibold rounded-lg hover:bg-indigo-50 transition-colors shadow-lg">
            Get Started Free
          </Link>
        </div>
      </section>
    </>
  )
}
