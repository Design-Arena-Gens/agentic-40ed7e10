import { ArrowLeft, Bell, Calendar, FileText, Heart, Clock } from 'lucide-react'

interface NotificationsScreenProps {
  onNavigate: (screen: string) => void
}

const notifications = [
  {
    id: 1,
    type: 'appointment',
    icon: Calendar,
    color: '#2D5F4F',
    title: 'Appointment Reminder',
    message: 'Your appointment with Dr. Sarah Johnson is tomorrow at 9:00 AM',
    time: '2 hours ago',
    read: false,
  },
  {
    id: 2,
    type: 'report',
    icon: FileText,
    color: '#4CAF50',
    title: 'Lab Report Ready',
    message: 'Your blood test results are now available to view',
    time: '5 hours ago',
    read: false,
  },
  {
    id: 3,
    type: 'health',
    icon: Heart,
    color: '#F44336',
    title: 'Health Tip',
    message: 'Remember to stay hydrated! Drink at least 8 glasses of water daily',
    time: '1 day ago',
    read: true,
  },
  {
    id: 4,
    type: 'appointment',
    icon: Calendar,
    color: '#2D5F4F',
    title: 'Appointment Confirmed',
    message: 'Your appointment has been confirmed for Nov 17 at 10:00 AM',
    time: '2 days ago',
    read: true,
  },
  {
    id: 5,
    type: 'reminder',
    icon: Clock,
    color: '#FF9800',
    title: 'Medication Reminder',
    message: 'Time to take your evening medication',
    time: '3 days ago',
    read: true,
  },
  {
    id: 6,
    type: 'report',
    icon: FileText,
    color: '#4CAF50',
    title: 'Report Uploaded',
    message: 'Your X-ray report has been uploaded successfully',
    time: '5 days ago',
    read: true,
  },
]

export default function NotificationsScreen({ onNavigate }: NotificationsScreenProps) {
  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <div className="bg-primary px-6 pt-12 pb-6 rounded-b-[32px]">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('home')}
              className="p-2 -ml-2 active:scale-95 transition-transform"
            >
              <ArrowLeft size={24} className="text-white" />
            </button>
            <div>
              <h1 className="text-heading-md text-white">Notifications</h1>
              {unreadCount > 0 && (
                <p className="text-caption text-white/80">
                  {unreadCount} unread
                </p>
              )}
            </div>
          </div>
          <button className="text-caption text-white font-semibold">
            Mark all read
          </button>
        </div>
      </div>

      <div className="px-6 mt-6">
        {/* Today */}
        <div className="mb-6">
          <h2 className="text-heading-sm text-text-primary mb-4">Today</h2>
          <div className="space-y-3">
            {notifications
              .filter((n) => n.time.includes('hours'))
              .map((notification) => {
                const Icon = notification.icon
                return (
                  <div
                    key={notification.id}
                    className={`bg-white rounded-card p-4 shadow-custom transition-all ${
                      !notification.read ? 'border-l-4' : ''
                    }`}
                    style={{
                      borderLeftColor: !notification.read
                        ? notification.color
                        : 'transparent',
                    }}
                  >
                    <div className="flex gap-4">
                      <div
                        className="p-3 rounded-input flex-shrink-0"
                        style={{
                          backgroundColor: `${notification.color}15`,
                        }}
                      >
                        <Icon size={24} style={{ color: notification.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-1">
                          <h3 className="text-body font-semibold text-text-primary">
                            {notification.title}
                          </h3>
                          {!notification.read && (
                            <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-2"></div>
                          )}
                        </div>
                        <p className="text-body text-text-secondary mb-2">
                          {notification.message}
                        </p>
                        <span className="text-caption text-text-secondary">
                          {notification.time}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
          </div>
        </div>

        {/* Earlier */}
        <div className="mb-6">
          <h2 className="text-heading-sm text-text-primary mb-4">Earlier</h2>
          <div className="space-y-3">
            {notifications
              .filter((n) => !n.time.includes('hours'))
              .map((notification) => {
                const Icon = notification.icon
                return (
                  <div
                    key={notification.id}
                    className="bg-white rounded-card p-4 shadow-custom"
                  >
                    <div className="flex gap-4">
                      <div
                        className="p-3 rounded-input flex-shrink-0"
                        style={{
                          backgroundColor: `${notification.color}15`,
                        }}
                      >
                        <Icon size={24} style={{ color: notification.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-body font-semibold text-text-primary mb-1">
                          {notification.title}
                        </h3>
                        <p className="text-body text-text-secondary mb-2">
                          {notification.message}
                        </p>
                        <span className="text-caption text-text-secondary">
                          {notification.time}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
          </div>
        </div>

        {/* Empty State (when no notifications) */}
        {notifications.length === 0 && (
          <div className="text-center py-12">
            <div className="bg-background rounded-full p-8 inline-block mb-4">
              <Bell size={48} className="text-text-secondary" />
            </div>
            <h3 className="text-heading-sm text-text-primary mb-2">
              No Notifications
            </h3>
            <p className="text-body text-text-secondary">
              You're all caught up!
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
