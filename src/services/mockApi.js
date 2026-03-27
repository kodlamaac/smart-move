// Simulated API service for Smart Move
export const mockApi = {
  fetchRoutes: async () => {
    await new Promise(r => setTimeout(r, 1000));
    return [
        { id: 'R1', origin: 'Downtown', destination: 'North Station', price: 15, duration: '45 mins', seats: 40, available: 12, times: ['08:00', '10:00', '12:00', '14:00', '16:00'] },
        // ... more
    ];
  },
  
  processBooking: async (bookingData) => {
    await new Promise(r => setTimeout(r, 2000));
    return { success: true, bookingId: 'B' + Math.floor(Math.random() * 10000) };
  },

  broadcastNotification: async (message) => {
    await new Promise(r => setTimeout(r, 500));
    return { success: true };
  }
};
