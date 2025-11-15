import { ArrowLeft, ChevronRight, Bell, Moon, Globe, Lock, CreditCard, Info, Mail } from 'lucide-react'

interface SettingsScreenProps {
  onNavigate: (screen: string) => void
}

export default function SettingsScreen({ onNavigate }: SettingsScreenProps) {
  const settingsSections = [
    {
      title: 'Preferences',
      items: [
        { id: 'notifications', icon: Bell, label: 'Notifications', value: 'On' },
        { id: 'dark-mode', icon: Moon, label: 'Dark Mode', value: 'Off' },
        { id: 'language', icon: Globe, label: 'Language', value: 'English' },
      ],
    },
    {
      title: 'Security',
      items: [
        { id: 'password', icon: Lock, label: 'Change Password', value: '' },
        { id: 'privacy', icon: Lock, label: 'Privacy Settings', value: '' },
      ],
    },
    {
      title: 'Payment',
      items: [
        { id: 'payment-methods', icon: CreditCard, label: 'Payment Methods', value: '' },
      ],
    },
    {
      title: 'About',
      items: [
        { id: 'about', icon: Info, label: 'About Avicure', value: 'v1.0.0' },
        { id: 'feedback', icon: Mail, label: 'Send Feedback', value: '' },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <div className="bg-primary px-6 pt-12 pb-6 rounded-b-[32px]">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate('profile')}
            className="p-2 -ml-2 active:scale-95 transition-transform"
          >
            <ArrowLeft size={24} className="text-white" />
          </button>
          <h1 className="text-heading-md text-white">Settings</h1>
        </div>
      </div>

      <div className="px-6 mt-6 space-y-6">
        {settingsSections.map((section) => (
          <div key={section.title}>
            <h2 className="text-heading-sm text-text-primary mb-3 px-2">
              {section.title}
            </h2>
            <div className="bg-white rounded-card shadow-custom overflow-hidden">
              {section.items.map((item, index) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    className={`w-full p-4 flex items-center gap-4 active:bg-background transition-colors ${
                      index !== section.items.length - 1
                        ? 'border-b border-gray-100'
                        : ''
                    }`}
                  >
                    <div className="p-2 bg-primary/10 rounded-input">
                      <Icon size={20} className="text-primary" />
                    </div>
                    <span className="flex-1 text-body text-text-primary font-medium text-left">
                      {item.label}
                    </span>
                    {item.value && (
                      <span className="text-caption text-text-secondary">
                        {item.value}
                      </span>
                    )}
                    <ChevronRight size={20} className="text-text-secondary" />
                  </button>
                )
              })}
            </div>
          </div>
        ))}

        {/* App Version */}
        <div className="text-center pt-6">
          <p className="text-caption text-text-secondary">
            Avicure Health Platform
          </p>
          <p className="text-caption text-text-secondary mt-1">
            Version 1.0.0
          </p>
        </div>
      </div>
    </div>
  )
}
