// Mock data storage using localStorage

export const saveMockBooking = (bookingData) => {
  const bookings = getMockBookings();
  const newBooking = {
    ...bookingData,
    id: Date.now().toString(),
    timestamp: new Date().toISOString(),
    status: 'pending'
  };
  bookings.push(newBooking);
  localStorage.setItem('blocked_pipes_bookings', JSON.stringify(bookings));
  return newBooking;
};

export const getMockBookings = () => {
  const bookings = localStorage.getItem('blocked_pipes_bookings');
  return bookings ? JSON.parse(bookings) : [];
};

export const clearMockBookings = () => {
  localStorage.removeItem('blocked_pipes_bookings');
};
