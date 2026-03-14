export default function NavBar(){
    return(
        <>
          <nav className="navbar navbar-expand-lg">
              <img
                src="/images/logo.jpeg"
                alt="Kalpana Jewellery"
                width="45"
                height="45"
                className="me-2 img-logo"
              />
              <a className="navbar-brand start-nav-item" href="/">
                Kalpana Jewellery
              </a>

              <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarNav"
                aria-controls="navbarNav"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span className="navbar-toggler-icon text-light"></span>
              </button>

              <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav">
                  <li className="nav-item">
                    <a className="nav-link ms-4 " href="/">
                      Home
                    </a>
                  </li>

                  <li className="nav-item">
                    <a className="nav-link ms-4 " href="/shop">
                      Shop
                    </a>
                  </li>

                  <li className="nav-item">
                    <a className="nav-link ms-4  " href="/about">
                      About Us
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link ms-4 " href="/gallery">
                      Gallery
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link ms-4 " href="/contact">
                      Contact Us
                    </a>
                  </li>
                </ul>
              </div>
            </nav>
        </>
    )
}