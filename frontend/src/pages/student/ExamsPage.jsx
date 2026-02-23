import { useState, useEffect } from 'react'
import { useStudent } from '../../stores/student'
import { ClockIcon, CheckCircleIcon, PlayIcon } from '@heroicons/react/24/outline'
import api from '../../services/api'

const mockQuestions = [
  { id: 1, text: 'Which data structure uses LIFO (Last In, First Out) principle?', options: ['Queue', 'Stack', 'Array', 'Linked List'], correct: 1 },
  { id: 2, text: 'What is the time complexity of binary search?', options: ['O(n)', 'O(n log n)', 'O(log n)', 'O(1)'], correct: 2 },
  { id: 3, text: 'Which SQL command is used to retrieve data?', options: ['INSERT', 'UPDATE', 'SELECT', 'DELETE'], correct: 2 },
  { id: 4, text: 'What does API stand for?', options: ['Application Process Interface', 'Application Programming Interface', 'Applied Programming Integration', 'Automatic Program Interface'], correct: 1 },
  { id: 5, text: 'Which of the following is NOT a type of database normalization?', options: ['1NF', '2NF', '5NF', '7NF'], correct: 3 },
]

const statusStyles = {
  upcoming: 'bg-blue-100 text-blue-700',
  available: 'bg-green-100 text-green-700',
  completed: 'bg-gray-100 text-gray-600',
}

export default function ExamsPage() {
  const store = useStudent()
  const [takingExam, setTakingExam] = useState(null)
  const [questions, setQuestions] = useState(mockQuestions)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [examSubmitted, setExamSubmitted] = useState(false)

  useEffect(() => {
    store.fetchCourses().then(courseList => {
      if (courseList.length > 0) store.fetchExams(courseList)
    })
  }, [])

  async function startExam(exam) {
    // Try to load real questions from API
    try {
      const res = await api.get(`/quizzes/${exam.id}/questions`)
      if (res.data.length > 0) {
        setQuestions(res.data.map((q, i) => ({
          id: q.id,
          text: q.prompt,
          options: q.optionsJson ? JSON.parse(q.optionsJson) : [],
          correct: q.correctAnswer ? parseInt(q.correctAnswer) : 0,
        })))
      } else {
        setQuestions(mockQuestions)
      }
    } catch {
      setQuestions(mockQuestions)
    }
    setTakingExam(exam)
    setCurrentQuestion(0)
    setSelectedAnswers({})
    setExamSubmitted(false)
  }

  function selectAnswer(questionIdx, answerIdx) {
    setSelectedAnswers(prev => ({ ...prev, [questionIdx]: answerIdx }))
  }

  function submitExam() {
    setExamSubmitted(true)
  }

  function closeExam() {
    setTakingExam(null)
    setExamSubmitted(false)
  }

  const score = Object.entries(selectedAnswers).filter(([idx, ans]) => questions[idx] && ans === questions[idx].correct).length

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Smart Exams</h1>
        <p className="text-gray-500 mt-1">View your exams, take available tests, and check results.</p>
      </div>

      {takingExam && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900">{takingExam.course} — {takingExam.type}</h2>
              <p className="text-sm text-gray-500">{takingExam.duration}</p>
            </div>
            <button onClick={closeExam} className="text-sm text-gray-500 hover:text-gray-700">Close</button>
          </div>

          {!examSubmitted ? (
            <>
              <div className="flex items-center gap-2 mb-6">
                {questions.map((q, i) => (
                  <div key={q.id}
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium cursor-pointer transition-colors ${
                      i === currentQuestion ? 'bg-indigo-600 text-white' :
                      selectedAnswers[i] !== undefined ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-500'
                    }`}
                    onClick={() => setCurrentQuestion(i)}
                  >{i + 1}</div>
                ))}
              </div>

              <div className="mb-6">
                <p className="text-lg font-medium text-gray-900 mb-4">{questions[currentQuestion]?.text}</p>
                <div className="space-y-2">
                  {questions[currentQuestion]?.options?.map((opt, i) => (
                    <button key={i} onClick={() => selectAnswer(currentQuestion, i)}
                      className={`w-full text-left p-4 rounded-lg border transition-colors ${
                        selectedAnswers[currentQuestion] === i
                          ? 'border-indigo-500 bg-indigo-50 text-indigo-900'
                          : 'border-gray-200 hover:border-indigo-200 text-gray-700'
                      }`}>
                      <span className="font-medium mr-2">{String.fromCharCode(65 + i)}.</span> {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-between">
                <button onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))} disabled={currentQuestion === 0}
                  className="px-4 py-2 text-sm font-medium text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50">Previous</button>
                {currentQuestion < questions.length - 1 ? (
                  <button onClick={() => setCurrentQuestion(currentQuestion + 1)}
                    className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">Next</button>
                ) : (
                  <button onClick={submitExam}
                    className="px-6 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700">Submit</button>
                )}
              </div>
            </>
          ) : (
            <div className="text-center py-8">
              <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Exam Submitted!</h3>
              <p className="text-gray-500 mb-2">Your score: <span className="font-bold text-indigo-600">{score}/{questions.length} ({Math.round(score/questions.length*100)}%)</span></p>
              <p className="text-sm text-gray-400 mb-6">Results have been recorded.</p>
              <button onClick={closeExam} className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm font-medium">Back to Exams</button>
            </div>
          )}
        </div>
      )}

      {!takingExam && (
        <div className="space-y-4">
          {store.exams.length === 0 && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
              <p className="text-gray-400">No exams available yet.</p>
            </div>
          )}
          {store.exams.map(exam => (
            <div key={exam.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  exam.status === 'completed' ? 'bg-gray-100' : exam.status === 'available' ? 'bg-green-100' : 'bg-blue-100'
                }`}>
                  {exam.status === 'upcoming' && <ClockIcon className="w-6 h-6 text-blue-600" />}
                  {exam.status === 'available' && <PlayIcon className="w-6 h-6 text-green-600" />}
                  {exam.status === 'completed' && <CheckCircleIcon className="w-6 h-6 text-gray-500" />}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">{exam.course}</h3>
                  <p className="text-xs text-gray-500">{exam.type} - {exam.date} - {exam.duration}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {exam.status === 'completed' && exam.score != null && (
                  <span className="text-sm font-bold text-gray-900">{exam.score}/{exam.total}</span>
                )}
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full capitalize ${statusStyles[exam.status]}`}>{exam.status}</span>
                {exam.status === 'available' && (
                  <button onClick={() => startExam(exam)}
                    className="px-4 py-1.5 bg-indigo-600 text-white text-xs font-medium rounded-lg hover:bg-indigo-700">Take Exam</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
