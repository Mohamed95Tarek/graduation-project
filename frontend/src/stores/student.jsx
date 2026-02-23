import { createContext, useContext, useState, useCallback } from 'react'
import api from '../services/api'

const StudentContext = createContext()

// Mock data kept for features not yet backed by API
const initialStudyPlan = {
  semester: 'Spring 2026',
  totalCredits: 15,
  gpa: 3.45,
  weeklySchedule: [
    { day: 'Monday', slots: [{ time: '10:00 - 11:30', course: 'Data Structures & Algorithms', room: 'Hall A3' }, { time: '14:00 - 15:30', course: 'Software Engineering', room: 'Lab B2' }] },
    { day: 'Tuesday', slots: [{ time: '10:00 - 11:30', course: 'Artificial Intelligence', room: 'Hall C1' }, { time: '13:00 - 14:30', course: 'Database Systems', room: 'Lab A1' }] },
    { day: 'Wednesday', slots: [{ time: '09:00 - 10:30', course: 'Computer Networks', room: 'Hall B2' }, { time: '10:00 - 11:30', course: 'Data Structures & Algorithms', room: 'Hall A3' }] },
    { day: 'Thursday', slots: [{ time: '10:00 - 11:30', course: 'Artificial Intelligence', room: 'Hall C1' }, { time: '13:00 - 14:30', course: 'Database Systems', room: 'Lab A1' }] },
    { day: 'Sunday', slots: [{ time: '09:00 - 10:30', course: 'Computer Networks', room: 'Hall B2' }] },
  ],
  suggestedCourses: [
    { name: 'Machine Learning', code: 'CS402', reason: 'Complements your AI course' },
    { name: 'Web Development', code: 'CS305', reason: 'High demand in job market' },
    { name: 'Cybersecurity', code: 'CS404', reason: 'Matches your network skills' },
  ],
}

const initialPerformance = {
  overallGPA: 3.45,
  semesterGPA: 3.52,
  totalCredits: 96,
  strengths: ['Problem Solving', 'Algorithm Design', 'Database Queries', 'Team Collaboration'],
  weaknesses: ['Time Management', 'Report Writing', 'Network Protocols'],
  semesterProgress: [
    { semester: 'Fall 2024', gpa: 3.2 },
    { semester: 'Spring 2025', gpa: 3.35 },
    { semester: 'Fall 2025', gpa: 3.45 },
    { semester: 'Spring 2026', gpa: 3.52 },
  ],
  coursePerformance: [
    { course: 'Data Structures', score: 85 },
    { course: 'Database Systems', score: 78 },
    { course: 'Software Eng.', score: 72 },
    { course: 'AI', score: 92 },
    { course: 'Networks', score: 80 },
  ],
  suggestions: [
    'Focus on improving report writing skills through practice assignments',
    'Consider joining a study group for Computer Networks',
    'Your AI performance is excellent - consider advanced ML courses',
    'Use the Pomodoro technique to improve time management',
  ],
}

const initialNotifications = [
  { id: 1, text: 'Quiz 3 for Database Systems is now available', time: '2 hours ago', unread: true },
  { id: 2, text: 'New lecture uploaded for AI course', time: '5 hours ago', unread: true },
  { id: 3, text: 'Assignment deadline extended to Feb 25', time: '1 day ago', unread: false },
  { id: 4, text: 'Your Quiz 2 results are ready', time: '3 days ago', unread: false },
]

export function StudentProvider({ children }) {
  const [courses, setCourses] = useState([])
  const [studyPlan] = useState(initialStudyPlan)
  const [exams, setExams] = useState([])
  const [performance] = useState(initialPerformance)
  const [notifications] = useState(initialNotifications)
  const [dashboardStats, setDashboardStats] = useState({ enrollments: 0, assignments: 0, submissions: 0 })

  const fetchCourses = useCallback(async () => {
    try {
      const res = await api.get('/enrollments/me')
      const enrollments = res.data
      const courseList = enrollments.map(e => ({
        id: e.course.id,
        name: e.course.title,
        code: e.course.subject,
        instructor: e.course.instructor?.name || 'TBD',
        progress: 0,
        grade: 'N/A',
        credits: 3,
        schedule: `${e.course.term} - ${e.course.section}`,
      }))
      setCourses(courseList)
      return courseList
    } catch (err) {
      console.error('Failed to fetch courses', err)
      return []
    }
  }, [])

  const fetchExams = useCallback(async (courseList) => {
    try {
      const allExams = []
      for (const course of courseList) {
        const res = await api.get(`/quizzes/course/${course.id}`)
        res.data.forEach(quiz => {
          allExams.push({
            id: quiz.id,
            course: course.name,
            type: quiz.title,
            date: quiz.dueAt ? quiz.dueAt.split('T')[0] : 'TBD',
            duration: quiz.timeLimitMinutes ? `${quiz.timeLimitMinutes} min` : 'No limit',
            status: quiz.dueAt && new Date(quiz.dueAt) < new Date() ? 'completed' :
                   quiz.availableFrom && new Date(quiz.availableFrom) <= new Date() ? 'available' : 'upcoming',
            score: null,
            total: quiz.maxPoints || 100,
          })
        })
      }
      setExams(allExams)
    } catch (err) {
      console.error('Failed to fetch exams', err)
    }
  }, [])

  const fetchDashboard = useCallback(async () => {
    try {
      const res = await api.get('/dashboard/student')
      setDashboardStats(res.data)
    } catch (err) {
      console.error('Failed to fetch dashboard', err)
    }
  }, [])

  return (
    <StudentContext.Provider value={{ courses, studyPlan, exams, performance, notifications, dashboardStats, fetchCourses, fetchExams, fetchDashboard }}>
      {children}
    </StudentContext.Provider>
  )
}

export function useStudent() {
  return useContext(StudentContext)
}
