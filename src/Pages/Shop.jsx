import Footer from "./Footer";
import NavBar from "./NavBar";

export default function Shop(){
    return(
        <>
        <div className="container-fluid">
                <div className="row ">
                  <div className="col-md-12  bg-dark  p-0 ps-5 ">
                    <NavBar />
                  </div>

                   <div className="col-md-12 p-0">
                              <Footer />
                            </div>
                            </div>
                            
                        </div>
        </>
    )
}