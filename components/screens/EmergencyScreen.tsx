import { ArrowLeft, Phone, MapPin, AlertCircle, Ambulance, Building2, Navigation } from 'lucide-react'

interface EmergencyScreenProps {
  onNavigate: (screen: string) => void
}

const emergencyContacts = [
  {
    id: 1,
    name: 'Emergency Ambulance',
    number: '911',
    description: '24/7 Emergency Services',
    icon: Ambulance,
    color: '#F44336',
  },
  {
    id: 2,
    name: 'Poison Control',
    number: '1-800-222-1222',
    description: 'Poison & Toxin Help',
    icon: AlertCircle,
    color: '#FF9800',
  },
  {
    id: 3,
    name: 'Mental Health Crisis',
    number: '988',
    description: 'Suicide & Crisis Lifeline',
    icon: Phone,
    color: '#9C27B0',
  },
]

const nearbyERs = [
  {
    id: 1,
    name: 'City Medical Center ER',
    distance: '1.2 km',
    waitTime: '15 min',
    beds: 'Available',
  },
  {
    id: 2,
    name: 'Central Hospital ER',
    distance: '2.5 km',
    waitTime: '25 min',
    beds: 'Available',
  },
  {
    id: 3,
    name: 'Metro Emergency Care',
    distance: '3.8 km',
    waitTime: '10 min',
    beds: 'Limited',
  },
]

export default function EmergencyScreen({ onNavigate }: EmergencyScreenProps) {
  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <div className="bg-error px-6 pt-12 pb-6 rounded-b-[32px]">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => onNavigate('home')}
            className="p-2 -ml-2 active:scale-95 transition-transform"
          >
            <ArrowLeft size={24} className="text-white" />
          </button>
          <h1 className="text-heading-md text-white flex-1">Emergency</h1>
        </div>
        <p className="text-body text-white/90">
          Quick access to emergency services
        </p>
      </div>

      <div className="px-6 mt-6">
        {/* Main Emergency Button */}
        <button className="w-full bg-gradient-to-br from-error to-error/80 text-white rounded-card p-8 shadow-custom mb-6 active:scale-95 transition-transform">
          <div className="flex flex-col items-center">
            <div className="bg-white/20 p-6 rounded-full mb-4 animate-pulse">
              <Phone size={48} />
            </div>
            <h2 className="text-heading-lg mb-2">Call 911</h2>
            <p className="text-body text-white/90">Emergency Services</p>
          </div>
        </button>

        {/* Emergency Contacts */}
        <div className="mb-6">
          <h2 className="text-heading-sm text-text-primary mb-4">
            Emergency Contacts
          </h2>
          <div className="space-y-3">
            {emergencyContacts.map((contact) => {
              const Icon = contact.icon
              return (
                <button
                  key={contact.id}
                  className="w-full bg-white rounded-card p-5 shadow-custom flex items-center gap-4 active:scale-95 transition-transform"
                >
                  <div
                    className="p-4 rounded-button"
                    style={{ backgroundColor: `${contact.color}15` }}
                  >
                    <Icon size={28} style={{ color: contact.color }} />
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="text-body font-semibold text-text-primary mb-1">
                      {contact.name}
                    </h3>
                    <p className="text-caption text-text-secondary">
                      {contact.description}
                    </p>
                  </div>
                  <div className="text-right">
                    <p
                      className="text-heading-sm font-bold"
                      style={{ color: contact.color }}
                    >
                      {contact.number}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Nearby Emergency Rooms */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-heading-sm text-text-primary">
              Nearby Emergency Rooms
            </h2>
            <button className="text-caption text-primary font-semibold">
              Map
            </button>
          </div>
          <div className="space-y-3">
            {nearbyERs.map((er) => (
              <div
                key={er.id}
                className="bg-white rounded-card p-5 shadow-custom"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-body font-semibold text-text-primary mb-1">
                      {er.name}
                    </h3>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1 text-text-secondary">
                        <MapPin size={16} />
                        <span className="text-caption">{er.distance}</span>
                      </div>
                      <div className="flex items-center gap-1 text-text-secondary">
                        <AlertCircle size={16} />
                        <span className="text-caption">Wait: {er.waitTime}</span>
                      </div>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-chip text-caption font-medium ${
                      er.beds === 'Available'
                        ? 'bg-success/10 text-success'
                        : 'bg-warning/10 text-warning'
                    }`}
                  >
                    {er.beds}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-primary text-white rounded-input text-caption font-semibold active:scale-95 transition-transform">
                    <Navigation size={16} />
                    Directions
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-background text-text-primary rounded-input text-caption font-semibold active:scale-95 transition-transform">
                    <Phone size={16} />
                    Call
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Medical Info Card */}
        <div className="bg-warning/10 border-2 border-warning/20 rounded-card p-5">
          <div className="flex items-start gap-3">
            <Building2 size={24} className="text-warning flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-body font-semibold text-text-primary mb-2">
                Your Medical Information
              </h3>
              <div className="space-y-1 text-caption text-text-secondary">
                <p>Blood Type: O+</p>
                <p>Allergies: Penicillin</p>
                <p>Emergency Contact: Jane Doe (555-0123)</p>
              </div>
              <button className="mt-3 text-caption text-primary font-semibold">
                Edit Medical Info →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
