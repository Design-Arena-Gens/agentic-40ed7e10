import { ChevronRight, User, FileText, Heart, Bell, Settings, Shield, HelpCircle, LogOut } from 'lucide-react'
import BottomNav from '../BottomNav'

interface ProfileScreenProps {
  onNavigate: (screen: string) => void
}

export default function ProfileScreen({ onNavigate }: ProfileScreenProps) {
  const menuItems = [
    {
      id: 'medical-records',
      icon: FileText,
      label: 'Medical Records',
      color: '#2D5F4F',
    },
    {
      id: 'health-metrics',
      icon: Heart,
      label: 'Health Metrics',
      color: '#F44336',
    },
    {
      id: 'notifications',
      icon: Bell,
      label: 'Notifications',
      color: '#FF9800',
    },
    {
      id: 'settings',
      icon: Settings,
      label: 'Settings',
      color: '#6B4E3D',
    },
    {
      id: 'privacy',
      icon: Shield,
      label: 'Privacy & Security',
      color: '#4CAF50',
    },
    {
      id: 'help',
      icon: HelpCircle,
      label: 'Help & Support',
      color: '#90B8A8',
    },
  ]

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-primary px-6 pt-12 pb-12 rounded-b-[32px]">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-4xl">
            👤
          </div>
          <div className="flex-1">
            <h1 className="text-heading-md text-white mb-1">John Doe</h1>
            <p className="text-body text-white/80">john.doe@email.com</p>
            <p className="text-caption text-white/70 mt-1">+1 234 567 8900</p>
          </div>
        </div>

        <button className="w-full mt-6 bg-white/20 text-white text-button py-3 rounded-button backdrop-blur-sm active:scale-95 transition-transform">
          Edit Profile
        </button>
      </div>

      {/* Stats */}
      <div className="px-6 -mt-8 mb-6">
        <div className="bg-white rounded-card p-6 shadow-custom grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-heading-md text-primary font-bold mb-1">24</p>
            <p className="text-caption text-text-secondary">Appointments</p>
          </div>
          <div className="text-center border-x border-gray-100">
            <p className="text-heading-md text-primary font-bold mb-1">12</p>
            <p className="text-caption text-text-secondary">Records</p>
          </div>
          <div className="text-center">
            <p className="text-heading-md text-primary font-bold mb-1">92%</p>
            <p className="text-caption text-text-secondary">Health Score</p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-6 space-y-3">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="w-full bg-white rounded-card p-4 shadow-custom flex items-center gap-4 active:scale-95 transition-transform"
            >
              <div
                className="p-3 rounded-input"
                style={{ backgroundColor: `${item.color}15` }}
              >
                <Icon size={24} style={{ color: item.color }} />
              </div>
              <span className="flex-1 text-body text-text-primary font-medium text-left">
                {item.label}
              </span>
              <ChevronRight size={20} className="text-text-secondary" />
            </button>
          )
        })}

        {/* Logout */}
        <button className="w-full bg-error/10 rounded-card p-4 flex items-center justify-center gap-3 active:scale-95 transition-transform">
          <LogOut size={24} className="text-error" />
          <span className="text-body text-error font-semibold">Logout</span>
        </button>
      </div>

      <BottomNav active="profile" onNavigate={onNavigate} />
    </div>
  )
}
