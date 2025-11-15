import { CheckCircle, Calendar, Clock, MapPin, Phone, Video } from 'lucide-react'

interface AppointmentConfirmationScreenProps {
  onNavigate: (screen: string) => void
}

export default function AppointmentConfirmationScreen({ onNavigate }: AppointmentConfirmationScreenProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6">
      <div className="bg-white rounded-card p-8 shadow-custom max-w-md w-full">
        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="bg-success/10 p-6 rounded-full">
            <CheckCircle size={64} className="text-success" />
          </div>
        </div>

        <h1 className="text-heading-lg text-text-primary text-center mb-3">
          Appointment Confirmed!
        </h1>
        <p className="text-body text-text-secondary text-center mb-8">
          Your appointment has been successfully booked
        </p>

        {/* Appointment Details */}
        <div className="space-y-4 mb-8">
          <div className="flex items-center gap-4 p-4 bg-background rounded-input">
            <div className="bg-primary/10 p-3 rounded-button">
              <Calendar size={24} className="text-primary" />
            </div>
            <div>
              <p className="text-caption text-text-secondary">Date</p>
              <p className="text-body text-text-primary font-semibold">
                November 16, 2024
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 bg-background rounded-input">
            <div className="bg-primary/10 p-3 rounded-button">
              <Clock size={24} className="text-primary" />
            </div>
            <div>
              <p className="text-caption text-text-secondary">Time</p>
              <p className="text-body text-text-primary font-semibold">
                9:00 AM
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 bg-background rounded-input">
            <div className="bg-primary/10 p-3 rounded-button">
              <MapPin size={24} className="text-primary" />
            </div>
            <div>
              <p className="text-caption text-text-secondary">Location</p>
              <p className="text-body text-text-primary font-semibold">
                City Medical Center
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => onNavigate('appointments')}
            className="w-full bg-primary text-white text-button py-4 rounded-button shadow-custom active:scale-95 transition-transform"
          >
            View Appointments
          </button>
          <button
            onClick={() => onNavigate('home')}
            className="w-full bg-white text-primary text-button py-4 rounded-button border-2 border-primary active:scale-95 transition-transform"
          >
            Back to Home
          </button>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-3 mt-6 pt-6 border-t border-gray-100">
          <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-background rounded-input text-caption font-medium text-text-primary active:scale-95 transition-transform">
            <Phone size={18} />
            Call
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-background rounded-input text-caption font-medium text-text-primary active:scale-95 transition-transform">
            <Video size={18} />
            Video
          </button>
        </div>
      </div>
    </div>
  )
}
