import axios from 'axios'

const api = axios.create({ baseURL: '/' })

export async function searchFlights(params) {
  try {
    const res = await api.get('/api/flights', { params })
    return res.data
  } catch (e) {
    throw e
  }
}

export async function createBooking(payload) {
  const res = await api.post('/api/bookings', payload)
  return res.data
}

export default api
