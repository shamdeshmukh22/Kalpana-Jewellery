import BestSeller from "./BestSeller";
import Footer from "./Footer";
import NavBar from "./NavBar";
export default function Home() {
  return (
    <>
      <div className="container-fluid">
        <div className="row ">
          <div className="col-md-12  bg-dark  p-0 ps-5 ">
            <NavBar />
          </div>
          {/* slider section */}
          <div className="col-md-12  ">
            <div
              id="carouselExampleIndicators"
              className="carousel slide"
              data-bs-ride="carousel"
            >
              <div className="carousel-indicators">
                <button
                  type="button"
                  data-bs-target="#carouselExampleIndicators"
                  data-bs-slide-to="0"
                  className="active"
                ></button>
                <button
                  type="button"
                  data-bs-target="#carouselExampleIndicators"
                  data-bs-slide-to="1"
                ></button>
                <button
                  type="button"
                  data-bs-target="#carouselExampleIndicators"
                  data-bs-slide-to="2"
                ></button>
              </div>

              <div className="carousel-inner">
                <div className="carousel-item active">
                  <img
                    src="/images/im1.png"
                    className="d-block w-100"
                    alt="slide1"
                  />
                  <div class="carousel-caption d-none d-md-block">
                    <h5>Kalpana Traditional Jewellery</h5>
                    <p>
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Fugit quaerat ipsum aliquid !
                    </p>
                  </div>
                </div>

                <div className="carousel-item">
                  <img
                    src="/images/im2.png"
                    className="d-block w-100"
                    alt="slide2"
                  />
                  <div class="carousel-caption d-none d-md-block">
                    <h5>Kalpana Traditional Jewellery</h5>
                    <p>
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Fugit quaerat ipsum aliquid !
                    </p>
                  </div>
                </div>

                <div className="carousel-item">
                  <img
                    src="/images/im3.png"
                    className="d-block w-100"
                    alt="slide3"
                  />
                  <div class="carousel-caption d-none d-md-block">
                    <h5>Kalpana Traditional Jewellery </h5>
                    <p>
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Fugit quaerat ipsum aliquid !
                    </p>
                  </div>
                </div>
              </div>

              <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#carouselExampleIndicators"
                data-bs-slide="prev"
              >
                <span className="carousel-control-prev-icon"></span>
              </button>

              <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#carouselExampleIndicators"
                data-bs-slide="next"
              >
                <span className="carousel-control-next-icon"></span>
              </button>
            </div>
          </div>


          {/* why choose us  */}
          <div className="col-md-12  ">
            
                  <h2 className="section-subtitle">Why Choose Kalpna Jewellery</h2>
                  <div
                    className="bg-warning mx-auto mt-3"
                    style={{ height: "2px", width: "60px" }}
                  ></div>
               

                <div className="row justify-content-center g-4">
                  {[
                    {
                      icon: "fa-gem",
                      title: "Authentic Purity",
                      text: "Every piece is hallmarked.",
                    },
                    {
                      icon: "fa-pencil-ruler",
                      title: "Bespoke Design",
                      text: "Custom designs for you.",
                    },
                    {
                      icon: "fa-award",
                      title: "Lifetime Warranty",
                      text: "Service you can trust.",
                    },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="col-md-3 ms-3 p-3 shadow-sm bg-white   rounded border text-center contact-card-best"
                    >
                      {/* Reuse the same icon-box style */}
                      <div className="icon-box-circle mb-4 mx-auto">
                        <i className={`fas ${item.icon}`}></i>
                      </div>
                      <h4 className="fw-bold mb-3 text-uppercase">
                        {item.title}
                      </h4>
                      <h5 className="text-secondary fw-normal">{item.text}</h5>
                      {/* Reuse the accent line */}
                      <div className="bottom-accent"></div>
                    </div>
                  ))}
                </div>
                
</div>


{/* best seller section */}
<div className="col-md-12 mt-5 ">
  <BestSeller/>
</div>

<div className="col-md-12">
  {/* <InstagramFeed/> */}
</div>
             <div className="col-md-12 p-0">
            <Footer />
          </div>
          </div>
          
      </div>
    </>
  );
}
