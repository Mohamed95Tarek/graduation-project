import { getCampusColors } from '../../data/campus-data'
import {
  BuildingOffice2Icon,
  ClockIcon,
  UserGroupIcon,
  PhoneIcon,
  InformationCircleIcon,
  MapPinIcon,
} from '@heroicons/react/24/outline'

export default function LocationDetails({ building }) {
  if (!building) {
    return (
      <div className="h-full flex items-center justify-center bg-white rounded-lg shadow-md border border-gray-200">
        <div className="text-center py-12 px-4">
          <MapPinIcon className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500">Select a location to view details</p>
          <p className="text-sm text-gray-400 mt-2">
            Choose a destination from the map or dropdown menu
          </p>
        </div>
      </div>
    )
  }

  const colors = getCampusColors(building.type)

  return (
    <div className="h-full bg-white rounded-lg shadow-md border border-gray-200 overflow-auto">
      {/* Header */}
      <div className="p-5 border-b border-gray-100">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <BuildingOffice2Icon className="w-5 h-5 flex-shrink-0" style={{ color: colors.fill }} />
              <span className="break-words">{building.name}</span>
            </h3>
            <p className="text-sm text-gray-500 mt-1">{building.description}</p>
          </div>
          <span
            className="text-xs font-medium px-2.5 py-1 rounded-full border flex-shrink-0"
            style={{ borderColor: colors.stroke, color: colors.stroke }}
          >
            {colors.label}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        {/* Navigation Status */}
        <div className="bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <div className="bg-orange-500 rounded-full p-2">
              <MapPinIcon className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <div className="font-semibold text-gray-900">Navigation Active</div>
              <div className="text-sm text-gray-600 mt-1">
                Follow the highlighted path from the main entrance
              </div>
            </div>
          </div>
        </div>

        <hr className="border-gray-200" />

        {/* Location Information */}
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <ClockIcon className="w-5 h-5 text-gray-500 mt-0.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-gray-700">Operating Hours</div>
              <div className="text-sm text-gray-600 break-words">
                {building.details.openHours || 'Contact for hours'}
              </div>
            </div>
          </div>

          {building.floor && (
            <div className="flex items-start gap-3">
              <InformationCircleIcon className="w-5 h-5 text-gray-500 mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-700">Floor</div>
                <div className="text-sm text-gray-600 break-words">{building.floor}</div>
              </div>
            </div>
          )}

          {building.details.capacity && (
            <div className="flex items-start gap-3">
              <UserGroupIcon className="w-5 h-5 text-gray-500 mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-700">Capacity</div>
                <div className="text-sm text-gray-600 break-words">{building.details.capacity}</div>
              </div>
            </div>
          )}

          {building.details.contact && (
            <div className="flex items-start gap-3">
              <PhoneIcon className="w-5 h-5 text-gray-500 mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-700">Contact</div>
                <div className="text-sm text-gray-600 break-words break-all">
                  {building.details.contact}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Facilities */}
        {building.details.facilities && building.details.facilities.length > 0 && (
          <>
            <hr className="border-gray-200" />
            <div>
              <div className="text-sm font-semibold text-gray-700 mb-3">Available Facilities</div>
              <div className="flex flex-wrap gap-2">
                {building.details.facilities.map((facility) => (
                  <span
                    key={facility}
                    className="text-xs bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full"
                  >
                    {facility}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Instructions */}
        <hr className="border-gray-200" />
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="text-sm font-semibold text-blue-900 mb-2">How to get there:</div>
          <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
            <li>Start from the Main Entrance (highlighted in green)</li>
            <li>Follow the orange animated path on the map</li>
            <li>Look for the orange markers along the route</li>
            <li>Your destination will be pulsing on the map</li>
          </ol>
        </div>
      </div>
    </div>
  )
}
