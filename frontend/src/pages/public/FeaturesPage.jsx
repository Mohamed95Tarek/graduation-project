import { Link } from 'react-router-dom'
import {
  SparklesIcon,
  ChartBarIcon,
  ClipboardDocumentCheckIcon,
  MapIcon,
  AcademicCapIcon,
  ShieldCheckIcon,
  BellAlertIcon,
  DocumentChartBarIcon,
} from '@heroicons/react/24/outline'

const features = [
  { icon: SparklesIcon, title: 'Smart Academic Advisor', desc: 'AI-powered virtual advisor that provides personalized academic guidance. Analyzes your academic history, learning patterns, and goals to offer tailored recommendations for course selection, study strategies, and career planning.', color: 'indigo' },
  { icon: ChartBarIcon, title: 'Student Level Analysis', desc: 'Comprehensive analysis of student academic levels using machine learning. Identifies strengths, weaknesses, and learning gaps across subjects. Provides actionable insights for targeted improvement.', color: 'emerald' },
  { icon: ClipboardDocumentCheckIcon, title: 'Auto Exam Generation', desc: "Intelligent exam creation system that generates questions based on course content, Bloom's taxonomy levels, and desired difficulty. Supports multiple question types including MCQ, true/false, and essay questions.", color: 'violet' },
  { icon: MapIcon, title: 'Learning Path Suggestions', desc: 'Dynamic learning path recommendations based on student performance data and career objectives. Maps out optimal course sequences and suggests supplementary resources for skill development.', color: 'amber' },
  { icon: DocumentChartBarIcon, title: 'Performance Reports', desc: 'Detailed analytics dashboards with visual reports on student progress, course effectiveness, and institutional metrics. Export reports in multiple formats for stakeholder reviews.', color: 'rose' },
  { icon: AcademicCapIcon, title: 'Study Plan Optimizer', desc: 'Automated study schedule generation that balances workload, considers prerequisites, and optimizes for learning efficiency. Integrates with your calendar and adapts to changes.', color: 'cyan' },
  { icon: ShieldCheckIcon, title: 'Plagiarism Detection', desc: 'Advanced plagiarism detection integrated into the exam and assignment submission system. Ensures academic integrity while providing educational feedback to students.', color: 'teal' },
  { icon: BellAlertIcon, title: 'Smart Notifications', desc: 'Intelligent notification system that alerts students about deadlines, new content, grade updates, and personalized study reminders based on their schedule and goals.', color: 'orange' },
]

const colorMap = {
  indigo: 'bg-indigo-100 text-indigo-600',
  emerald: 'bg-emerald-100 text-emerald-600',
  violet: 'bg-violet-100 text-violet-600',
  amber: 'bg-amber-100 text-amber-600',
  rose: 'bg-rose-100 text-rose-600',
  cyan: 'bg-cyan-100 text-cyan-600',
  teal: 'bg-teal-100 text-teal-600',
  orange: 'bg-orange-100 text-orange-600',
}

export default function FeaturesPage() {
  return (
    <div className="py-16">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Features & Services</h1>
          <p className="text-lg text-gray-600">Discover the powerful AI-driven tools and services that make Smart Academic Advisor the ultimate platform for modern education.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          {features.map(f => (
            <div key={f.title} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 ${colorMap[f.color]}`}>
                <f.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{f.title}</h3>
              <p className="text-gray-600 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-10 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Experience All Features</h2>
          <p className="text-indigo-100 mb-6">Sign up today and start using our AI-powered academic tools.</p>
          <Link to="/login" className="inline-block px-8 py-3 bg-white text-indigo-700 font-semibold rounded-lg hover:bg-indigo-50 transition-colors">
            Get Started
          </Link>
        </div>
      </section>
    </div>
  )
}
