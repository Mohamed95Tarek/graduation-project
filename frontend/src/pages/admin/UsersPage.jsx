import { useState, useMemo, useEffect } from 'react'
import { useAdmin } from '../../stores/admin'
import { PlusIcon, TrashIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline'

export default function UsersPage() {
  const store = useAdmin()
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [showAddForm, setShowAddForm] = useState(false)
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', role: 'student' })
  const [error, setError] = useState('')

  useEffect(() => {
    store.fetchUsers()
  }, [])

  const filteredUsers = useMemo(() => {
    return store.users.filter(u => {
      const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
      const matchRole = roleFilter === 'all' || u.role === roleFilter
      return matchSearch && matchRole
    })
  }, [store.users, search, roleFilter])

  async function addUser() {
    if (newUser.name && newUser.email && newUser.password) {
      setError('')
      try {
        await store.addUser({ ...newUser })
        setNewUser({ name: '', email: '', password: '', role: 'student' })
        setShowAddForm(false)
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to create user. Email may already exist.')
      }
    }
  }

  function updateNewUser(field, value) {
    setNewUser(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-500 mt-1">Manage students and instructors.</p>
        </div>
        <button onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 px-4 py-2 bg-violet-600 text-white text-sm font-medium rounded-lg hover:bg-violet-700"
        >
          <PlusIcon className="w-4 h-4" /> Add User
        </button>
      </div>

      {/* Add Form */}
      {showAddForm && (
        <div className="bg-violet-50 rounded-xl border border-violet-100 p-6 mb-6">
          <h3 className="text-sm font-bold text-gray-900 mb-4">New User</h3>
          {error && <p className="text-red-600 text-sm mb-3">{error}</p>}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <input value={newUser.name} onChange={e => updateNewUser('name', e.target.value)} type="text" placeholder="Full name"
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
            <input value={newUser.email} onChange={e => updateNewUser('email', e.target.value)} type="email" placeholder="Email"
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
            <input value={newUser.password} onChange={e => updateNewUser('password', e.target.value)} type="password" placeholder="Password"
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
            <select value={newUser.role} onChange={e => updateNewUser('role', e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 outline-none">
              <option value="student">Student</option>
              <option value="instructor">Instructor</option>
              <option value="admin">Admin</option>
            </select>
            <div className="flex gap-2">
              <button onClick={addUser} disabled={store.loading}
                className="px-4 py-2 bg-violet-600 text-white text-sm rounded-lg hover:bg-violet-700 disabled:opacity-50">
                {store.loading ? 'Adding...' : 'Add'}
              </button>
              <button onClick={() => setShowAddForm(false)} className="px-4 py-2 text-gray-600 border border-gray-300 text-sm rounded-lg hover:bg-gray-50">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-[200px]">
          <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" />
          <input value={search} onChange={e => setSearch(e.target.value)} type="text" placeholder="Search users..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
        </div>
        <select value={roleFilter} onChange={e => setRoleFilter(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 outline-none">
          <option value="all">All Roles</option>
          <option value="student">Students</option>
          <option value="instructor">Instructors</option>
          <option value="admin">Admins</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-3 px-4 font-semibold text-gray-600">Name</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-600">Email</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-600">Role</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-600">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(u => (
                <tr key={u.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-900">{u.name}</td>
                  <td className="py-3 px-4 text-gray-600">{u.email}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium capitalize ${
                      u.role === 'instructor' ? 'bg-emerald-100 text-emerald-700' :
                      u.role === 'admin' ? 'bg-violet-100 text-violet-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>{u.role}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium capitalize ${
                      u.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                    }`}>{u.status}</span>
                  </td>
                  <td className="py-3 px-4">
                    <button onClick={() => store.deleteUser(u.id)} className="p-1 text-gray-400 hover:text-red-600">
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr><td colSpan="5" className="py-8 text-center text-gray-400">No users found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
