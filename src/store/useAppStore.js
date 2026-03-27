import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useAppStore = create(
  persist(
    (set, get) => ({
      user: null,
      setUser: (user) => set({ user }),
      logout: () => set({ user: null }),

      routes: [
        { id: 'R1', origin: 'Downtown', destination: 'North Station', price: 15, duration: '45 mins', seats: 40, available: 12, times: ['08:00', '10:00', '12:00', '14:00', '16:00'] },
        { id: 'R2', origin: 'East Side', destination: 'West Gate', price: 20, duration: '60 mins', seats: 35, available: 5, times: ['07:30', '09:30', '11:30', '13:30', '15:30'] },
        { id: 'R3', origin: 'South Plaza', destination: 'Downtown', price: 12, duration: '30 mins', seats: 45, available: 20, times: ['08:15', '09:15', '10:15', '11:15', '12:15'] },
        { id: 'R4', origin: 'City Center', destination: 'Airport', price: 25, duration: '50 mins', seats: 50, available: 42, times: ['06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00'] },
        { id: 'R5', origin: 'North Station', destination: 'South Plaza', price: 18, duration: '55 mins', seats: 40, available: 15, times: ['07:00', '09:00', '11:00', '13:00', '15:00'] },
      ],

      bookings: [
        { id: 'B1', routeId: 'R1', routeName: 'Downtown - North Station', origin: 'Downtown', destination: 'North Station', date: '2026-03-28', time: '10:00', seat: '12A', price: 15, status: 'active', qrCode: 'SM-R1-B1-12A' },
        { id: 'B2', routeId: 'R3', routeName: 'South Plaza - Downtown', origin: 'South Plaza', destination: 'Downtown', date: '2026-03-25', time: '09:15', seat: '05C', price: 12, status: 'used', qrCode: 'SM-R3-B2-05C' },
      ],

      addBooking: (booking) => set((state) => ({ 
        bookings: [booking, ...state.bookings] 
      })),

      buses: [
        { id: 'BUS1', name: 'Metro Express 1', status: 'On time', lat: -1.9441, lng: 30.0619, route: 'R1', speed: '45km/h', delay: 0 },
        { id: 'BUS2', name: 'West Line 4', status: 'Delayed', lat: -1.9501, lng: 30.0589, route: 'R2', speed: '32km/h', delay: 15 },
        { id: 'BUS3', name: 'South Shuttle', status: 'On time', lat: -1.9381, lng: 30.0759, route: 'R3', speed: '50km/h', delay: 0 },
        { id: 'BUS4', name: 'Airport Flyer', status: 'On time', lat: -1.9601, lng: 30.1289, route: 'R4', speed: '60km/h', delay: 0 },
      ],

      updateBusLocation: (busId, newPos) => set((state) => ({
        buses: state.buses.map(bus => bus.id === busId ? { ...bus, ...newPos } : bus)
      })),

      notifications: [
        { id: 'N1', title: 'Trip Reminder', message: 'Your trip from Downtown is starting in 30 minutes!', type: 'info', time: '5 mins ago', read: false },
        { id: 'N2', title: 'Bus Delayed', message: 'West Line 4 is delayed by 15 minutes due to traffic.', type: 'warning', time: '20 mins ago', read: true },
      ],

      addNotification: (notif) => set((state) => ({
        notifications: [notif, ...state.notifications]
      })),

      markAsRead: (id) => set((state) => ({
        notifications: state.notifications.map(n => n.id === id ? { ...n, read: true } : n)
      })),

      adminStats: {
        totalBuses: 48,
        activeTrips: 124,
        totalUsers: 1542,
        systemStatus: 'Optimal',
        revenueToday: 2450,
      }

    }),
    {
      name: 'smart-move-storage',
    }
  )
)

export default useAppStore
