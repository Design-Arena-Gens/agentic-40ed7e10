import { ArrowLeft, Search, MapPin, Star, Phone, Navigation, Bed } from 'lucide-react'

interface HospitalsScreenProps {
  onNavigate: (screen: string) => void
}

const hospitals = [
  {
    id: 1,
    name: 'City Medical Center',
    specialty: 'Multi-specialty Hospital',
    rating: 4.8,
    reviews: 456,
    distance: '1.5 km',
    beds: '250+ beds',
    emergency: true,
    image: '🏥',
  },
  {
    id: 2,
    name: 'Central Hospital',
    specialty: 'General & Emergency',
    rating: 4.7,
    reviews: 389,
    distance: '2.8 km',
    beds: '180+ beds',
    emergency: true,
    image: '🏥',
  },
  {
    id: 3,
    name: 'Heart Care Institute',
    specialty: 'Cardiac Specialty',
    rating: 4.9,
    reviews: 278,
    distance: '3.2 km',
    beds: '120+ beds',
    emergency: false,
    image: '❤️',
  },
  {
    id: 4,
    name: 'Children\'s Hospital',
    specialty: 'Pediatric Care',
    rating: 4.9,
    reviews: 512,
    distance: '4.5 km',
    beds: '200+ beds',
    emergency: true,
    image: '👶',
  },
]

const services = [
  { id: 1, name: 'Emergency', icon: '🚑', color: '#F44336' },
  { id: 2, name: 'ICU', icon: '🏥', color: '#FF9800' },
  { id: 3, name: 'Surgery', icon: '⚕️', color: '#2D5F4F' },
  { id: 4, name: 'Maternity', icon: '👶', color: '#90B8A8' },
]

export default function HospitalsScreen({ onNavigate }: HospitalsScreenProps) {
  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <div className="bg-primary px-6 pt-12 pb-6 rounded-b-[32px]">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => onNavigate('home')}
            className="p-2 -ml-2 active:scale-95 transition-transform"
          >
            <ArrowLeft size={24} className="text-white" />
          </button>
          <h1 className="text-heading-md text-white flex-1">Hospitals</h1>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-input px-4 py-3 flex items-center gap-3 shadow-custom">
          <Search size={20} className="text-text-secondary" />
          <input
            type="text"
            placeholder="Search hospitals..."
            className="flex-1 bg-transparent outline-none text-body text-text-primary placeholder:text-text-secondary"
          />
        </div>
      </div>

      <div className="px-6 mt-6">
        {/* Services */}
        <div className="mb-6">
          <h2 className="text-heading-sm text-text-primary mb-4">Services</h2>
          <div className="grid grid-cols-4 gap-3">
            {services.map((service) => (
              <button
                key={service.id}
                className="bg-white rounded-card p-4 shadow-custom flex flex-col items-center gap-2 active:scale-95 transition-transform"
              >
                <div
                  className="text-3xl p-2 rounded-input"
                  style={{ backgroundColor: `${service.color}15` }}
                >
                  {service.icon}
                </div>
                <span className="text-caption text-text-primary font-medium text-center">
                  {service.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Emergency Alert */}
        <div className="bg-error/10 border-2 border-error/20 rounded-card p-4 mb-6 flex items-center gap-3">
          <div className="text-3xl">🚨</div>
          <div className="flex-1">
            <h3 className="text-body font-semibold text-error mb-1">
              Medical Emergency?
            </h3>
            <p className="text-caption text-text-secondary">
              Call ambulance or find nearest ER
            </p>
          </div>
          <button
            onClick={() => onNavigate('emergency')}
            className="px-4 py-2 bg-error text-white rounded-input text-caption font-semibold active:scale-95 transition-transform"
          >
            SOS
          </button>
        </div>

        {/* Hospitals List */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-heading-sm text-text-primary">Nearby Hospitals</h2>
            <button className="text-caption text-primary font-semibold">
              Map View
            </button>
          </div>

          <div className="space-y-4">
            {hospitals.map((hospital) => (
              <div
                key={hospital.id}
                className="bg-white rounded-card p-5 shadow-custom"
              >
                <div className="flex gap-4">
                  <div className="text-5xl">{hospital.image}</div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-body font-semibold text-text-primary mb-1">
                          {hospital.name}
                        </h3>
                        <p className="text-caption text-text-secondary">
                          {hospital.specialty}
                        </p>
                      </div>
                      {hospital.emergency && (
                        <span className="px-3 py-1 bg-error/10 text-error text-caption font-medium rounded-chip">
                          24/7 ER
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-4 mb-3">
                      <div className="flex items-center gap-1">
                        <Star size={16} className="text-warning fill-warning" />
                        <span className="text-caption font-semibold text-text-primary">
                          {hospital.rating}
                        </span>
                        <span className="text-caption text-text-secondary">
                          ({hospital.reviews})
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-text-secondary">
                        <MapPin size={16} />
                        <span className="text-caption">{hospital.distance}</span>
                      </div>
                      <div className="flex items-center gap-1 text-text-secondary">
                        <Bed size={16} />
                        <span className="text-caption">{hospital.beds}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-primary text-white rounded-input text-caption font-medium active:scale-95 transition-transform">
                        <Navigation size={16} />
                        Directions
                      </button>
                      <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-background text-text-primary rounded-input text-caption font-medium active:scale-95 transition-transform">
                        <Phone size={16} />
                        Call
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
