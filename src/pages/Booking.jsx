import { useState } from 'react'
import Button from '../components/Button'
import './Booking.css'

function Booking() {
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    guests: '1',
    roomType: '',
    specialRequests: ''
  })
  
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.checkIn) {
      newErrors.checkIn = 'Check-in date is required'
    } else {
      const checkInDate = new Date(formData.checkIn)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      if (checkInDate < today) {
        newErrors.checkIn = 'Check-in date cannot be in the past'
      }
    }
    
    if (!formData.checkOut) {
      newErrors.checkOut = 'Check-out date is required'
    } else if (formData.checkIn) {
      const checkInDate = new Date(formData.checkIn)
      const checkOutDate = new Date(formData.checkOut)
      if (checkOutDate <= checkInDate) {
        newErrors.checkOut = 'Check-out date must be after check-in date'
      }
    }
    
    if (!formData.roomType) {
      newErrors.roomType = 'Please select a room type'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validateForm()) {
      // In a real app, this would send data to a backend
      console.log('Booking submitted:', formData)
      setSubmitted(true)
      // Reset form after 5 seconds
      setTimeout(() => {
        setSubmitted(false)
        setFormData({
          checkIn: '',
          checkOut: '',
          guests: '1',
          roomType: '',
          specialRequests: ''
        })
      }, 5000)
    }
  }

  if (submitted) {
    return (
      <div className="booking-page">
        <div className="container">
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h2>Booking Request Submitted!</h2>
            <p>
              Thank you for your reservation request. Our team will contact you shortly 
              to confirm your booking details.
            </p>
            <p className="success-details">
              <strong>Check-in:</strong> {formData.checkIn}<br />
              <strong>Check-out:</strong> {formData.checkOut}<br />
              <strong>Guests:</strong> {formData.guests}<br />
              <strong>Room Type:</strong> {formData.roomType}
            </p>
            <Button to="/" variant="primary">
              Return to Home
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="booking-page">
      <div className="container">
        <div className="booking-header">
          <h1>Reserve Your Stay</h1>
          <p>Fill out the form below to request a reservation</p>
        </div>
        
        <form className="booking-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="checkIn">Check-in Date *</label>
              <input
                type="date"
                id="checkIn"
                name="checkIn"
                value={formData.checkIn}
                onChange={handleChange}
                className={errors.checkIn ? 'error' : ''}
                min={new Date().toISOString().split('T')[0]}
              />
              {errors.checkIn && <span className="error-message">{errors.checkIn}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="checkOut">Check-out Date *</label>
              <input
                type="date"
                id="checkOut"
                name="checkOut"
                value={formData.checkOut}
                onChange={handleChange}
                className={errors.checkOut ? 'error' : ''}
                min={formData.checkIn || new Date().toISOString().split('T')[0]}
              />
              {errors.checkOut && <span className="error-message">{errors.checkOut}</span>}
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="guests">Number of Guests *</label>
              <select
                id="guests"
                name="guests"
                value={formData.guests}
                onChange={handleChange}
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5+">5+ Guests</option>
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="roomType">Room Type *</label>
              <select
                id="roomType"
                name="roomType"
                value={formData.roomType}
                onChange={handleChange}
                className={errors.roomType ? 'error' : ''}
              >
                <option value="">Select a room type</option>
                <option value="Deluxe Room">Deluxe Room</option>
                <option value="Executive Suite">Executive Suite</option>
                <option value="Presidential Suite">Presidential Suite</option>
                <option value="Penthouse">Penthouse</option>
              </select>
              {errors.roomType && <span className="error-message">{errors.roomType}</span>}
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="specialRequests">Special Requests</label>
            <textarea
              id="specialRequests"
              name="specialRequests"
              value={formData.specialRequests}
              onChange={handleChange}
              rows="4"
              placeholder="Any special requests or preferences..."
            />
          </div>
          
          <div className="form-actions">
            <Button type="submit" variant="primary" className="btn-large">
              Submit Reservation Request
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Booking
