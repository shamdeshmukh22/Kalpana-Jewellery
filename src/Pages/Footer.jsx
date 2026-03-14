export default function Footer(){
    return(
    <>
    <footer className="footer-section mt-5">
  <div className="container p-5">
    <div className="row g-4">
      
      {/* Brand & Socials */}
      <div className="col-lg-3 col-md-6">
        <h4 className="footer-logo mb-4">Kalpna Jewellery</h4>
        <p className="footer-text">
          Exquisite craftsmanship since 1995. We specialize in bespoke gold and diamond jewellery for your most precious moments.
        </p>
        <div className="footer-socials">
          <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
          <a href="#"><i className="fa-brands fa-instagram"></i></a>
          <a href="#"><i className="fa-brands fa-whatsapp"></i></a>
        </div>
      </div>

      {/* Quick Links */}
      <div className="col-lg-2 col-md-6 ps-lg-5">
        <h5 className="footer-heading mb-4">Explore</h5>
        <ul className="list-unstyled footer-links">
          <li><a href="/">Home</a></li>
          <li><a href="/collection">Collections</a></li>
          <li><a href="/about">Our Story</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </div>

      {/* Services */}
      <div className="col-lg-3 col-md-6">
        <h5 className="footer-heading mb-4">Services</h5>
        <ul className="list-unstyled footer-links">
          <li><a href="#">Custom Design</a></li>
          <li><a href="#">Jewellery Cleaning</a></li>
          <li><a href="#">Gold Exchange</a></li>
          <li><a href="#">Diamond Grading</a></li>
        </ul>
      </div>

      {/* Newsletter */}
      <div className="col-lg-4 col-md-6">
        <h5 className="footer-heading mb-4">Join Our Inner Circle</h5>
        <p className="footer-text">Subscribe to receive updates on new collections and private events.</p>
        <div className="footer-newsletter d-flex">
          <input type="email" className="form-control newsletter-input" placeholder="Email Address" />
          <button className="btn btn-gold-footer">JOIN</button>
        </div>
      </div>

    </div>

    {/* Bottom Bar */}
    <div className="footer-bottom mt-5 pt-4 text-center">
      <hr className="footer-hr" />
      <p className="footer-text mb-0 mt-3">
        &copy; 2026 Kalpna Jewellery. All Rights Reserved. | Designed with ❤️
      </p>
    </div>
  </div>
</footer>
<style>
    
</style>
    </>
    )
}