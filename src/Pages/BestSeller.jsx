
export default function BestSeller() {
   const products = [
    {
      id: 1,
      name: "Solitaire Diamond Necklace",
      price: "₹45,999",
      originalPrice: "₹59,999",
      image: "https://images.unsplash.com/photo-1616657415348-614a9daad618?w=300&h=400&fit=crop",
      rating: 4.9,
      sold: 127
    },
    {
      id: 2,
      name: "18K Gold Hoop Earrings",
      price: "₹12,499",
      originalPrice: "₹18,999",
      image: "https://images.unsplash.com/photo-1574712928131-30e7af4a3d9f?w=300&h=400&fit=crop",
      rating: 5.0,
      sold: 289
    },
    {
      id: 3,
      name: "Kundan Bridal Set",
      price: "₹89,999",
      originalPrice: "₹1,25,000",
      image: "https://images.unsplash.com/photo-1608043152266-63b7899a47f4?w=300&h=400&fit=crop",
      rating: 4.8,
      sold: 67
    },
    {
      id: 4,
      name: "Rose Gold Bracelet",
      price: "₹8,999",
      originalPrice: "₹14,999",
      image: "https://images.unsplash.com/photo-1587563871167-2ee8c3d1b99e?w=300&h=400&fit=crop",
      rating: 4.9,
      sold: 156
    },
  ];
  return (
    <>
      <div className="container-fluid">
        <div className="row">
          
          <div className="col-md-12">
            <section className="best-sellers py-5">
        <div className="p-0 section-title">
          <h4 className="p-4 pb-0">
            <span className="gold-text">Best</span> Sellers
          </h4>
            <p className="lead mt-2 pb-4 ms-4 animate__animated animate__fadeInUp animate__delay-1s">
            Most loved pieces by our customers
          </p>
        
        </div>

        <div className="row g-4">
          {products.map((product, index) => (
            <div key={product.id} className="col-lg-3 col-md-4 col-sm-6">
              <div className={`product-card animate__animated animate__fadeInUp post-${index + 1}`}>
                <div className="product-image-wrapper">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="product-image"
                  />
                  <div className="sale-badge">
                    <span>-25%</span>
                  </div>
                  <button className="quick-view-btn">
                    <i className="fas fa-eye"></i>
                  </button>
                </div>
                
                <div className="product-info p-3">
                  <h6 className="product-name">{product.name}</h6>
                  
                  <div className="product-rating mb-2">
                    <div className="stars">
                      {[...Array(5)].map((_, i) => (
                        <i 
                          key={i} 
                          className={`fas fa-star ${i < Math.floor(product.rating) ? 'text-warning' : 'text-muted'}`}
                        ></i>
                      ))}
                    </div>
                    <span className="rating-text">({product.sold} sold)</span>
                  </div>
                  
                  <div className="product-price">
                    <span className="current-price fw-bold">{product.price}</span>
                    <span className="original-price text-muted ms-2"><s>{product.originalPrice}</s></span>
                  </div>
                  
                  <button className="add-to-cart-btn mt-3 w-100">
                    <i className="fas fa-shopping-cart me-2"></i>Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <a href="/shop" className="btn btn-warning btn-lg view-all-btn">
            View All Products <i className="fas fa-arrow-right ms-2"></i>
          </a>
        </div>
    </section>
          </div>
          
        
        </div>
      </div>
    </>
  );
}

