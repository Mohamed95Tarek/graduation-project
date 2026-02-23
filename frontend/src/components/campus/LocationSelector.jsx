import { getCampusColors } from '../../data/campus-data'
import { MapPinIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline'

export default function LocationSelector({ buildings, selectedBuilding, onSelect }) {
  // Group buildings by type
  const groupedBuildings = buildings.reduce((acc, building) => {
    if (!acc[building.type]) {
      acc[building.type] = []
    }
    acc[building.type].push(building)
    return acc
  }, {})

  return (
    <div className="w-full space-y-3">
      <div className="flex items-center gap-2 text-gray-700">
        <MagnifyingGlassIcon className="w-5 h-5" />
        <label className="font-semibold">Select Destination</label>
      </div>

      <select
        value={selectedBuilding?.id || ''}
        onChange={(e) => {
          const building = buildings.find(b => b.id === e.target.value)
          if (building) onSelect(building)
        }}
        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
      >
        <option value="">Choose a location on campus...</option>
        {Object.entries(groupedBuildings).map(([type, buildingsInGroup]) => {
          const colors = getCampusColors(type)
          return (
            <optgroup key={type} label={colors.label}>
              {buildingsInGroup.map((building) => (
                <option key={building.id} value={building.id}>
                  {building.name}
                </option>
              ))}
            </optgroup>
          )
        })}
      </select>

      {/* Quick access buttons */}
      <div className="grid grid-cols-2 gap-2 pt-2">
        {buildings.slice(0, 4).map((building) => {
          const colors = getCampusColors(building.type)
          const isSelected = selectedBuilding?.id === building.id

          return (
            <button
              key={building.id}
              onClick={() => onSelect(building)}
              className={`p-3 rounded-lg border-2 transition-all text-left ${
                isSelected
                  ? 'border-orange-400 bg-orange-50'
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-start gap-2">
                <div
                  className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                  style={{ backgroundColor: colors.fill }}
                />
                <div className="min-w-0">
                  <div className="text-sm font-medium text-gray-900 truncate">
                    {building.name}
                  </div>
                  <div className="text-xs text-gray-500 truncate">
                    {building.type}
                  </div>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
