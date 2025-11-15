import { useEffect } from 'react'
import { Heart } from 'lucide-react'

interface SplashScreenProps {
  onComplete: () => void
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete()
    }, 2500)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <div className="fixed inset-0 bg-primary flex flex-col items-center justify-center">
      <div className="animate-pulse">
        <div className="bg-white rounded-full p-8 shadow-custom">
          <Heart size={64} className="text-primary" fill="#2D5F4F" />
        </div>
      </div>
      <h1 className="text-heading-lg text-white mt-8 font-bold">Avicure</h1>
      <p className="text-body text-white/80 mt-3">AI-Powered Healthcare</p>
    </div>
  )
}
