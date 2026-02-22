import { Link } from 'react-router-dom'
import Button from '../components/Button'
import './Home.css'

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1 className="hero-title">Luxury Hotel</h1>
            <p className="hero-subtitle">
              Exceptional stays and impeccable service in an atmosphere of refined elegance.
            </p>
            <Button to="/booking" variant="primary" className="btn-large">
              Book Your Stay
            </Button>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="section highlights">
        <div className="container">
          <h2 className="section-title">Experience Excellence</h2>
          <div className="highlights-grid">
            <div className="highlight-card">
              <div className="highlight-icon">🏨</div>
              <h3>Luxury Suites</h3>
              <p>
                Indulge in our meticulously designed suites, each offering breathtaking views 
                and unparalleled comfort.
              </p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon">🍽️</div>
              <h3>World-Class Dining</h3>
              <p>
                Savor exquisite cuisine crafted by award-winning chefs in our elegant 
                restaurants and lounges.
              </p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon">💆</div>
              <h3>Spa & Wellness</h3>
              <p>
                Rejuvenate your mind and body at our luxurious spa, featuring premium 
                treatments and facilities.
              </p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon">📍</div>
              <h3>Prime Location</h3>
              <p>
                Nestled in the heart of the city, offering easy access to cultural landmarks 
                and entertainment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="section welcome">
        <div className="container">
          <div className="welcome-content">
            <h2 className="section-title">A Legacy of Hospitality</h2>
            <p className="welcome-text">
              For over a century, Luxury Hotel has been synonymous with exceptional service 
              and timeless elegance. Our commitment to excellence ensures that every guest 
              experiences the perfect blend of sophistication and warmth. From the moment you 
              arrive, our dedicated team is committed to making your stay unforgettable.
            </p>
            <p className="welcome-text">
              Whether you're visiting for business or leisure, our world-class amenities, 
              stunning architecture, and attention to detail create an atmosphere of refined 
              luxury that sets us apart.
            </p>
            <Button to="/about" variant="secondary">
              Learn More About Us
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Experience Luxury — Book Your Stay</h2>
            <p className="cta-text">
              Reserve your room today and discover why we're the premier destination for 
              discerning travelers.
            </p>
            <Button to="/booking" variant="primary" className="btn-large">
              Reserve Now
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
