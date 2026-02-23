import { LightBulbIcon, BookOpenIcon, AcademicCapIcon } from '@heroicons/react/24/outline'

export default function AboutPage() {
  return (
    <div className="py-16">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About the System</h1>
          <p className="text-lg text-gray-600 leading-relaxed">Learn about the theoretical background, project vision, and educational importance of the Smart Academic Advisor.</p>
        </div>
      </section>

      {/* Theoretical Background */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 lg:p-12">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <BookOpenIcon className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Theoretical Background</h2>
              <p className="text-gray-500">Foundation of our approach</p>
            </div>
          </div>
          <div className="prose prose-gray max-w-none space-y-4 text-gray-600">
            <p>The Smart Academic Advisor is grounded in established educational theories including Bloom's Taxonomy, adaptive learning frameworks, and competency-based education models. By leveraging artificial intelligence and machine learning, the system creates personalized learning pathways that adapt to each student's unique cognitive profile.</p>
            <p>Our approach combines data-driven insights with pedagogical best practices. The system analyzes student interactions, assessment results, and engagement patterns to build comprehensive learner profiles. These profiles inform recommendations for study plans, course selections, and exam preparation strategies.</p>
            <p>Key theoretical pillars include spaced repetition for knowledge retention, zone of proximal development for challenge calibration, and formative assessment principles for continuous feedback loops.</p>
          </div>
        </div>
      </section>

      {/* Project Idea */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 lg:p-12">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <LightBulbIcon className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">The Project Idea</h2>
              <p className="text-gray-500">Vision and innovation</p>
            </div>
          </div>
          <div className="space-y-4 text-gray-700">
            <p>The Smart Academic Advisor was conceived to bridge the gap between traditional academic advising and the demands of modern education. In many universities, the student-to-advisor ratio makes it impossible to provide personalized guidance to every student.</p>
            <p>Our solution uses AI to scale personalized advising, providing each student with a virtual advisor that understands their strengths, weaknesses, learning style, and academic goals. The system doesn't replace human advisors — it augments them, handling routine queries and data analysis so that human advisors can focus on complex, nuanced guidance.</p>
            <p>For instructors, the platform offers intelligent tools for exam creation, performance monitoring, and content optimization. For administrators, it provides a bird's-eye view of institutional performance with actionable insights.</p>
          </div>
        </div>
      </section>

      {/* Importance */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 lg:p-12">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <AcademicCapIcon className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Importance in Education</h2>
              <p className="text-gray-500">Impact and significance</p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { num: 1, title: 'Reducing Dropout Rates', desc: 'Early identification of at-risk students through predictive analytics enables timely interventions.' },
              { num: 2, title: 'Personalized Learning', desc: 'Each student receives a tailored experience that adapts to their pace and learning style.' },
              { num: 3, title: 'Data-Driven Decisions', desc: 'Institutional decisions backed by comprehensive data analytics and AI-driven insights.' },
              { num: 4, title: 'Scalable Advising', desc: 'AI handles thousands of students simultaneously while maintaining personalization quality.' },
              { num: 5, title: 'Quality Assessment', desc: 'Smart exam generation ensures fair, comprehensive, and well-calibrated assessments.' },
              { num: 6, title: 'Career Alignment', desc: 'Course recommendations aligned with industry demands and career aspirations.' },
            ].map(item => (
              <div key={item.num} className="flex items-start gap-3">
                <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">{item.num}</span>
                <div>
                  <h3 className="font-semibold text-gray-900">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
