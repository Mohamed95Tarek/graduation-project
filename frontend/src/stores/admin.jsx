import { createContext, useContext, useState, useCallback } from 'react'
import api from '../services/api'

const AdminContext = createContext()

const defaultSettings = {
  aiModel: 'GPT-4',
  maxQuestionsPerExam: 50,
  autoGradingEnabled: true,
  plagiarismDetection: true,
  notificationsEnabled: true,
  maintenanceMode: false,
  roles: [
    { name: 'Student', permissions: ['view_courses', 'take_exams', 'view_grades'] },
    { name: 'Instructor', permissions: ['manage_courses', 'create_exams', 'view_analytics', 'grade_students'] },
    { name: 'Admin', permissions: ['manage_users', 'manage_system', 'manage_departments', 'view_all'] },
  ],
}

export function AdminProvider({ children }) {
  const [systemStats, setSystemStats] = useState({ totalUsers: 0, totalStudents: 0, totalInstructors: 0, totalAdmins: 0, totalCourses: 0 })
  const [users, setUsers] = useState([])
  const [departments, setDepartments] = useState([])
  const [courses, setCourses] = useState([])
  const [settings, setSettings] = useState(defaultSettings)
  const [enrollments, setEnrollments] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchStats = useCallback(async () => {
    try {
      const res = await api.get('/dashboard/admin')
      setSystemStats(res.data)
    } catch (err) {
      console.error('Failed to fetch stats', err)
    }
  }, [])

  const fetchUsers = useCallback(async () => {
    try {
      const res = await api.get('/admin/users')
      setUsers(res.data.map(u => ({
        id: u.id,
        name: u.name,
        email: u.email,
        role: u.role.toLowerCase(),
        status: u.enabled ? 'active' : 'inactive',
      })))
    } catch (err) {
      console.error('Failed to fetch users', err)
    }
  }, [])

  const fetchCourses = useCallback(async () => {
    try {
      const res = await api.get('/courses')
      setCourses(res.data)
    } catch (err) {
      console.error('Failed to fetch courses', err)
    }
  }, [])

  const createCourse = useCallback(async (payload) => {
    setLoading(true)
    try {
      await api.post('/courses', payload)
      await fetchCourses()
    } finally {
      setLoading(false)
    }
  }, [fetchCourses])

  const updateCourse = useCallback(async (id, payload) => {
    await api.put(`/courses/${id}`, payload)
    await fetchCourses()
  }, [fetchCourses])

  const deleteCourse = useCallback(async (id) => {
    await api.delete(`/courses/${id}`)
    setCourses(prev => prev.filter(c => c.id !== id))
  }, [])

  const assignInstructor = useCallback(async (courseId, instructorId) => {
    await api.post(`/courses/${courseId}/assign-instructor/${instructorId}`)
    await fetchCourses()
  }, [fetchCourses])

  const assignStudent = useCallback(async (courseId, studentId) => {
    await api.post(`/enrollments/${courseId}/add/${studentId}`)
    await fetchCourses()
  }, [fetchCourses])

  const fetchCourseEnrollments = useCallback(async (courseId) => {
    if (!courseId) { setEnrollments([]); return }
    try {
      const res = await api.get(`/enrollments/${courseId}`)
      setEnrollments(res.data)
    } catch (err) {
      console.error('Failed to fetch enrollments', err)
      setEnrollments([])
    }
  }, [])

  const addUser = useCallback(async (userData) => {
    setLoading(true)
    try {
      await api.post('/admin/users', {
        name: userData.name,
        email: userData.email,
        password: userData.password,
        role: userData.role.toUpperCase(),
      })
      await fetchUsers()
    } finally {
      setLoading(false)
    }
  }, [fetchUsers])

  const deleteUser = useCallback(async (id) => {
    try {
      await api.delete(`/admin/users/${id}`)
      setUsers(prev => prev.filter(u => u.id !== id))
    } catch (err) {
      console.error('Failed to delete user', err)
    }
  }, [])

  const fetchDepartments = useCallback(async () => {
    try {
      const res = await api.get('/departments')
      setDepartments(res.data)
    } catch (err) {
      console.error('Failed to fetch departments', err)
    }
  }, [])

  const addDepartment = useCallback(async (data) => {
    await api.post('/departments', data)
    await fetchDepartments()
  }, [fetchDepartments])

  const updateDepartment = useCallback(async (id, data) => {
    await api.put(`/departments/${id}`, data)
    await fetchDepartments()
  }, [fetchDepartments])

  const deleteDepartment = useCallback(async (id) => {
    await api.delete(`/departments/${id}`)
    await fetchDepartments()
  }, [fetchDepartments])

  const fetchSettings = useCallback(async () => {
    try {
      const res = await api.get('/admin/settings')
      if (Object.keys(res.data).length > 0) {
        setSettings(prev => {
          const updated = { ...prev }
          Object.entries(res.data).forEach(([key, value]) => {
            if (value === 'true' || value === 'false') {
              updated[key] = value === 'true'
            } else if (!isNaN(value) && value !== '') {
              updated[key] = Number(value)
            } else {
              updated[key] = value
            }
          })
          return updated
        })
      }
    } catch (err) {
      console.error('Failed to fetch settings', err)
    }
  }, [])

  const saveSettings = useCallback(async (data) => {
    const toSave = {}
    Object.entries(data).forEach(([key, value]) => {
      if (key !== 'roles') {
        toSave[key] = String(value)
      }
    })
    await api.put('/admin/settings', toSave)
  }, [])

  return (
    <AdminContext.Provider value={{
      systemStats, users, departments, courses, enrollments, settings, loading,
      setSettings, deleteUser, addUser,
      fetchStats, fetchUsers, fetchDepartments, fetchSettings, fetchCourses, saveSettings,
      addDepartment, updateDepartment, deleteDepartment,
      createCourse, updateCourse, deleteCourse, assignInstructor, assignStudent, fetchCourseEnrollments,
    }}>
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  return useContext(AdminContext)
}
