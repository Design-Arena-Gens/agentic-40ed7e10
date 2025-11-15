import { ArrowLeft, Star, MapPin, Award, GraduationCap, Languages, Heart } from 'lucide-react'

interface DoctorDetailScreenProps {
  doctor: any
  onNavigate: (screen: string) => void
  onBook: () => void
}

export default function DoctorDetailScreen({ doctor, onNavigate, onBook }: DoctorDetailScreenProps) {
  if (!doctor) return null

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary px-6 pt-12 pb-32 rounded-b-[32px] relative">
        <button
          onClick={() => onNavigate('doctors')}
          className="p-2 -ml-2 mb-6 active:scale-95 transition-transform"
        >
          <ArrowLeft size={24} className="text-white" />
        </button>
      </div>

      {/* Doctor Card */}
      <div className="px-6 -mt-24 pb-8">
        <div className="bg-white rounded-card p-6 shadow-custom mb-6">
          <div className="flex items-start gap-4 mb-6">
            <div className="text-6xl">{doctor.avatar}</div>
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h1 className="text-heading-md text-text-primary">
                    {doctor.name}
                  </h1>
                  <p className="text-body text-text-secondary">
                    {doctor.specialty}
                  </p>
                </div>
                <button className="p-2 bg-background rounded-input">
                  <Heart size={20} className="text-primary" />
                </button>
              </div>

              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-1 px-3 py-1 bg-warning/10 rounded-chip">
                  <Star size={16} className="text-warning fill-warning" />
                  <span className="text-caption font-semibold text-text-primary">
                    {doctor.rating}
                  </span>
                </div>
                <span className="text-caption text-text-secondary">
                  ({doctor.reviews} reviews)
                </span>
              </div>

              <div className="flex items-center gap-1 text-text-secondary">
                <MapPin size={16} />
                <span className="text-caption">{doctor.distance} away</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-100">
            <div className="text-center">
              <div className="bg-primary/10 p-3 rounded-button inline-block mb-2">
                <Award size={24} className="text-primary" />
              </div>
              <p className="text-caption text-text-secondary">Experience</p>
              <p className="text-body font-semibold text-text-primary">
                {doctor.experience}
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 p-3 rounded-button inline-block mb-2">
                <GraduationCap size={24} className="text-primary" />
              </div>
              <p className="text-caption text-text-secondary">Patients</p>
              <p className="text-body font-semibold text-text-primary">
                2.5K+
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 p-3 rounded-button inline-block mb-2">
                <Languages size={24} className="text-primary" />
              </div>
              <p className="text-caption text-text-secondary">Languages</p>
              <p className="text-body font-semibold text-text-primary">
                3
              </p>
            </div>
          </div>
        </div>

        {/* About */}
        <div className="bg-white rounded-card p-6 shadow-custom mb-6">
          <h2 className="text-heading-sm text-text-primary mb-3">About</h2>
          <p className="text-body text-text-secondary leading-relaxed">
            Dr. {doctor.name.split(' ')[1]} is a highly qualified {doctor.specialty.toLowerCase()} with extensive experience in treating various cardiac conditions. Specializes in preventive cardiology and non-invasive cardiac imaging.
          </p>
        </div>

        {/* Working Hours */}
        <div className="bg-white rounded-card p-6 shadow-custom mb-6">
          <h2 className="text-heading-sm text-text-primary mb-4">Working Hours</h2>
          <div className="space-y-3">
            {[
              { day: 'Monday - Friday', time: '9:00 AM - 5:00 PM' },
              { day: 'Saturday', time: '10:00 AM - 2:00 PM' },
              { day: 'Sunday', time: 'Closed' },
            ].map((schedule, index) => (
              <div key={index} className="flex justify-between items-center">
                <span className="text-body text-text-secondary">{schedule.day}</span>
                <span className="text-body text-text-primary font-medium">
                  {schedule.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div className="bg-white rounded-card p-6 shadow-custom mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-heading-sm text-text-primary">Reviews</h2>
            <button className="text-caption text-primary font-semibold">
              See All
            </button>
          </div>
          <div className="space-y-4">
            {[
              {
                name: 'John Smith',
                rating: 5,
                date: '2 days ago',
                comment: 'Excellent doctor! Very professional and caring.',
              },
              {
                name: 'Emma Davis',
                rating: 5,
                date: '1 week ago',
                comment: 'Highly recommended. Explained everything clearly.',
              },
            ].map((review, index) => (
              <div key={index} className="pb-4 border-b border-gray-100 last:border-0">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="text-body font-semibold text-text-primary">
                      {review.name}
                    </p>
                    <div className="flex gap-1 mt-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          className="text-warning fill-warning"
                        />
                      ))}
                    </div>
                  </div>
                  <span className="text-caption text-text-secondary">
                    {review.date}
                  </span>
                </div>
                <p className="text-body text-text-secondary">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Book Button */}
        <button
          onClick={onBook}
          className="w-full bg-primary text-white text-button py-4 rounded-button shadow-custom active:scale-95 transition-transform"
        >
          Book Appointment - {doctor.fee}
        </button>
      </div>
    </div>
  )
}
