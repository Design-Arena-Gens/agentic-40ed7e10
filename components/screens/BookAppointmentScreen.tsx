import { useState } from 'react'
import { ArrowLeft, Calendar, Clock } from 'lucide-react'

interface BookAppointmentScreenProps {
  doctor: any
  onNavigate: (screen: string) => void
  onConfirm: () => void
}

const dates = [
  { day: 'Mon', date: '15', available: true },
  { day: 'Tue', date: '16', available: true },
  { day: 'Wed', date: '17', available: true },
  { day: 'Thu', date: '18', available: false },
  { day: 'Fri', date: '19', available: true },
  { day: 'Sat', date: '20', available: true },
]

const timeSlots = [
  { time: '9:00 AM', available: true },
  { time: '9:30 AM', available: true },
  { time: '10:00 AM', available: false },
  { time: '10:30 AM', available: true },
  { time: '11:00 AM', available: true },
  { time: '11:30 AM', available: false },
  { time: '2:00 PM', available: true },
  { time: '2:30 PM', available: true },
  { time: '3:00 PM', available: true },
  { time: '3:30 PM', available: true },
  { time: '4:00 PM', available: true },
  { time: '4:30 PM', available: false },
]

export default function BookAppointmentScreen({ doctor, onNavigate, onConfirm }: BookAppointmentScreenProps) {
  const [selectedDate, setSelectedDate] = useState('16')
  const [selectedTime, setSelectedTime] = useState('9:00 AM')
  const [reason, setReason] = useState('')

  if (!doctor) return null

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 shadow-sm">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => onNavigate('doctor-detail')}
            className="p-2 -ml-2 active:scale-95 transition-transform"
          >
            <ArrowLeft size={24} className="text-text-primary" />
          </button>
          <h1 className="text-heading-md text-text-primary">Book Appointment</h1>
        </div>

        {/* Doctor Info */}
        <div className="flex items-center gap-3 mt-4">
          <div className="text-4xl">{doctor.avatar}</div>
          <div>
            <h3 className="text-body font-semibold text-text-primary">
              {doctor.name}
            </h3>
            <p className="text-caption text-text-secondary">
              {doctor.specialty}
            </p>
          </div>
        </div>
      </div>

      <div className="px-6 mt-6">
        {/* Select Date */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Calendar size={20} className="text-primary" />
            <h2 className="text-heading-sm text-text-primary">Select Date</h2>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {dates.map((date) => (
              <button
                key={date.date}
                onClick={() => date.available && setSelectedDate(date.date)}
                disabled={!date.available}
                className={`flex-shrink-0 px-5 py-4 rounded-input text-center transition-all ${
                  selectedDate === date.date
                    ? 'bg-primary text-white shadow-custom'
                    : date.available
                    ? 'bg-white text-text-primary border border-gray-200'
                    : 'bg-gray-100 text-text-secondary opacity-50'
                }`}
              >
                <p className="text-caption font-medium mb-1">{date.day}</p>
                <p className="text-heading-sm">{date.date}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Select Time */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock size={20} className="text-primary" />
            <h2 className="text-heading-sm text-text-primary">Select Time</h2>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {timeSlots.map((slot) => (
              <button
                key={slot.time}
                onClick={() => slot.available && setSelectedTime(slot.time)}
                disabled={!slot.available}
                className={`py-3 rounded-input text-caption font-medium transition-all ${
                  selectedTime === slot.time
                    ? 'bg-primary text-white shadow-custom'
                    : slot.available
                    ? 'bg-white text-text-primary border border-gray-200'
                    : 'bg-gray-100 text-text-secondary line-through opacity-50'
                }`}
              >
                {slot.time}
              </button>
            ))}
          </div>
        </div>

        {/* Reason */}
        <div className="mb-6">
          <h2 className="text-heading-sm text-text-primary mb-4">
            Reason for Visit
          </h2>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Describe your symptoms or reason for consultation..."
            className="w-full bg-white rounded-input p-4 text-body text-text-primary placeholder:text-text-secondary border border-gray-200 outline-none focus:border-primary transition-colors resize-none"
            rows={4}
          />
        </div>

        {/* Summary */}
        <div className="bg-white rounded-card p-6 shadow-custom mb-6">
          <h2 className="text-heading-sm text-text-primary mb-4">Summary</h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-body text-text-secondary">Date</span>
              <span className="text-body text-text-primary font-medium">
                Nov {selectedDate}, 2024
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-body text-text-secondary">Time</span>
              <span className="text-body text-text-primary font-medium">
                {selectedTime}
              </span>
            </div>
            <div className="flex justify-between pt-3 border-t border-gray-100">
              <span className="text-body text-text-secondary">Consultation Fee</span>
              <span className="text-heading-sm text-primary font-semibold">
                {doctor.fee}
              </span>
            </div>
          </div>
        </div>

        {/* Confirm Button */}
        <button
          onClick={onConfirm}
          className="w-full bg-primary text-white text-button py-4 rounded-button shadow-custom active:scale-95 transition-transform"
        >
          Confirm Appointment
        </button>
      </div>
    </div>
  )
}
