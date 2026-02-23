import { getCampusColors } from '../../data/campus-data'

export default function CampusMap({ buildings, selectedBuilding, onBuildingSelect }) {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-green-50 to-blue-50 rounded-lg overflow-hidden border-2 border-gray-200">
      <svg
        viewBox="0 0 800 550"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Roads and Paths */}
        <g id="roads">
          <rect x="130" y="0" width="40" height="550" fill="#94a3b8" opacity="0.3" />
          <line x1="150" y1="0" x2="150" y2="550" stroke="#64748b" strokeWidth="2" strokeDasharray="10,10" />
          <rect x="0" y="210" width="800" height="40" fill="#94a3b8" opacity="0.3" />
          <line x1="0" y1="230" x2="800" y2="230" stroke="#64748b" strokeWidth="2" strokeDasharray="10,10" />
          <rect x="0" y="400" width="800" height="40" fill="#94a3b8" opacity="0.3" />
          <line x1="0" y1="420" x2="800" y2="420" stroke="#64748b" strokeWidth="2" strokeDasharray="10,10" />
        </g>

        {/* Green spaces */}
        <g id="green-spaces">
          <ellipse cx="700" cy="100" rx="60" ry="50" fill="#86efac" opacity="0.4" />
          <ellipse cx="380" cy="500" rx="70" ry="40" fill="#86efac" opacity="0.4" />
          <rect x="340" y="290" width="50" height="50" fill="#86efac" opacity="0.4" rx="5" />
        </g>

        {/* Buildings */}
        <g id="buildings">
          {buildings.map((building) => {
            const colors = getCampusColors(building.type)
            const isSelected = selectedBuilding?.id === building.id

            return (
              <g key={building.id}>
                {/* Selection indicator */}
                {isSelected && (
                  <rect
                    x={building.coordinates.x - 8}
                    y={building.coordinates.y - 8}
                    width={building.coordinates.width + 16}
                    height={building.coordinates.height + 16}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="2"
                    strokeDasharray="8,4"
                    rx="8"
                    className="animate-pulse"
                  />
                )}

                {/* Building structure */}
                <rect
                  x={building.coordinates.x}
                  y={building.coordinates.y}
                  width={building.coordinates.width}
                  height={building.coordinates.height}
                  fill={colors.fill}
                  stroke={isSelected ? '#f59e0b' : colors.stroke}
                  strokeWidth={isSelected ? 4 : 2}
                  rx="4"
                  className="cursor-pointer transition-all duration-200 hover:brightness-110 hover:scale-[1.02]"
                  style={{ transformOrigin: `${building.coordinates.x + building.coordinates.width / 2}px ${building.coordinates.y + building.coordinates.height / 2}px` }}
                  onClick={() => onBuildingSelect(building)}
                />

                {/* Building windows */}
                {building.type !== 'entrance' && (
                  <g opacity="0.6">
                    {Array.from({ length: 3 }).map((_, rowIndex) =>
                      Array.from({ length: 4 }).map((_, colIndex) => (
                        <rect
                          key={`${rowIndex}-${colIndex}`}
                          x={building.coordinates.x + 15 + colIndex * 25}
                          y={building.coordinates.y + 15 + rowIndex * 25}
                          width={12}
                          height={15}
                          fill="#1e293b"
                          opacity="0.2"
                          rx="1"
                        />
                      ))
                    )}
                  </g>
                )}

                {/* Building label */}
                <text
                  x={building.coordinates.x + building.coordinates.width / 2}
                  y={building.coordinates.y + building.coordinates.height / 2}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="white"
                  fontSize="11"
                  fontWeight="600"
                  className="pointer-events-none select-none"
                  style={{ textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}
                >
                  {building.name.split(' ').slice(0, 2).join(' ')}
                </text>
              </g>
            )
          })}
        </g>

        {/* Navigation path */}
        {selectedBuilding?.pathPoints && selectedBuilding.pathPoints.length > 1 && (
          <g id="navigation-path">
            <polyline
              points={selectedBuilding.pathPoints.map(p => `${p.x},${p.y}`).join(' ')}
              fill="none"
              stroke="#f59e0b"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points={selectedBuilding.pathPoints.map(p => `${p.x},${p.y}`).join(' ')}
              fill="none"
              stroke="#fbbf24"
              strokeWidth="2"
              strokeDasharray="8,8"
              strokeLinecap="round"
              className="animate-dash"
            />

            {/* Path direction markers */}
            {selectedBuilding.pathPoints.slice(1).map((point, index) => (
              <circle
                key={index}
                cx={point.x}
                cy={point.y}
                r="6"
                fill="#f59e0b"
                stroke="white"
                strokeWidth="2"
              />
            ))}

            {/* Destination marker */}
            <circle
              cx={selectedBuilding.pathPoints[selectedBuilding.pathPoints.length - 1].x}
              cy={selectedBuilding.pathPoints[selectedBuilding.pathPoints.length - 1].y}
              r="12"
              fill="#f59e0b"
              opacity="0.3"
              className="animate-ping"
            />
          </g>
        )}

        {/* Compass */}
        <g id="compass" transform="translate(750, 30)">
          <circle cx="0" cy="0" r="20" fill="white" stroke="#64748b" strokeWidth="2" opacity="0.9" />
          <text x="0" y="-8" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#ef4444">N</text>
          <polygon points="0,-12 -3,0 0,12 3,0" fill="#ef4444" opacity="0.7" />
        </g>

        {/* Map title */}
        <g id="title">
          <rect x="10" y="10" width="200" height="40" fill="white" opacity="0.95" rx="6" />
          <text x="110" y="25" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#1e293b">
            Campus Map
          </text>
          <text x="110" y="40" textAnchor="middle" fontSize="10" fill="#64748b">
            Interactive Navigation
          </text>
        </g>
      </svg>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm p-3 rounded-lg shadow-lg border border-gray-200">
        <div className="text-xs font-semibold text-gray-700 mb-2">Legend</div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
          {Object.entries({
            entrance: 'Entrance',
            academic: 'Academic',
            lab: 'Laboratory',
            admin: 'Administration',
            service: 'Services'
          }).map(([type, label]) => {
            const colors = getCampusColors(type)
            return (
              <div key={type} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-sm border"
                  style={{ backgroundColor: colors.fill, borderColor: colors.stroke }}
                />
                <span className="text-gray-600">{label}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
