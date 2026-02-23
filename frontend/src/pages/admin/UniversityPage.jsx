import { useEffect, useState } from 'react'
import { useAdmin } from '../../stores/admin'
import { BuildingLibraryIcon, PlusIcon, TrashIcon, PencilIcon } from '@heroicons/react/24/outline'

export default function UniversityPage() {
  const store = useAdmin()
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({ name: '', head: '', description: '' })

  useEffect(() => {
    store.fetchDepartments()
  }, [])

  function resetForm() {
    setForm({ name: '', head: '', description: '' })
    setShowAddForm(false)
    setEditingId(null)
  }

  async function handleSubmit() {
    if (!form.name) return
    try {
      if (editingId) {
        await store.updateDepartment(editingId, form)
      } else {
        await store.addDepartment(form)
      }
      resetForm()
    } catch (err) {
      console.error('Failed to save department', err)
    }
  }

  function startEdit(dept) {
    setEditingId(dept.id)
    setForm({ name: dept.name, head: dept.head || '', description: dept.description || '' })
    setShowAddForm(true)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">University Management</h1>
          <p className="text-gray-500 mt-1">Manage departments across the institution.</p>
        </div>
        <button onClick={() => { resetForm(); setShowAddForm(true) }}
          className="flex items-center gap-2 px-4 py-2 bg-violet-600 text-white text-sm font-medium rounded-lg hover:bg-violet-700">
          <PlusIcon className="w-4 h-4" /> Add Department
        </button>
      </div>

      {showAddForm && (
        <div className="bg-violet-50 rounded-xl border border-violet-100 p-6 mb-6">
          <h3 className="text-sm font-bold text-gray-900 mb-4">{editingId ? 'Edit Department' : 'New Department'}</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} type="text" placeholder="Department name"
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
            <input value={form.head} onChange={e => setForm(p => ({ ...p, head: e.target.value }))} type="text" placeholder="Head of department"
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
            <input value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} type="text" placeholder="Description"
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
            <div className="flex gap-2">
              <button onClick={handleSubmit} className="px-4 py-2 bg-violet-600 text-white text-sm rounded-lg hover:bg-violet-700">
                {editingId ? 'Update' : 'Add'}
              </button>
              <button onClick={resetForm} className="px-4 py-2 text-gray-600 border border-gray-300 text-sm rounded-lg hover:bg-gray-50">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Department Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {store.departments.map(d => (
          <div key={d.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-violet-100 rounded-lg flex items-center justify-center">
                  <BuildingLibraryIcon className="w-6 h-6 text-violet-600" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">{d.name}</h3>
                  <p className="text-xs text-gray-500">Head: {d.head || 'N/A'}</p>
                </div>
              </div>
              <div className="flex gap-1">
                <button onClick={() => startEdit(d)} className="p-1 text-gray-400 hover:text-violet-600">
                  <PencilIcon className="w-4 h-4" />
                </button>
                <button onClick={() => store.deleteDepartment(d.id)} className="p-1 text-gray-400 hover:text-red-600">
                  <TrashIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
            {d.description && <p className="text-xs text-gray-500">{d.description}</p>}
          </div>
        ))}
        {store.departments.length === 0 && (
          <p className="text-gray-400 col-span-full text-center py-8">No departments yet. Add one above.</p>
        )}
      </div>
    </div>
  )
}
