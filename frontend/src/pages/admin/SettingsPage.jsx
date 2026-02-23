import { useState, useEffect } from 'react'
import { useAdmin } from '../../stores/admin'
import { CpuChipIcon, ShieldCheckIcon } from '@heroicons/react/24/outline'

export default function SettingsPage() {
  const store = useAdmin()
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    store.fetchSettings()
  }, [])

  async function saveSettings() {
    setSaving(true)
    try {
      await store.saveSettings(store.settings)
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    } catch (err) {
      console.error('Failed to save settings', err)
    } finally {
      setSaving(false)
    }
  }

  function toggleSetting(key) {
    store.setSettings(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">System Settings</h1>
        <p className="text-gray-500 mt-1">Configure AI settings and manage permissions.</p>
      </div>

      {saved && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
          <p className="text-green-800 font-medium text-sm">Settings saved successfully!</p>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* AI Settings */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-6">
            <CpuChipIcon className="w-5 h-5 text-violet-600" />
            <h2 className="text-lg font-bold text-gray-900">AI Configuration</h2>
          </div>
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">AI Model</label>
              <select value={store.settings.aiModel} onChange={e => store.setSettings(prev => ({ ...prev, aiModel: e.target.value }))}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 outline-none">
                <option>GPT-4</option>
                <option>GPT-3.5</option>
                <option>Claude</option>
                <option>Custom Model</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Max Questions per Exam</label>
              <input value={store.settings.maxQuestionsPerExam} onChange={e => store.setSettings(prev => ({ ...prev, maxQuestionsPerExam: Number(e.target.value) }))} type="number" min="10" max="200"
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
            </div>
            <div className="space-y-3">
              {[
                { key: 'autoGradingEnabled', label: 'Auto Grading', color: 'bg-violet-600' },
                { key: 'plagiarismDetection', label: 'Plagiarism Detection', color: 'bg-violet-600' },
                { key: 'notificationsEnabled', label: 'Notifications', color: 'bg-violet-600' },
                { key: 'maintenanceMode', label: 'Maintenance Mode', color: 'bg-red-500' },
              ].map(item => (
                <label key={item.key} className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">{item.label}</span>
                  <button onClick={() => toggleSetting(item.key)}
                    className={`w-11 h-6 rounded-full transition-colors relative ${store.settings[item.key] ? item.color : 'bg-gray-300'}`}>
                    <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${store.settings[item.key] ? 'left-5.5' : 'left-0.5'}`}></span>
                  </button>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Roles & Permissions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-6">
            <ShieldCheckIcon className="w-5 h-5 text-violet-600" />
            <h2 className="text-lg font-bold text-gray-900">Roles & Permissions</h2>
          </div>
          <div className="space-y-6">
            {store.settings.roles.map(role => (
              <div key={role.name} className="border border-gray-200 rounded-lg p-4">
                <h3 className="text-sm font-bold text-gray-900 mb-3">{role.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {role.permissions.map(p => (
                    <span key={p}
                      className="px-2.5 py-1 bg-violet-50 text-violet-700 text-xs rounded-full font-medium"
                    >{p.replace(/_/g, ' ')}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button onClick={saveSettings} disabled={saving}
          className="px-8 py-2.5 bg-violet-600 text-white text-sm font-medium rounded-lg hover:bg-violet-700 transition-colors disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>
    </div>
  )
}
