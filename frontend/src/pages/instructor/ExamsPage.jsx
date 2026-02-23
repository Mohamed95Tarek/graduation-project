import { useState, useEffect } from 'react'
import { useInstructor } from '../../stores/instructor'
import { SparklesIcon, DocumentTextIcon } from '@heroicons/react/24/outline'

export default function ExamsPage() {
  const store = useInstructor()
  const [showGenerator, setShowGenerator] = useState(false)

  const [generatorForm, setGeneratorForm] = useState({
    course: '',
    title: '',
    numQuestions: 10,
    types: 'mixed',
    difficulty: 'medium',
    topics: '',
  })

  const [generating, setGenerating] = useState(false)
  const [generated, setGenerated] = useState(false)

  useEffect(() => {
    store.fetchCourses().then(list => {
      if (list.length > 0) {
        setGeneratorForm(prev => ({ ...prev, course: String(list[0].id) }))
        store.fetchExams(list)
      }
    })
  }, [])

  function updateForm(field, value) {
    setGeneratorForm(prev => ({ ...prev, [field]: value }))
  }

  function generateExam() {
    setGenerating(true)
    // Still mock AI generation — just add to local list
    setTimeout(() => {
      setGenerating(false)
      setGenerated(true)
      const course = store.courses.find(c => String(c.id) === generatorForm.course)
      store.setExamTemplates(prev => [...prev, {
        id: Date.now(),
        course: course?.code || generatorForm.course,
        title: generatorForm.title || 'AI-Generated Exam',
        questions: generatorForm.numQuestions,
        type: generatorForm.types === 'mixed' ? 'Mixed' : generatorForm.types.toUpperCase(),
        created: new Date().toISOString().split('T')[0],
        status: 'draft',
      }])
    }, 2000)
  }

  function resetGenerator() {
    setShowGenerator(false)
    setGenerated(false)
    setGeneratorForm(prev => ({ ...prev, title: '', numQuestions: 10, types: 'mixed', difficulty: 'medium', topics: '' }))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Exam Generator</h1>
          <p className="text-gray-500 mt-1">Create exams with AI assistance or upload your own questions.</p>
        </div>
        <button onClick={() => setShowGenerator(true)}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700"
        >
          <SparklesIcon className="w-4 h-4" /> Generate with AI
        </button>
      </div>

      {/* AI Generator */}
      {showGenerator && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
          <div className="flex items-center gap-2 mb-6">
            <SparklesIcon className="w-5 h-5 text-amber-500" />
            <h2 className="text-lg font-bold text-gray-900">AI Exam Generator</h2>
            <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">AI Powered</span>
          </div>

          {!generated ? (
            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Course</label>
                  <select value={generatorForm.course} onChange={e => updateForm('course', e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none">
                    {store.courses.map(c => (
                      <option key={c.id} value={c.id}>{c.code} — {c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Exam Title</label>
                  <input value={generatorForm.title} onChange={e => updateForm('title', e.target.value)} type="text" placeholder="e.g. Midterm Exam"
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Number of Questions</label>
                  <input value={generatorForm.numQuestions} onChange={e => updateForm('numQuestions', Number(e.target.value))} type="number" min="5" max="100"
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Question Types</label>
                  <select value={generatorForm.types} onChange={e => updateForm('types', e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none">
                    <option value="mixed">Mixed</option>
                    <option value="mcq">Multiple Choice</option>
                    <option value="tf">True/False</option>
                    <option value="essay">Essay</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Difficulty</label>
                  <select value={generatorForm.difficulty} onChange={e => updateForm('difficulty', e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none">
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Topics (optional)</label>
                  <input value={generatorForm.topics} onChange={e => updateForm('topics', e.target.value)} type="text" placeholder="e.g. Trees, Sorting"
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none" />
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={generateExam} disabled={generating}
                  className="flex items-center gap-2 px-6 py-2.5 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 disabled:opacity-50">
                  <SparklesIcon className="w-4 h-4" />
                  {generating ? 'Generating...' : 'Generate Exam'}
                </button>
                <button onClick={resetGenerator} className="px-4 py-2.5 text-sm text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50">Cancel</button>
              </div>
            </div>
          ) : (
            <div className="text-center py-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <DocumentTextIcon className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Exam Generated Successfully!</h3>
              <p className="text-gray-500 mb-4">{generatorForm.numQuestions} questions created</p>
              <button onClick={resetGenerator} className="px-6 py-2 bg-emerald-600 text-white text-sm rounded-lg hover:bg-emerald-700">Done</button>
            </div>
          )}
        </div>
      )}

      {/* Existing Exams */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Exam Templates</h2>
        {store.examTemplates.length === 0 ? (
          <p className="text-gray-400 text-sm">No exams yet. Generate one above.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Title</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Course</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Created</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody>
                {store.examTemplates.map(e => (
                  <tr key={e.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium text-gray-900">{e.title}</td>
                    <td className="py-3 px-4 text-gray-600">{e.course}</td>
                    <td className="py-3 px-4 text-gray-600">{e.created}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium capitalize ${
                        e.status === 'published' || e.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                      }`}>{e.status}</span>
                    </td>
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
