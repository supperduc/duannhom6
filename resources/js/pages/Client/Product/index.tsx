import React from 'react'

function index() {
  return (
    <>
      <section className="container pt-6 pb-13 pb-lg-20">
        <div className="row">
          <div className="col-md-6 pe-lg-13">
            <div className="row">
              <div className="col-xl-2 pe-xl-0 order-1 order-xl-0 mt-5 mt-xl-0">
                <div
                  id="vertical-slider-thumb"
                  className="slick-slider slick-slider-thumb ps-1 ms-n3 me-n4 mx-xl-0"
                  data-slick-options='{ "arrows": false, "asNavFor": "#vertical-slider-slides", "dots": false, "focusOnSelect": true, "responsive": [{ "breakpoint": 1260, "settings": { "vertical": false } }], "slidesToShow": 4, "vertical": true }'
                >
                  <img
                    src="#"
                    data-src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/shop/product-gallery-05-154x205.jpg"
                    className="cursor-pointer lazy-image mx-3 mx-xl-0 px-0 mb-xl-7"
                    width="75"
                    height="100"
                    alt=""
                  />
                  <img
                    src="#"
                    data-src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/shop/product-gallery-06-154x205.jpg"
                    className="cursor-pointer lazy-image mx-3 mx-xl-0 px-0 mb-xl-7"
                    width="75"
                    height="100"
                    alt=""
                  />
                  <img
                    src="#"
                    data-src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/shop/product-gallery-07-154x205.jpg"
                    className="cursor-pointer lazy-image mx-3 mx-xl-0 px-0 mb-xl-7"
                    width="75"
                    height="100"
                    alt=""
                  />
                  <div className="position-relative cursor-pointer mx-3 mx-xl-0 px-0 mb-xl-7">
                    <img
                      src="#"
                      data-src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/shop/product-gallery-08-154x205.jpg"
                      className="w-100 lazy-image"
                      alt="product gallery"
                      width="75"
                      height="100"
                    />
                    <div className="card-img-overlay d-inline-flex flex-column align-items-center justify-content-center">
                      <div className="d-flex justify-content-center align-items-center rounded-circle product-gallery-video-thumb text-body-emphasis bg-body">
                        <i className="fas fa-play"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-10 ps-xl-8 pe-xl-0 order-0 order-xl-1">
                <div
                  id="vertical-slider-slides"
                  className="slick-slider slick-slider-arrow-inside slick-slider-dots-inside slick-slider-dots-light g-0"
                  data-slick-options='{ "arrows": false, "asNavFor": "#vertical-slider-thumb", "dots": false, "slidesToShow": 1, "vertical": true }'
                >
                  <a href="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/shop/product-gallery-05.jpg" data-gallery="product-gallery" data-thumb-src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/shop/product-gallery-05.jpg">
                    <img  src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/shop/product-gallery-05.jpg" width="540" height="720" className="h-auto lazy-image" alt="" />
                  </a>
                  <a href="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/shop/product-gallery-06.jpg" data-gallery="product-gallery" data-thumb-src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/shop/product-gallery-06.jpg">
                    <img  src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/shop/product-gallery-06.jpg" width="540" height="720" className="h-auto lazy-image" alt="" />
                  </a>
                  <a href="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/shop/product-gallery-07.jpg" data-gallery="product-gallery" data-thumb-src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/shop/product-gallery-07.jpg">
                    <img  src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/shop/product-gallery-07.jpg" width="540" height="720" className="h-auto lazy-image" alt="" />
                  </a>
                  <div className="position-relative">
                    <img  src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/shop/product-gallery-08.jpg" width="540" height="720" className="h-auto lazy-image" alt="" />
                    <div className="card-img-overlay d-inline-flex flex-column align-items-center justify-content-center">
                      <a href="https://www.youtube.com/watch?v=6v2L2UGZJAM" className="view-video d-flex justify-content-center align-items-center rounded-circle product-gallery-video btn btn-white">
                        <i className="fas fa-play"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-6 pt-md-0 pt-10">
            <p className="d-flex align-items-center mb-6">
              <span className="text-decoration-line-through">39.00</span>
              <span className="fs-18px text-body-emphasis ps-6 fw-bold">29.00</span>
              <span className="badge text-bg-primary fs-6 fw-semibold ms-7 px-6 py-3">20%</span>
            </p>
            <h1 className="mb-4 pb-2 fs-4">Natural Coconut Cleansing Oil</h1>
            <div className="d-flex align-items-center fs-15px mb-6">
              <p className="mb-0 fw-semibold text-body-emphasis">4.86</p>
              <div className="d-flex align-items-center fs-12px justify-content-center mb-0 px-6 rating-result">
                <div className="rating">
                  <div className="empty-stars">
    
                  </div>
                  <div className="filled-stars" style={{ width: '96%' }}>
                    
                  </div>
                </div>
              </div>
              <a href="#" className="border-start ps-6 text-body">Read 2947 reviews</a>
            </div>
            <p className="fs-15px">Niacinamide and Vitamin C are two anti-aging superstars...</p>
            <form className="product-info-custom">
             
            </form>
            <div className="d-flex align-items-center flex-wrap">
              <a href="compare.html" className="text-decoration-none fw-semibold fs-6 me-9 pe-2 d-flex align-items-center">
                <svg className="icon fs-5">
                  <use xlinkHref="#icon-arrows-left-right-light"></use>
                </svg>
                <span className="ms-4 ps-2">Compare</span>
              </a>
              <a href="#" className="text-decoration-none fw-semibold fs-6 me-9 pe-2 d-flex align-items-center">
                <svg className="icon fs-5">
                  <use xlinkHref="#icon-star-light"></use>
                </svg>
                <span className="ms-4 ps-2">Add to wishlist</span>
              </a>
            </div>
            <ul className="single-product-meta list-unstyled border-top pt-7 mt-7">
              <li className="d-flex mb-4 pb-2 align-items-center">
                <span className="text-body-emphasis fw-semibold fs-14px">Sku:</span>
                <span className="ps-4">SF09281</span>
              </li>
            
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}

export default index
