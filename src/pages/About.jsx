import './About.css'

function About() {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <h1>Our Story</h1>
          <p className="hero-subtitle">
            A century of excellence in hospitality
          </p>
        </div>
      </section>

      {/* Hotel Story */}
      <section className="section story-section">
        <div className="container">
          <div className="story-content">
            <h2>A Legacy of Luxury</h2>
            <div className="story-text">
              <p>
                Founded in 1920, Luxury Hotel has stood as a beacon of elegance and 
                sophistication for over a century. What began as a vision to create the 
                world's most exceptional hospitality experience has evolved into a timeless 
                institution that continues to set the standard for luxury accommodations.
              </p>
              <p>
                Our historic building, with its stunning architecture and meticulous attention 
                to detail, has welcomed dignitaries, artists, business leaders, and discerning 
                travelers from around the globe. Each guest who walks through our doors becomes 
                part of our rich history, and we are honored to be part of their journey.
              </p>
              <p>
                Today, while we honor our storied past, we embrace innovation and modernity. 
                Our commitment to excellence remains unwavering, as we continuously evolve to 
                meet the changing needs of our guests while preserving the timeless elegance 
                that defines us.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section values-section">
        <div className="container">
          <h2 className="section-title">Our Core Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🏛️</div>
              <h3>Heritage</h3>
              <p>
                We honor our century-old tradition of excellence while embracing the future 
                with innovation and forward-thinking hospitality.
              </p>
            </div>
            
            <div className="value-card">
              <div className="value-icon">⭐</div>
              <h3>Excellence</h3>
              <p>
                Every detail matters. From the moment you arrive until you depart, we strive 
                for perfection in every interaction and experience.
              </p>
            </div>
            
            <div className="value-card">
              <div className="value-icon">🌱</div>
              <h3>Sustainability</h3>
              <p>
                We are committed to environmental stewardship, ensuring that luxury and 
                sustainability go hand in hand for future generations.
              </p>
            </div>
            
            <div className="value-card">
              <div className="value-icon">❤️</div>
              <h3>Service</h3>
              <p>
                Our dedicated team is the heart of our hotel, providing personalized, 
                attentive service that anticipates and exceeds your every need.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section mission-section">
        <div className="container">
          <div className="mission-content">
            <h2>Our Mission</h2>
            <p className="mission-text">
              To create unforgettable experiences that blend timeless elegance with modern 
              luxury, where every guest feels valued, pampered, and inspired. We believe 
              that true luxury lies not just in beautiful surroundings, but in the genuine 
              care and attention we provide to each person who entrusts us with their stay.
            </p>
            <p className="mission-text">
              Our vision extends beyond being a hotel—we aim to be a destination where 
              memories are made, where business is conducted with ease, and where relaxation 
              and rejuvenation are paramount. We invite you to become part of our story.
            </p>
          </div>
        </div>
      </section>

      {/* Team Placeholder */}
      <section className="section team-section">
        <div className="container">
          <h2 className="section-title">Leadership Team</h2>
          <div className="team-placeholder">
            <p>Our exceptional leadership team brings decades of experience in luxury hospitality, 
            ensuring that every aspect of your stay exceeds expectations.</p>
            <p className="team-note">Team profiles will be featured here in future updates.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
