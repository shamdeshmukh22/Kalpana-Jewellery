import React, { useState } from "react";
import NavBar from "./NavBar";
import Footer from "./Footer";

const Contact = () => {
  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-12 bg-dark  ps-5">
            <NavBar />
          </div>
          <div className="col-md-12 section-title">
            <h5>Contact Us.</h5>
          </div>
          <section className="col-md-12 mb-5 mt-5 ">
            <div className="row">
              <div className="col-md-7 shadow-lg p-5 ms-4">
                <div className="row">
                  <div className="col-md-6 mt-4">
                    <label htmlFor="">
                      First Name <span className="text-danger">*</span>
                    </label>
                    <input type="text" className="form-control" name="" id="" />
                  </div>

                  <div className="col-md-6 mt-4">
                    <label htmlFor="">
                      Last Name <span className="text-danger">*</span>
                    </label>
                    <input type="text" className="form-control" name="" id="" />
                  </div>

                  <div className="col-md-6 mt-4">
                    <label htmlFor="">
                      Email<span className="text-danger">*</span>
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      name=""
                      id=""
                    />
                  </div>

                  <div className="col-md-6 mt-4">
                    <label htmlFor="">
                      mobile<span className="text-danger">*</span>
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      name=""
                      id=""
                    />
                  </div>
                  <div className="col-md-12 mt-4 mb-4">
                    <label htmlFor="">
                      Message<span className="text-danger">*</span>
                    </label>
                    <textarea name="" className="form-control" id=""></textarea>
                  </div>
                  <div className="col-md-12 text-center">
                    <button className=" btn btn-success pe-5 ps-5">
                      Submit
                    </button>
                  </div>
                </div>
              </div>
              <div className="col-md-4 p-3 ms-4">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60288.64580110166!2d75.02326720805856!3d19.19343935085685!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdb5a2c4f11b8e1%3A0xbf3f576c10f1f883!2sTisgaon%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1773522243754!5m2!1sen!2sin"
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </section>

        <div className="col-md-12 mb-5 mt-4 p-4">
  <div className="row justify-content-center">
    
    {/* Address Card */}
    <div className="col-md-3 shadow contact-detail contact-card-best p-5 m-3">
      <div className="icon-box-circle mb-4">
        <i className="fa-solid fa-house"></i>
      </div>
      <h4 className="fw-bold mb-3 text-uppercase">Address</h4>
      <h5 className="text-secondary fw-normal">Tisgoan, Ahilyanagar</h5>
      <div className="bottom-accent"></div>
    </div>

    {/* Email Card */}
    <div className="col-md-3 shadow contact-detail contact-card-best p-5 m-3">
      <div className="icon-box-circle mb-4">
        <i className="fa-solid fa-envelope"></i>
      </div>
      <h4 className="fw-bold mb-3 text-uppercase">Email</h4>
      <h5 className="text-secondary fw-normal">kalpna@gmail.com</h5>
      <div className="bottom-accent"></div>
    </div>

    {/* Mobile Card */}
    <div className="col-md-3 shadow contact-detail contact-card-best p-5 m-3">
      <div className="icon-box-circle mb-4">
        <i className="fa-solid fa-phone"></i>
      </div>
      <h4 className="fw-bold mb-3 text-uppercase">Mobile</h4>
      <h5 className="text-secondary fw-normal">+91 923232323</h5>
      <div className="bottom-accent"></div>
    </div>

  </div>
</div>
<div className="col-md-12 p-0">
    <Footer/>
</div>
        </div>
      </div>
    </>
  );
};

export default Contact;
