import React, { useState, useEffect } from 'react';

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      rating: 5,
      text: "Absolutely stunning jewelry! The diamond necklace I bought for my wedding was breathtaking. Kalpna Jewellery exceeded all my expectations.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      location: "Mumbai"
    },
    {
      id: 2,
      name: "Aishwarya R.",
      rating: 5,
      text: "Perfect earrings for daily wear. Comfortable, elegant and gets compliments everywhere I go. Highly recommend!",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      location: "Delhi"
    },
    {
      id: 3,
      name: "Neha Patel",
      rating: 5,
      text: "Custom gold bangles for my anniversary - flawless craftsmanship! Fast delivery and excellent customer service.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      location: "Bangalore"
    },
    {
      id: 4,
      name: "Riya M.",
      rating: 5,
      text: "Festive collection is just wow! The kundan set was the highlight of Diwali celebrations. Will shop again!",
      image: "https://images.unsplash.com/photo-1570450128146-198994ee8ff7?w=150&h=150&fit=crop&crop=face",
      location: "Pune"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="testimonials-section py-5 bg-gradient-testimonials">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title animate__animated animate__fadeInUp">
            What Our <span className="gold-text">Customers</span> Say
          </h2>
          <div className="rating-stats animate__animated animate__fadeInUp animate__delay-1s">
            <div className="d-flex justify-content-center align-items-center">
              <i className="fas fa-star text-warning me-1"></i>
              <span className="fs-5 fw-bold me-3">4.9/5</span>
              <span className="text-muted">1,247 Reviews</span>
            </div>
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="testimonials-carousel position-relative">
              {testimonials.map((testimonial, index) => (
                <div 
                  key={testimonial.id}
                  className={`testimonial-card ${index === currentSlide ? 'active' : ''} animate__animated animate__zoomIn`}
                  style={{ opacity: index === currentSlide ? 1 : 0.3 }}
                >
                  <div className="row align-items-center g-4">
                    {/* Testimonial Content */}
                    <div className="col-lg-8">
                      <div className="stars mb-3">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <i key={i} className="fas fa-star text-warning"></i>
                        ))}
                      </div>
                      <p className="testimonial-text lead fw-light lh-lg">
                        "{testimonial.text}"
                      </p>
                      <div className="author-info">
                        <h5 className="author-name mb-1">{testimonial.name}</h5>
                        <span className="location-badge">{testimonial.location}</span>
                      </div>
                    </div>
                    
                    {/* Customer Image */}
                    <div className="col-lg-4 text-center">
                      <div className="customer-image-wrapper">
                        <img 
                          src={testimonial.image} 
                          alt={testimonial.name}
                          className="customer-image rounded-circle"
                        />
                        <div className="image-ring"></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Navigation Dots */}
              <div className="carousel-dots">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    className={`dot ${index === currentSlide ? 'active' : ''}`}
                    onClick={() => setCurrentSlide(index)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;