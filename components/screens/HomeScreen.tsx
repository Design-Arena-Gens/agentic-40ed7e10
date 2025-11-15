import { Search, Bell, Activity, Users, Microscope, Building2, AlertCircle, FileText } from 'lucide-react'
import BottomNav from '../BottomNav'

interface HomeScreenProps {
  onNavigate: (screen: string) => void
}

export default function HomeScreen({ onNavigate }: HomeScreenProps) {
  const quickActions = [
    { id: 'doctors', icon: Users, label: 'Find Doctors', color: '#2D5F4F' },
    { id: 'lab-tests', icon: Microscope, label: 'Lab Tests', color: '#90B8A8' },
    { id: 'hospitals', icon: Building2, label: 'Hospitals', color: '#6B4E3D' },
    { id: 'emergency', icon: AlertCircle, label: 'Emergency', color: '#F44336' },
  ]

  const upcomingAppointments = [
    {
      id: 1,
      doctor: 'Dr. Sarah Johnson',
      specialty: 'Cardiologist',
      date: 'Today',
      time: '2:30 PM',
      avatar: '👩‍⚕️',
    },
    {
      id: 2,
      doctor: 'Dr. Michael Chen',
      specialty: 'Orthopedist',
      date: 'Tomorrow',
      time: '10:00 AM',
      avatar: '👨‍⚕️',
    },
  ]

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-primary px-6 pt-12 pb-8 rounded-b-[32px]">
        <div className="flex justify-between items-center mb-8">
          <div>
            <p className="text-white/80 text-caption mb-1">Good Morning</p>
            <h1 className="text-heading-md text-white">John Doe</h1>
          </div>
          <button
            onClick={() => onNavigate('notifications')}
            className="bg-white/20 p-3 rounded-button relative"
          >
            <Bell size={24} className="text-white" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full"></span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-input px-4 py-3 flex items-center gap-3 shadow-custom">
          <Search size={20} className="text-text-secondary" />
          <input
            type="text"
            placeholder="Search doctors, hospitals, labs..."
            className="flex-1 bg-transparent outline-none text-body text-text-primary placeholder:text-text-secondary"
          />
        </div>
      </div>

      <div className="px-6 mt-6">
        {/* Health Stats Card */}
        <div className="bg-gradient-to-br from-primary-light to-primary rounded-card p-6 shadow-custom mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-caption mb-1">Your Health Score</p>
              <h2 className="text-heading-lg text-white">92%</h2>
              <p className="text-white/90 text-caption mt-1">Excellent</p>
            </div>
            <div className="bg-white/20 p-4 rounded-full">
              <Activity size={40} className="text-white" />
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-6">
          <h3 className="text-heading-sm text-text-primary mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            {quickActions.map((action) => {
              const Icon = action.icon
              return (
                <button
                  key={action.id}
                  onClick={() => onNavigate(action.id)}
                  className="bg-white rounded-card p-6 shadow-custom flex flex-col items-center gap-3 active:scale-95 transition-transform"
                >
                  <div
                    className="p-4 rounded-button"
                    style={{ backgroundColor: `${action.color}15` }}
                  >
                    <Icon size={28} style={{ color: action.color }} strokeWidth={2} />
                  </div>
                  <span className="text-body text-text-primary font-medium text-center">
                    {action.label}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-heading-sm text-text-primary">Upcoming</h3>
            <button
              onClick={() => onNavigate('appointments')}
              className="text-caption text-primary font-semibold"
            >
              See All
            </button>
          </div>
          <div className="space-y-3">
            {upcomingAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="bg-white rounded-card p-4 shadow-custom flex items-center gap-4"
              >
                <div className="text-4xl">{appointment.avatar}</div>
                <div className="flex-1">
                  <h4 className="text-body font-semibold text-text-primary">
                    {appointment.doctor}
                  </h4>
                  <p className="text-caption text-text-secondary">
                    {appointment.specialty}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-caption text-primary font-semibold">
                    {appointment.date}
                  </p>
                  <p className="text-caption text-text-secondary">
                    {appointment.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Medical Records */}
        <button
          onClick={() => onNavigate('medical-records')}
          className="w-full bg-white rounded-card p-6 shadow-custom flex items-center gap-4 active:scale-95 transition-transform"
        >
          <div className="bg-primary/10 p-4 rounded-button">
            <FileText size={28} className="text-primary" />
          </div>
          <div className="flex-1 text-left">
            <h4 className="text-body font-semibold text-text-primary">
              Medical Records
            </h4>
            <p className="text-caption text-text-secondary">
              View your health history
            </p>
          </div>
        </button>
      </div>

      <BottomNav active="home" onNavigate={onNavigate} />
    </div>
  )
}
