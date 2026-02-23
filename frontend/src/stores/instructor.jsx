import { createContext, useContext, useState, useCallback } from 'react'
import api from '../services/api'

const InstructorContext = createContext()

// Mock data kept for features not yet backed by API (analytics, students details)
const initialAnalytics = {
  overallStats: { totalStudents: 0, avgAttendance: 87, avgGrade: 80, passRate: 92 },
  gradeDistribution: [
    { range: 'A (90-100)', count: 15 },
    { range: 'B (80-89)', count: 25 },
    { range: 'C (70-79)', count: 20 },
    { range: 'D (60-69)', count: 12 },
    { range: 'F (<60)', count: 5 },
  ],
  engagementData: [
    { week: 'Week 1', views: 95, submissions: 90 },
    { week: 'Week 2', views: 88, submissions: 85 },
    { week: 'Week 3', views: 82, submissions: 78 },
    { week: 'Week 4', views: 90, submissions: 88 },
    { week: 'Week 5', views: 85, submissions: 80 },
  ],
}

export function InstructorProvider({ children }) {
  const [courses, setCourses] = useState([])
  const [students, setStudents] = useState([])
  const [examTemplates, setExamTemplates] = useState([])
  const [analytics, setAnalytics] = useState(initialAnalytics)
  const [dashboardStats, setDashboardStats] = useState({ courses: 0, assignments: 0, enrollments: 0, submissions: 0 })

  const fetchCourses = useCallback(async () => {
    try {
      const res = await api.get('/courses')
      const courseList = res.data.map(c => ({
        id: c.id,
        name: c.title,
        code: c.subject,
        students: 0,
        avgGrade: 0,
        lectures: [],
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
            course: course.code,
            title: quiz.title,
            questions: 0,
            type: 'Mixed',
            created: quiz.availableFrom ? quiz.availableFrom.split('T')[0] : 'N/A',
            status: quiz.dueAt && new Date(quiz.dueAt) < new Date() ? 'completed' : 'published',
          })
        })
      }
      setExamTemplates(allExams)
    } catch (err) {
      console.error('Failed to fetch exams', err)
    }
  }, [])

  const fetchDashboard = useCallback(async () => {
    try {
      const res = await api.get('/dashboard/instructor')
      setDashboardStats(res.data)
      setAnalytics(prev => ({
        ...prev,
        overallStats: { ...prev.overallStats, totalStudents: res.data.enrollments || 0 },
      }))
    } catch (err) {
      console.error('Failed to fetch dashboard', err)
    }
  }, [])

  return (
    <InstructorContext.Provider value={{
      courses, setCourses, students, examTemplates, setExamTemplates, analytics, dashboardStats,
      fetchCourses, fetchExams, fetchDashboard,
    }}>
      {children}
    </InstructorContext.Provider>
  )
}

export function useInstructor() {
  return useContext(InstructorContext)
}
