import { useState, useMemo, useEffect } from 'react'
import { useAdmin } from '../../stores/admin'
import { PlusIcon, TrashIcon, PencilIcon, MagnifyingGlassIcon, UserPlusIcon } from '@heroicons/react/24/outline'

export default function CoursesPage() {
  const store = useAdmin()
  const [search, setSearch] = useState('')
  const [levelFilter, setLevelFilter] = useState('all')
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')
  const [enrollCourseId, setEnrollCourseId] = useState('')
  const [enrollStudentId, setEnrollStudentId] = useState('')
  const [enrollMsg, setEnrollMsg] = useState('')
  const [enrollError, setEnrollError] = useState('')
  const [newCourse, setNewCourse] = useState({
    title: '',
    description: '',
    level: '100',
    subject: '',
    term: '',
    section: '',
    published: false,
    instructorId: null,
  })

  useEffect(() => {
    store.fetchCourses()
    store.fetchUsers()
  }, [])

  const filteredCourses = useMemo(() => {
    return store.courses.filter(c => {
      const matchSearch =
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        (c.subject || '').toLowerCase().includes(search.toLowerCase()) ||
        (c.instructor?.name || '').toLowerCase().includes(search.toLowerCase())
      const matchLevel = levelFilter === 'all' || c.level === levelFilter
      return matchSearch && matchLevel
    })
  }, [store.courses, search, levelFilter])

  async function saveCourse() {
    if (newCourse.title && newCourse.subject && newCourse.term) {
      setError('')
      try {
        if (editingId) {
          await store.updateCourse(editingId, newCourse)
          setEditingId(null)
        } else {
          await store.createCourse(newCourse)
        }
        setNewCourse({
          title: '',
          description: '',
          level: '100',
          subject: '',
          term: '',
          section: '',
          published: false,
          instructorId: null,
        })
        setShowAddForm(false)
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to save course.')
      }
    }
  }

  function editCourse(course) {
    setEditingId(course.id)
    setNewCourse({
      title: course.title,
      description: course.description || '',
      level: course.level || '100',
      subject: course.subject || '',
      term: course.term || '',
      section: course.section || '',
      published: course.published || false,
      instructorId: course.instructor?.id || null,
    })
    setShowAddForm(true)
  }

  function cancelEdit() {
    setEditingId(null)
    setNewCourse({
      title: '',
      description: '',
      level: '100',
      subject: '',
      term: '',
      section: '',
      published: false,
      instructorId: null,
    })
    setShowAddForm(false)
  }

  const instructors = store.users.filter(u => u.role === 'instructor')
  const students = store.users.filter(u => u.role === 'student')

  useEffect(() => {
    if (enrollCourseId) {
      store.fetchCourseEnrollments(enrollCourseId)
    }
  }, [enrollCourseId])

  async function handleEnroll() {
    if (!enrollCourseId || !enrollStudentId) {
      setEnrollError('Please select both a course and a student.')
      setEnrollMsg('')
      return
    }
    setEnrollError('')
    setEnrollMsg('')
    try {
      await store.assignStudent(enrollCourseId, enrollStudentId)
      setEnrollMsg('Student enrolled successfully!')
      setEnrollStudentId('')
      store.fetchCourseEnrollments(enrollCourseId)
    } catch (err) {
      setEnrollError(err.response?.data?.message || 'Enrollment failed. The student may already be enrolled.')
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Course Management</h1>
          <p className="text-gray-500 mt-1">Create and manage courses, assign instructors, and enroll students.</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 px-4 py-2 bg-violet-600 text-white text-sm font-medium rounded-lg hover:bg-violet-700"
        >
          <PlusIcon className="w-4 h-4" /> Add Course
        </button>
      </div>

      {/* Add/Edit Form */}
      {showAddForm && (
        <div className="bg-violet-50 rounded-xl border border-violet-100 p-6 mb-6">
          <h3 className="text-sm font-bold text-gray-900 mb-4">{editingId ? 'Edit Course' : 'New Course'}</h3>
          {error && <p className="text-red-600 text-sm mb-3">{error}</p>}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <input
              value={newCourse.title}
              onChange={e => setNewCourse({ ...newCourse, title: e.target.value })}
              type="text"
              placeholder="Course title"
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 outline-none"
            />
            <input
              value={newCourse.subject}
              onChange={e => setNewCourse({ ...newCourse, subject: e.target.value })}
              type="text"
              placeholder="Subject"
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 outline-none"
            />
            <input
              value={newCourse.level}
              onChange={e => setNewCourse({ ...newCourse, level: e.target.value })}
              type="text"
              placeholder="Level (e.g., 100, 200)"
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 outline-none"
            />
            <input
              value={newCourse.term}
              onChange={e => setNewCourse({ ...newCourse, term: e.target.value })}
              type="text"
              placeholder="Term/Semester"
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 outline-none"
            />
            <input
              value={newCourse.section}
              onChange={e => setNewCourse({ ...newCourse, section: e.target.value })}
              type="text"
              placeholder="Section"
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 outline-none"
            />
            <select
              value={newCourse.instructorId || ''}
              onChange={e => setNewCourse({ ...newCourse, instructorId: e.target.value ? Number(e.target.value) : null })}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 outline-none"
            >
              <option value="">-- Assign Instructor --</option>
              {instructors.map(i => (
                <option key={i.id} value={i.id}>
                  {i.name} ({i.email})
                </option>
              ))}
            </select>
            <textarea
              value={newCourse.description}
              onChange={e => setNewCourse({ ...newCourse, description: e.target.value })}
              placeholder="Description (optional)"
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 outline-none col-span-2"
              rows="2"
            />
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={newCourse.published}
                onChange={e => setNewCourse({ ...newCourse, published: e.target.checked })}
                className="rounded"
                id="published"
              />
              <label htmlFor="published" className="text-sm text-gray-700">
                Published
              </label>
            </div>
            <div className="flex gap-2 col-span-3">
              <button
                onClick={saveCourse}
                disabled={store.loading}
                className="px-4 py-2 bg-violet-600 text-white text-sm rounded-lg hover:bg-violet-700 disabled:opacity-50"
              >
                {store.loading ? 'Saving...' : editingId ? 'Update' : 'Create'}
              </button>
              <button
                onClick={cancelEdit}
                className="px-4 py-2 text-gray-600 border border-gray-300 text-sm rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-[200px]">
          <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            type="text"
            placeholder="Search courses..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 outline-none"
          />
        </div>
        <select
          value={levelFilter}
          onChange={e => setLevelFilter(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 outline-none"
        >
          <option value="all">All Levels</option>
          <option value="100">100</option>
          <option value="200">200</option>
          <option value="300">300</option>
          <option value="400">400</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-3 px-4 font-semibold text-gray-600">Title</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-600">Subject</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-600">Level</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-600">Instructor</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-600">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCourses.map(c => (
                <tr key={c.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-900">{c.title}</td>
                  <td className="py-3 px-4 text-gray-600">{c.subject || '—'}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-700">
                      {c.level}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{c.instructor?.name || 'Unassigned'}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-0.5 rounded text-xs font-medium ${
                        c.published ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {c.published ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td className="py-3 px-4 flex gap-2">
                    <button
                      onClick={() => editCourse(c)}
                      className="p-1 text-gray-400 hover:text-violet-600"
                    >
                      <PencilIcon className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => store.deleteCourse(c.id)}
                      className="p-1 text-gray-400 hover:text-red-600"
                    >
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredCourses.length === 0 && (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-gray-400">
                    No courses found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Enroll Student Section */}
      <div className="mt-10">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <UserPlusIcon className="w-5 h-5" /> Enroll Student in Course
        </h2>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex flex-wrap gap-3 items-end">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm font-medium text-gray-700 mb-1">Course</label>
              <select
                value={enrollCourseId}
                onChange={e => { setEnrollCourseId(e.target.value); setEnrollMsg(''); setEnrollError('') }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 outline-none"
              >
                <option value="">Select Course</option>
                {store.courses.map(c => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
            </div>
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm font-medium text-gray-700 mb-1">Student</label>
              <select
                value={enrollStudentId}
                onChange={e => { setEnrollStudentId(e.target.value); setEnrollMsg(''); setEnrollError('') }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 outline-none"
              >
                <option value="">Select Student</option>
                {students.map(s => (
                  <option key={s.id} value={s.id}>{s.name} ({s.email})</option>
                ))}
              </select>
            </div>
            <button
              onClick={handleEnroll}
              className="px-5 py-2 bg-violet-600 text-white text-sm font-medium rounded-lg hover:bg-violet-700"
            >
              Enroll
            </button>
          </div>
          {enrollMsg && <p className="mt-3 text-sm text-green-600">{enrollMsg}</p>}
          {enrollError && <p className="mt-3 text-sm text-red-600">{enrollError}</p>}

          {enrollCourseId && (
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-2">
                Current Enrollments
              </h3>
              {store.enrollments.length === 0 ? (
                <p className="text-sm text-gray-400">No students enrolled yet.</p>
              ) : (
                <ul className="divide-y divide-gray-100">
                  {store.enrollments.map(e => (
                    <li key={e.id} className="py-2 flex items-center justify-between text-sm">
                      <span className="text-gray-800">{e.student?.name} ({e.student?.email})</span>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        e.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {e.status}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
