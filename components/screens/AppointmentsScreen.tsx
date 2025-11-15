import { useState } from 'react'
import { Calendar, Clock, MapPin, Video, Phone, X } from 'lucide-react'
import BottomNav from '../BottomNav'

interface AppointmentsScreenProps {
  onNavigate: (screen: string) => void
}

const tabs = ['Upcoming', 'Completed', 'Cancelled']

const appointments = {
  upcoming: [
    {
      id: 1,
      doctor: 'Dr. Sarah Johnson',
      specialty: 'Cardiologist',
      date: 'Nov 16, 2024',
      time: '9:00 AM',
      location: 'City Medical Center',
      type: 'In-person',
      avatar: '👩‍⚕️',
    },
    {
      id: 2,
      doctor: 'Dr. Michael Chen',
      specialty: 'Orthopedist',
      date: 'Nov 17, 2024',
      time: '10:00 AM',
      location: 'Online Consultation',
      type: 'Video Call',
      avatar: '👨‍⚕️',
    },
  ],
  completed: [
    {
      id: 3,
      doctor: 'Dr. Emily Rodriguez',
      specialty: 'Pediatrician',
      date: 'Nov 10, 2024',
      time: '2:30 PM',
      location: 'Central Hospital',
      type: 'In-person',
      avatar: '👩‍⚕️',
    },
  ],
  cancelled: [
    {
      id: 4,
      doctor: 'Dr. James Wilson',
      specialty: 'Dermatologist',
      date: 'Nov 12, 2024',
      time: '11:00 AM',
      location: 'Skin Care Clinic',
      type: 'In-person',
      avatar: '👨‍⚕️',
    },
  ],
}

export default function AppointmentsScreen({ onNavigate }: AppointmentsScreenProps) {
  const [activeTab, setActiveTab] = useState(0)

  const getCurrentAppointments = () => {
    switch (activeTab) {
      case 0:
        return appointments.upcoming
      case 1:
        return appointments.completed
      case 2:
        return appointments.cancelled
      default:
        return appointments.upcoming
    }
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 shadow-sm">
        <h1 className="text-heading-md text-text-primary mb-6">My Appointments</h1>

        {/* Tabs */}
        <div className="flex gap-2">
          {tabs.map((tab, index) => (
            <button
              key={tab}
              onClick={() => setActiveTab(index)}
              className={`flex-1 py-3 rounded-input text-caption font-medium transition-all ${
                activeTab === index
                  ? 'bg-primary text-white shadow-custom'
                  : 'bg-background text-text-secondary'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Appointments List */}
      <div className="px-6 mt-6 space-y-4">
        {getCurrentAppointments().map((appointment) => (
          <div
            key={appointment.id}
            className="bg-white rounded-card p-5 shadow-custom"
          >
            <div className="flex gap-4 mb-4">
              <div className="text-5xl">{appointment.avatar}</div>
              <div className="flex-1">
                <h3 className="text-body font-semibold text-text-primary mb-1">
                  {appointment.doctor}
                </h3>
                <p className="text-caption text-text-secondary mb-3">
                  {appointment.specialty}
                </p>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-text-secondary">
                    <Calendar size={16} />
                    <span className="text-caption">{appointment.date}</span>
                    <Clock size={16} className="ml-2" />
                    <span className="text-caption">{appointment.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-text-secondary">
                    <MapPin size={16} />
                    <span className="text-caption">{appointment.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            {activeTab === 0 && (
              <div className="flex gap-3 pt-4 border-t border-gray-100">
                <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-primary text-white rounded-input text-caption font-semibold active:scale-95 transition-transform">
                  {appointment.type === 'Video Call' ? (
                    <>
                      <Video size={18} />
                      Join Call
                    </>
                  ) : (
                    <>
                      <Phone size={18} />
                      Call
                    </>
                  )}
                </button>
                <button className="px-5 py-3 bg-error/10 text-error rounded-input active:scale-95 transition-transform">
                  <X size={18} />
                </button>
              </div>
            )}

            {activeTab === 1 && (
              <div className="flex gap-3 pt-4 border-t border-gray-100">
                <button className="flex-1 py-3 bg-primary text-white rounded-input text-caption font-semibold active:scale-95 transition-transform">
                  Book Again
                </button>
                <button className="flex-1 py-3 bg-background text-text-primary rounded-input text-caption font-semibold active:scale-95 transition-transform">
                  View Report
                </button>
              </div>
            )}
          </div>
        ))}

        {getCurrentAppointments().length === 0 && (
          <div className="text-center py-12">
            <p className="text-body text-text-secondary">
              No {tabs[activeTab].toLowerCase()} appointments
            </p>
          </div>
        )}
      </div>

      <BottomNav active="appointments" onNavigate={onNavigate} />
    </div>
  )
}
