import { useState } from 'react'
import { campusBuildings } from '../../data/campus-data'
import CampusMap from '../../components/campus/CampusMap'
import LocationSelector from '../../components/campus/LocationSelector'
import LocationDetails from '../../components/campus/LocationDetails'

export default function CampusMapPage() {
  const [selectedBuilding, setSelectedBuilding] = useState(null)

  const handleBuildingSelect = (building) => {
    setSelectedBuilding(building)
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Campus Navigation</h1>
        <p className="text-sm text-gray-600 mt-1">Interactive campus map and building directory</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" style={{ height: 'calc(100vh - 200px)' }}>
        {/* Left Panel - Map */}
        <div className="lg:col-span-2 min-h-[400px]">
          <CampusMap
            buildings={campusBuildings}
            selectedBuilding={selectedBuilding}
            onBuildingSelect={handleBuildingSelect}
          />
        </div>

        {/* Right Panel - Controls and Details */}
        <div className="lg:col-span-1 space-y-6 overflow-auto">
          {/* Location Selector */}
          <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
            <LocationSelector
              buildings={campusBuildings}
              selectedBuilding={selectedBuilding}
              onSelect={handleBuildingSelect}
            />
          </div>

          {/* Location Details */}
          <div className="min-h-[400px]">
            <LocationDetails building={selectedBuilding} />
          </div>
        </div>
      </div>
    </div>
  )
}
