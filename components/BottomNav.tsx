import { Home, Calendar, MessageCircle, User } from 'lucide-react'

interface BottomNavProps {
  active: string
  onNavigate: (screen: string) => void
}

export default function BottomNav({ active, onNavigate }: BottomNavProps) {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'appointments', icon: Calendar, label: 'Appointments' },
    { id: 'chat', icon: MessageCircle, label: 'Chat' },
    { id: 'profile', icon: User, label: 'Profile' },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3" style={{ height: '80px' }}>
      <div className="max-w-md mx-auto flex justify-around items-center h-full">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="flex flex-col items-center justify-center gap-1 transition-colors"
            >
              <Icon
                size={24}
                className={isActive ? 'text-accent' : 'text-text-secondary'}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span
                className={`text-caption ${isActive ? 'text-accent font-semibold' : 'text-text-secondary'}`}
              >
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
