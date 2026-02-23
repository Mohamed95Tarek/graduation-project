export const campusBuildings = [
  {
    id: 'main-entrance',
    name: 'Main Entrance',
    type: 'entrance',
    description: 'Primary campus entrance with security checkpoint',
    coordinates: { x: 50, y: 450, width: 80, height: 40 },
    pathPoints: [{ x: 90, y: 470 }],
    details: {
      openHours: '24/7',
      facilities: ['Security', 'Information Desk', 'Visitor Registration']
    }
  },
  {
    id: 'engineering-building',
    name: 'Engineering Building A',
    type: 'academic',
    description: 'Main engineering classrooms and lecture halls',
    coordinates: { x: 200, y: 380, width: 120, height: 100 },
    pathPoints: [
      { x: 90, y: 470 },
      { x: 150, y: 470 },
      { x: 150, y: 430 },
      { x: 260, y: 430 }
    ],
    details: {
      openHours: '7:00 AM - 10:00 PM',
      capacity: '1500 students',
      facilities: ['Lecture Halls (EA-101 to EA-120)', 'Study Rooms', 'Computer Labs', 'Cafeteria'],
      contact: 'eng-building-a@university.edu'
    }
  },
  {
    id: 'computer-lab',
    name: 'Computer Science Lab',
    type: 'lab',
    description: 'Advanced computing and programming laboratories',
    coordinates: { x: 400, y: 380, width: 100, height: 80 },
    floor: '2nd Floor, CS Building',
    pathPoints: [
      { x: 90, y: 470 },
      { x: 150, y: 470 },
      { x: 150, y: 420 },
      { x: 450, y: 420 }
    ],
    details: {
      openHours: '8:00 AM - 9:00 PM',
      capacity: '200 workstations',
      facilities: ['High-Performance Computing', 'Software Development Lab', 'AI/ML Lab', 'Networking Lab'],
      contact: 'cs-lab@university.edu'
    }
  },
  {
    id: 'library',
    name: 'Central Library',
    type: 'academic',
    description: 'Main university library and study center',
    coordinates: { x: 580, y: 360, width: 140, height: 120 },
    pathPoints: [
      { x: 90, y: 470 },
      { x: 150, y: 470 },
      { x: 150, y: 340 },
      { x: 650, y: 340 },
      { x: 650, y: 420 }
    ],
    details: {
      openHours: '6:00 AM - 12:00 AM',
      capacity: '2000 students',
      facilities: ['Reading Rooms', 'Digital Library', 'Group Study Rooms', 'Research Archives'],
      contact: 'library@university.edu'
    }
  },
  {
    id: 'admin-office',
    name: 'Administration Office',
    type: 'admin',
    description: 'Student affairs and administrative services',
    coordinates: { x: 200, y: 200, width: 110, height: 90 },
    pathPoints: [
      { x: 90, y: 470 },
      { x: 150, y: 470 },
      { x: 150, y: 245 },
      { x: 255, y: 245 }
    ],
    details: {
      openHours: '8:00 AM - 5:00 PM (Mon-Fri)',
      facilities: ['Student Records', 'Admissions', 'Financial Aid', 'Registrar'],
      contact: 'admin@university.edu'
    }
  },
  {
    id: 'science-lab',
    name: 'Science Laboratory Complex',
    type: 'lab',
    description: 'Physics, Chemistry, and Biology laboratories',
    coordinates: { x: 400, y: 180, width: 120, height: 100 },
    pathPoints: [
      { x: 90, y: 470 },
      { x: 150, y: 470 },
      { x: 150, y: 230 },
      { x: 460, y: 230 }
    ],
    details: {
      openHours: '8:00 AM - 8:00 PM',
      capacity: '500 students',
      facilities: ['Physics Lab', 'Chemistry Lab', 'Biology Lab', 'Research Equipment'],
      contact: 'science-lab@university.edu'
    }
  },
  {
    id: 'student-services',
    name: 'Student Services Center',
    type: 'service',
    description: 'Counseling, career services, and student support',
    coordinates: { x: 580, y: 180, width: 100, height: 80 },
    pathPoints: [
      { x: 90, y: 470 },
      { x: 150, y: 470 },
      { x: 150, y: 220 },
      { x: 630, y: 220 }
    ],
    details: {
      openHours: '9:00 AM - 6:00 PM (Mon-Fri)',
      facilities: ['Career Counseling', 'Mental Health Services', 'Academic Advising', 'International Student Office'],
      contact: 'student-services@university.edu'
    }
  },
  {
    id: 'cafeteria',
    name: 'Campus Cafeteria',
    type: 'service',
    description: 'Main dining facility and food court',
    coordinates: { x: 50, y: 200, width: 90, height: 80 },
    pathPoints: [
      { x: 90, y: 470 },
      { x: 95, y: 240 }
    ],
    details: {
      openHours: '7:00 AM - 9:00 PM',
      capacity: '800 seats',
      facilities: ['Food Court', 'Coffee Shop', 'Convenience Store', 'Outdoor Seating'],
      contact: 'dining@university.edu'
    }
  },
  {
    id: 'sports-complex',
    name: 'Sports & Recreation Center',
    type: 'service',
    description: 'Athletic facilities and gymnasium',
    coordinates: { x: 50, y: 50, width: 120, height: 90 },
    pathPoints: [
      { x: 90, y: 470 },
      { x: 110, y: 95 }
    ],
    details: {
      openHours: '6:00 AM - 10:00 PM',
      capacity: '1000 students',
      facilities: ['Gymnasium', 'Swimming Pool', 'Tennis Courts', 'Fitness Center'],
      contact: 'sports@university.edu'
    }
  },
  {
    id: 'medical-center',
    name: 'Health & Medical Center',
    type: 'service',
    description: 'Campus medical clinic and emergency services',
    coordinates: { x: 250, y: 50, width: 90, height: 70 },
    pathPoints: [
      { x: 90, y: 470 },
      { x: 150, y: 470 },
      { x: 150, y: 85 },
      { x: 295, y: 85 }
    ],
    details: {
      openHours: '24/7 Emergency, 8:00 AM - 6:00 PM Regular',
      facilities: ['General Practice', 'Emergency Care', 'Pharmacy', 'Dental Clinic'],
      contact: 'health@university.edu'
    }
  }
]

export function getCampusColors(type) {
  const colors = {
    entrance: { fill: '#10b981', stroke: '#059669', label: 'Entrance' },
    academic: { fill: '#3b82f6', stroke: '#2563eb', label: 'Academic' },
    lab: { fill: '#8b5cf6', stroke: '#7c3aed', label: 'Laboratory' },
    admin: { fill: '#f59e0b', stroke: '#d97706', label: 'Administration' },
    service: { fill: '#ec4899', stroke: '#db2777', label: 'Services' }
  }
  return colors[type]
}
