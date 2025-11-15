import { useState } from 'react'
import { ChevronRight, Stethoscope, Calendar, MessageSquare } from 'lucide-react'

interface OnboardingScreenProps {
  onComplete: () => void
}

const slides = [
  {
    icon: Stethoscope,
    title: 'Find Top Doctors',
    description: 'Connect with verified healthcare professionals instantly',
    color: '#2D5F4F',
  },
  {
    icon: Calendar,
    title: 'Easy Appointments',
    description: 'Book and manage your appointments seamlessly',
    color: '#90B8A8',
  },
  {
    icon: MessageSquare,
    title: 'AI Health Assistant',
    description: 'Get instant medical advice powered by AI',
    color: '#6B4E3D',
  },
]

export default function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [currentSlide, setCurrentSlide] = useState(0)

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1)
    } else {
      onComplete()
    }
  }

  const slide = slides[currentSlide]
  const Icon = slide.icon

  return (
    <div className="fixed inset-0 bg-background flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        <div
          className="rounded-full p-12 mb-12"
          style={{ backgroundColor: `${slide.color}15` }}
        >
          <Icon size={80} style={{ color: slide.color }} strokeWidth={1.5} />
        </div>

        <h2 className="text-heading-lg text-text-primary text-center mb-4">
          {slide.title}
        </h2>
        <p className="text-body text-text-secondary text-center max-w-sm">
          {slide.description}
        </p>

        <div className="flex gap-2 mt-12">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide
                  ? 'w-8 bg-primary'
                  : 'w-2 bg-primary-light'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="p-8 pb-12">
        <button
          onClick={handleNext}
          className="w-full bg-primary text-white text-button py-4 rounded-button flex items-center justify-center gap-2 shadow-custom active:scale-95 transition-transform"
        >
          {currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}
          <ChevronRight size={20} />
        </button>

        {currentSlide < slides.length - 1 && (
          <button
            onClick={onComplete}
            className="w-full text-text-secondary text-button py-4 mt-3"
          >
            Skip
          </button>
        )}
      </div>
    </div>
  )
}
