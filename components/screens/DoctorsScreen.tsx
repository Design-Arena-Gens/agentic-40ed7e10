import { useState } from 'react'
import { ArrowLeft, Search, SlidersHorizontal, MapPin, Star, Clock } from 'lucide-react'
import BottomNav from '../BottomNav'

interface DoctorsScreenProps {
  onNavigate: (screen: string) => void
  onSelectDoctor: (doctor: any) => void
}

const specialties = ['All', 'Cardiologist', 'Dentist', 'Pediatrician', 'Orthopedist', 'Dermatologist']

const doctors = [
  {
    id: 1,
    name: 'Dr. Sarah Johnson',
    specialty: 'Cardiologist',
    rating: 4.9,
    reviews: 127,
    experience: '15 years',
    distance: '2.5 km',
    avatar: '👩‍⚕️',
    available: true,
    fee: '$50',
  },
  {
    id: 2,
    name: 'Dr. Michael Chen',
    specialty: 'Orthopedist',
    rating: 4.8,
    reviews: 94,
    experience: '12 years',
    distance: '3.8 km',
    avatar: '👨‍⚕️',
    available: true,
    fee: '$45',
  },
  {
    id: 3,
    name: 'Dr. Emily Rodriguez',
    specialty: 'Pediatrician',
    rating: 5.0,
    reviews: 156,
    experience: '18 years',
    distance: '1.2 km',
    avatar: '👩‍⚕️',
    available: false,
    fee: '$55',
  },
  {
    id: 4,
    name: 'Dr. James Wilson',
    specialty: 'Dermatologist',
    rating: 4.7,
    reviews: 88,
    experience: '10 years',
    distance: '4.5 km',
    avatar: '👨‍⚕️',
    available: true,
    fee: '$60',
  },
]

export default function DoctorsScreen({ onNavigate, onSelectDoctor }: DoctorsScreenProps) {
  const [selectedSpecialty, setSelectedSpecialty] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSpecialty = selectedSpecialty === 'All' || doctor.specialty === selectedSpecialty
    const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesSpecialty && matchesSearch
  })

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 shadow-sm">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => onNavigate('home')}
            className="p-2 -ml-2 active:scale-95 transition-transform"
          >
            <ArrowLeft size={24} className="text-text-primary" />
          </button>
          <h1 className="text-heading-md text-text-primary flex-1">Find Doctors</h1>
          <button className="p-2 bg-background rounded-input">
            <SlidersHorizontal size={20} className="text-text-primary" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="bg-background rounded-input px-4 py-3 flex items-center gap-3">
          <Search size={20} className="text-text-secondary" />
          <input
            type="text"
            placeholder="Search doctors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent outline-none text-body text-text-primary placeholder:text-text-secondary"
          />
        </div>
      </div>

      {/* Specialties Filter */}
      <div className="px-6 py-4 overflow-x-auto">
        <div className="flex gap-2">
          {specialties.map((specialty) => (
            <button
              key={specialty}
              onClick={() => setSelectedSpecialty(specialty)}
              className={`px-5 py-2 rounded-chip text-caption whitespace-nowrap transition-all ${
                selectedSpecialty === specialty
                  ? 'bg-primary text-white font-semibold'
                  : 'bg-white text-text-secondary border border-gray-200'
              }`}
            >
              {specialty}
            </button>
          ))}
        </div>
      </div>

      {/* Doctors List */}
      <div className="px-6 space-y-4">
        {filteredDoctors.map((doctor) => (
          <div
            key={doctor.id}
            onClick={() => onSelectDoctor(doctor)}
            className="bg-white rounded-card p-4 shadow-custom active:scale-95 transition-transform cursor-pointer"
          >
            <div className="flex gap-4">
              <div className="text-5xl">{doctor.avatar}</div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-body font-semibold text-text-primary">
                      {doctor.name}
                    </h3>
                    <p className="text-caption text-text-secondary">
                      {doctor.specialty}
                    </p>
                  </div>
                  {doctor.available && (
                    <span className="px-3 py-1 bg-success/10 text-success text-caption font-medium rounded-chip">
                      Available
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-4 mb-3">
                  <div className="flex items-center gap-1">
                    <Star size={16} className="text-warning fill-warning" />
                    <span className="text-caption font-semibold text-text-primary">
                      {doctor.rating}
                    </span>
                    <span className="text-caption text-text-secondary">
                      ({doctor.reviews})
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={16} className="text-text-secondary" />
                    <span className="text-caption text-text-secondary">
                      {doctor.experience}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-text-secondary">
                    <MapPin size={16} />
                    <span className="text-caption">{doctor.distance}</span>
                  </div>
                  <span className="text-body font-semibold text-primary">
                    {doctor.fee}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <BottomNav active="home" onNavigate={onNavigate} />
    </div>
  )
}
