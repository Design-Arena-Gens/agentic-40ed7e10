import { ArrowLeft, FileText, Download, Eye, Calendar } from 'lucide-react'

interface MedicalRecordsScreenProps {
  onNavigate: (screen: string) => void
}

const records = [
  {
    id: 1,
    title: 'Blood Test Results',
    date: 'Nov 10, 2024',
    doctor: 'Dr. Sarah Johnson',
    type: 'Lab Report',
    status: 'Normal',
    color: '#4CAF50',
  },
  {
    id: 2,
    title: 'X-Ray - Chest',
    date: 'Nov 5, 2024',
    doctor: 'Dr. Michael Chen',
    type: 'Imaging',
    status: 'Reviewed',
    color: '#2D5F4F',
  },
  {
    id: 3,
    title: 'Prescription',
    date: 'Oct 28, 2024',
    doctor: 'Dr. Emily Rodriguez',
    type: 'Medication',
    status: 'Active',
    color: '#FF9800',
  },
  {
    id: 4,
    title: 'ECG Report',
    date: 'Oct 15, 2024',
    doctor: 'Dr. Sarah Johnson',
    type: 'Diagnostic',
    status: 'Normal',
    color: '#4CAF50',
  },
]

export default function MedicalRecordsScreen({ onNavigate }: MedicalRecordsScreenProps) {
  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <div className="bg-primary px-6 pt-12 pb-6 rounded-b-[32px]">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => onNavigate('home')}
            className="p-2 -ml-2 active:scale-95 transition-transform"
          >
            <ArrowLeft size={24} className="text-white" />
          </button>
          <h1 className="text-heading-md text-white">Medical Records</h1>
        </div>

        {/* Search can be added here */}
      </div>

      <div className="px-6 mt-6">
        {/* Summary Card */}
        <div className="bg-gradient-to-br from-primary to-primary-light rounded-card p-6 shadow-custom mb-6">
          <div className="flex items-center justify-between text-white">
            <div>
              <p className="text-caption text-white/80 mb-1">Total Records</p>
              <h2 className="text-heading-lg">{records.length}</h2>
            </div>
            <div className="bg-white/20 p-4 rounded-full backdrop-blur-sm">
              <FileText size={32} />
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {['All', 'Lab Reports', 'Prescriptions', 'Imaging'].map((filter) => (
            <button
              key={filter}
              className={`flex-shrink-0 px-5 py-2 rounded-chip text-caption transition-all ${
                filter === 'All'
                  ? 'bg-primary text-white font-semibold'
                  : 'bg-white text-text-secondary border border-gray-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Records List */}
        <div className="space-y-4">
          {records.map((record) => (
            <div
              key={record.id}
              className="bg-white rounded-card p-5 shadow-custom"
            >
              <div className="flex gap-4">
                <div
                  className="p-4 rounded-input flex-shrink-0"
                  style={{ backgroundColor: `${record.color}15` }}
                >
                  <FileText size={28} style={{ color: record.color }} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="text-body font-semibold text-text-primary mb-1">
                        {record.title}
                      </h3>
                      <p className="text-caption text-text-secondary">
                        {record.doctor}
                      </p>
                    </div>
                    <span
                      className="px-3 py-1 rounded-chip text-caption font-medium"
                      style={{
                        backgroundColor: `${record.color}15`,
                        color: record.color,
                      }}
                    >
                      {record.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <Calendar size={14} className="text-text-secondary" />
                    <span className="text-caption text-text-secondary">
                      {record.date}
                    </span>
                    <span className="text-caption text-text-secondary">•</span>
                    <span className="text-caption text-text-secondary">
                      {record.type}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-primary text-white rounded-input text-caption font-medium active:scale-95 transition-transform">
                      <Eye size={16} />
                      View
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-background text-text-primary rounded-input text-caption font-medium active:scale-95 transition-transform">
                      <Download size={16} />
                      Download
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Upload Button */}
        <button className="w-full mt-6 bg-primary text-white text-button py-4 rounded-button shadow-custom active:scale-95 transition-transform">
          + Upload New Record
        </button>
      </div>
    </div>
  )
}
