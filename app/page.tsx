'use client'

import { useState } from 'react'
import SplashScreen from '@/components/screens/SplashScreen'
import OnboardingScreen from '@/components/screens/OnboardingScreen'
import HomeScreen from '@/components/screens/HomeScreen'
import DoctorsScreen from '@/components/screens/DoctorsScreen'
import AppointmentsScreen from '@/components/screens/AppointmentsScreen'
import ProfileScreen from '@/components/screens/ProfileScreen'
import DoctorDetailScreen from '@/components/screens/DoctorDetailScreen'
import BookAppointmentScreen from '@/components/screens/BookAppointmentScreen'
import AppointmentConfirmationScreen from '@/components/screens/AppointmentConfirmationScreen'
import ChatScreen from '@/components/screens/ChatScreen'
import MedicalRecordsScreen from '@/components/screens/MedicalRecordsScreen'
import LabTestsScreen from '@/components/screens/LabTestsScreen'
import HospitalsScreen from '@/components/screens/HospitalsScreen'
import NotificationsScreen from '@/components/screens/NotificationsScreen'
import SettingsScreen from '@/components/screens/SettingsScreen'
import EmergencyScreen from '@/components/screens/EmergencyScreen'

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState('splash')
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null)

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen onComplete={() => setCurrentScreen('onboarding')} />
      case 'onboarding':
        return <OnboardingScreen onComplete={() => setCurrentScreen('home')} />
      case 'home':
        return <HomeScreen onNavigate={setCurrentScreen} />
      case 'doctors':
        return <DoctorsScreen onNavigate={setCurrentScreen} onSelectDoctor={(doctor) => {
          setSelectedDoctor(doctor)
          setCurrentScreen('doctor-detail')
        }} />
      case 'appointments':
        return <AppointmentsScreen onNavigate={setCurrentScreen} />
      case 'profile':
        return <ProfileScreen onNavigate={setCurrentScreen} />
      case 'doctor-detail':
        return <DoctorDetailScreen doctor={selectedDoctor} onNavigate={setCurrentScreen} onBook={() => setCurrentScreen('book-appointment')} />
      case 'book-appointment':
        return <BookAppointmentScreen doctor={selectedDoctor} onNavigate={setCurrentScreen} onConfirm={() => setCurrentScreen('appointment-confirmation')} />
      case 'appointment-confirmation':
        return <AppointmentConfirmationScreen onNavigate={setCurrentScreen} />
      case 'chat':
        return <ChatScreen onNavigate={setCurrentScreen} />
      case 'medical-records':
        return <MedicalRecordsScreen onNavigate={setCurrentScreen} />
      case 'lab-tests':
        return <LabTestsScreen onNavigate={setCurrentScreen} />
      case 'hospitals':
        return <HospitalsScreen onNavigate={setCurrentScreen} />
      case 'notifications':
        return <NotificationsScreen onNavigate={setCurrentScreen} />
      case 'settings':
        return <SettingsScreen onNavigate={setCurrentScreen} />
      case 'emergency':
        return <EmergencyScreen onNavigate={setCurrentScreen} />
      default:
        return <HomeScreen onNavigate={setCurrentScreen} />
    }
  }

  return <main className="min-h-screen">{renderScreen()}</main>
}
