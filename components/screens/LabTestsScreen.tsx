import { ArrowLeft, Search, Microscope, Clock, MapPin, Star } from 'lucide-react'

interface LabTestsScreenProps {
  onNavigate: (screen: string) => void
}

const popularTests = [
  {
    id: 1,
    name: 'Complete Blood Count',
    price: '$25',
    time: '2-4 hours',
    icon: '🩸',
  },
  {
    id: 2,
    name: 'Lipid Profile',
    price: '$30',
    time: '4-6 hours',
    icon: '💊',
  },
  {
    id: 3,
    name: 'Thyroid Function',
    price: '$35',
    time: '6-8 hours',
    icon: '🔬',
  },
  {
    id: 4,
    name: 'Diabetes Screening',
    price: '$20',
    time: '1-2 hours',
    icon: '📊',
  },
]

const labs = [
  {
    id: 1,
    name: 'Central Diagnostics Lab',
    rating: 4.8,
    reviews: 234,
    distance: '1.2 km',
    tests: '150+ tests',
    available: true,
  },
  {
    id: 2,
    name: 'MediCare Lab Services',
    rating: 4.9,
    reviews: 189,
    distance: '2.5 km',
    tests: '200+ tests',
    available: true,
  },
  {
    id: 3,
    name: 'Quick Test Laboratory',
    rating: 4.7,
    reviews: 156,
    distance: '3.8 km',
    tests: '120+ tests',
    available: false,
  },
]

export default function LabTestsScreen({ onNavigate }: LabTestsScreenProps) {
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
          <h1 className="text-heading-md text-white flex-1">Lab Tests</h1>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-input px-4 py-3 flex items-center gap-3 shadow-custom">
          <Search size={20} className="text-text-secondary" />
          <input
            type="text"
            placeholder="Search tests or labs..."
            className="flex-1 bg-transparent outline-none text-body text-text-primary placeholder:text-text-secondary"
          />
        </div>
      </div>

      <div className="px-6 mt-6">
        {/* Popular Tests */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-heading-sm text-text-primary">Popular Tests</h2>
            <button className="text-caption text-primary font-semibold">
              See All
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {popularTests.map((test) => (
              <div
                key={test.id}
                className="bg-white rounded-card p-4 shadow-custom active:scale-95 transition-transform cursor-pointer"
              >
                <div className="text-4xl mb-3">{test.icon}</div>
                <h3 className="text-body font-semibold text-text-primary mb-2">
                  {test.name}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-heading-sm text-primary font-bold">
                    {test.price}
                  </span>
                  <div className="flex items-center gap-1 text-text-secondary">
                    <Clock size={14} />
                    <span className="text-caption">{test.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Health Packages */}
        <div className="bg-gradient-to-br from-primary to-primary-light rounded-card p-6 shadow-custom mb-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h3 className="text-heading-sm text-white mb-2">
                Full Body Checkup
              </h3>
              <p className="text-caption text-white/80 mb-3">
                65+ tests included
              </p>
              <div className="flex items-center gap-2">
                <span className="text-heading-md text-white font-bold">
                  $99
                </span>
                <span className="text-caption text-white/70 line-through">
                  $150
                </span>
              </div>
            </div>
            <div className="bg-white/20 p-4 rounded-full backdrop-blur-sm">
              <Microscope size={40} className="text-white" />
            </div>
          </div>
          <button className="w-full mt-4 bg-white text-primary text-button py-3 rounded-button font-semibold active:scale-95 transition-transform">
            Book Now
          </button>
        </div>

        {/* Nearby Labs */}
        <div className="mb-6">
          <h2 className="text-heading-sm text-text-primary mb-4">
            Nearby Diagnostic Centers
          </h2>
          <div className="space-y-4">
            {labs.map((lab) => (
              <div
                key={lab.id}
                className="bg-white rounded-card p-5 shadow-custom active:scale-95 transition-transform cursor-pointer"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-body font-semibold text-text-primary mb-1">
                      {lab.name}
                    </h3>
                    <p className="text-caption text-text-secondary">
                      {lab.tests}
                    </p>
                  </div>
                  {lab.available && (
                    <span className="px-3 py-1 bg-success/10 text-success text-caption font-medium rounded-chip">
                      Open
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-4 mb-3">
                  <div className="flex items-center gap-1">
                    <Star size={16} className="text-warning fill-warning" />
                    <span className="text-caption font-semibold text-text-primary">
                      {lab.rating}
                    </span>
                    <span className="text-caption text-text-secondary">
                      ({lab.reviews})
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-text-secondary">
                    <MapPin size={16} />
                    <span className="text-caption">{lab.distance}</span>
                  </div>
                </div>

                <button className="w-full py-2 bg-primary text-white rounded-input text-caption font-semibold active:scale-95 transition-transform">
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
