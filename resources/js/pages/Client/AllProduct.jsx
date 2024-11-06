import { setCart } from '@/js/redux/cart';
import { notification } from 'antd';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
const { VITE_BASE_URL } = import.meta.env

function AllProduct() {
  const nav = useNavigate()
  const dispatch = useDispatch()
  const [api, contextHolder] = notification.useNotification({ maxCount: 1 })
  const [products, setProducts] = useState()

  useEffect(() => {
    window.scrollTo(0, 0);

    (async () => {
      try {
        let { data } = await axios.get('/api/products');
        setProducts(data.data)
      } catch (error) {
        console.log(error)
      }
    })();
  }, [])

  const addToCartNotifi = () => {
    api['success']({
      message: 'Add Success!',
      description:
        'The product has been add to your cart!',
      duration: 1
    });
  }

  return (
    <>
      {contextHolder}
      <section className="page-title z-index-2 position-relative">
        <div className="bg-body-secondary">
          <div className="container">
            <nav className="py-4 lh-30px" aria-label="breadcrumb">
              <ol className="breadcrumb justify-content-center py-1">
                <li className="breadcrumb-item"><span role='button' onClick={() => nav('/')}>Home</span></li>
                <li className="breadcrumb-item active" role='button' aria-current="page">All Product</li>
              </ol>
            </nav>
          </div>
        </div>
        <div className="text-center py-13">
          <div className="container">
            <h2 className="mb-0">All Product</h2>
          </div>
        </div>
      </section>
      <section className="container container-xxl">
        <div className="tool-bar mb-11 align-items-center justify-content-between d-lg-flex">
          <div className="tool-bar-left mb-6 mb-lg-0 fs-18px">We found <span className="text-body-emphasis fw-semibold">95</span>
            {' '}products available for you</div>
          <div className="tool-bar-right align-items-center d-flex ">
            <ul className="list-unstyled d-flex align-items-center list-inline me-lg-7 me-0 mb-0 ">
              <li className="list-inline-item me-7">
                <a className="fs-32px text-body-emphasis-hovertext-body-emphasis" href="#">
                  <svg className="icon icon-squares-four">
                    <use xlinkHref="#icon-squares-four" />
                  </svg>
                </a>
              </li>
              <li className="list-inline-item me-0">
                <a className="fs-32px text-body-emphasis-hover  text-muted" href="shop-layout-v5.html">
                  <svg className="icon icon-list">
                    <use xlinkHref="#icon-list" />
                  </svg>
                </a>
              </li>
            </ul>
            <ul className="list-unstyled d-flex align-items-center list-inline mb-0 ms-auto">
              <li className="list-inline-item me-0">
                <select className="form-select" name="orderby">
                  <option>Default sorting</option>
                  <option value="popularity">Sort by popularity</option>
                  <option value="rating">Sort by average rating</option>
                  <option value="date">Sort by latest</option>
                  <option value="price">Sort by price: low to high</option>
                  <option value="price-desc">Sort by price: high to low</option>
                </select>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <div className="container container-xxl pb-16 pb-lg-18">
        <div className="row">
          <div className="col-lg-9 order-lg-1">
            <div className="row gy-11">
              {products?.map(product => (
                <div key={product?.id} className="col-sm-6  col-lg-4 col-xl-3">
                  <div className="card card-product grid-2 bg-transparent border-0">
                    <figure className="card-img-top position-relative mb-7 overflow-hidden">
                      <span role='button' onClick={() => nav(`/product/${product?.id}`)} className="hover-zoom-in d-block" title="Shield Conditioner">
                        <img src={`${VITE_BASE_URL}/../storage/${product?.image}`} className="img-fluid lazy-image w-100" alt="Shield Conditioner" width={330} height={440} />
                      </span>
                      <div className="position-absolute d-flex z-index-2 product-actions  vertical"><a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm quick-view sm" href="#" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Quick View">
                        <span data-bs-toggle="modal" data-bs-target="#quickViewModal" className="d-flex align-items-center justify-content-center">
                          <svg className="icon icon-eye-light">
                            <use xlinkHref="#icon-eye-light" />
                          </svg>
                        </span>
                      </a>
                        <a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm wishlist sm" href="#" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Add To Wishlist">
                          <svg className="icon icon-star-light">
                            <use xlinkHref="#icon-star-light" />
                          </svg>
                        </a>
                        <a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm compare sm" href="compare.html" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Compare">
                          <svg className="icon icon-arrows-left-right-light">
                            <use xlinkHref="#icon-arrows-left-right-light" />
                          </svg>
                        </a>
                      </div>
                      <span
                        role='button'
                        onClick={async () => {
                          try {
                            let { data } = await axios.post('/api/cart/add', {
                              user_id: 13,
                              product_id: product?.id,
                              quantity: 1,
                              price: product?.price,
                              variant_id: 1
                            })
                            addToCartNotifi()
                            dispatch(setCart(data))
                          } catch (error) {
                            console.log(error)
                          }
                        }}
                        className="btn btn-add-to-cart btn-dark btn-hover-bg-primary btn-hover-border-primary position-absolute z-index-2 text-nowrap btn-sm px-6 py-3 lh-2"
                      >
                        Add To Cart
                      </span>
                    </figure>
                    <div className="card-body text-center p-0">
                      <span className="d-flex align-items-center price text-body-emphasis fw-bold justify-content-center mb-3 fs-6">
                        <ins className="text-decoration-none">{Number(product?.price).toLocaleString()} đ</ins></span>
                      <h4 className="product-title card-title text-primary-hover text-body-emphasis fs-15px fw-500 mb-3">
                        <span
                          className="text-decoration-none text-reset"
                          role='button'
                          onClick={() => nav(`/product/${product?.id}`)}
                        >
                          {product?.name}
                        </span>
                      </h4>
                      <div className="d-flex align-items-center fs-12px justify-content-center">
                        <div className="rating">
                          <div className="empty-stars">
                            <span className="star">
                              <svg className="icon star-o">
                                <use xlinkHref="#star-o" />
                              </svg>
                            </span>
                            <span className="star">
                              <svg className="icon star-o">
                                <use xlinkHref="#star-o" />
                              </svg>
                            </span>
                            <span className="star">
                              <svg className="icon star-o">
                                <use xlinkHref="#star-o" />
                              </svg>
                            </span>
                            <span className="star">
                              <svg className="icon star-o">
                                <use xlinkHref="#star-o" />
                              </svg>
                            </span>
                            <span className="star">
                              <svg className="icon star-o">
                                <use xlinkHref="#star-o" />
                              </svg>
                            </span>
                          </div>
                          <div className="filled-stars" style={{ width: '80%' }}>
                            <span className="star">
                              <svg className="icon star text-primary">
                                <use xlinkHref="#star" />
                              </svg>
                            </span>
                            <span className="star">
                              <svg className="icon star text-primary">
                                <use xlinkHref="#star" />
                              </svg>
                            </span>
                            <span className="star">
                              <svg className="icon star text-primary">
                                <use xlinkHref="#star" />
                              </svg>
                            </span>
                            <span className="star">
                              <svg className="icon star text-primary">
                                <use xlinkHref="#star" />
                              </svg>
                            </span>
                            <span className="star">
                              <svg className="icon star text-primary">
                                <use xlinkHref="#star" />
                              </svg>
                            </span>
                          </div>
                        </div><span className="reviews ms-4 pt-3 fs-14px">2947 reviews</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {/* <nav className="d-flex mt-13 pt-3 justify-content-center" aria-label="pagination" data-animate="fadeInUp">
              <ul className="pagination m-0">
                <li className="page-item">
                  <a className="page-link rounded-circle d-flex align-items-center justify-content-center" href="#" aria-label="Previous">
                    <svg className="icon">
                      <use xlinkHref="#icon-angle-double-left" />
                    </svg>
                  </a>
                </li>
                <li className="page-item"><a className="page-link" href="#">1</a></li>
                <li className="page-item active"><a className="page-link" href="#">2</a></li>
                <li className="page-item"><a className="page-link" href="#">3</a></li>
                <li className="page-item"><a className="page-link" href="#">...</a></li>
                <li className="page-item"><a className="page-link" href="#">6</a></li>
                <li className="page-item">
                  <a className="page-link rounded-circle d-flex align-items-center justify-content-center" href="#" aria-label="Next">
                    <svg className="icon">
                      <use xlinkHref="#icon-angle-double-right" />
                    </svg>
                  </a>
                </li>
              </ul>
            </nav> */}
          </div>
          <div className="col-lg-3 d-lg-block d-none">
            <div className="position-sticky top-0">
              <aside className="primary-sidebar pe-xl-9 me-xl-2 mt-12 pt-2 mt-lg-0 pt-lg-0">
                <div className="widget widget-product-category">
                  <h4 className="widget-title fs-5 mb-6">Category</h4>
                  <ul className="navbar-nav navbar-nav-cate" id="widget_product_category">
                    <li className="nav-item">
                      <a href="#" title="Body Care" className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center text-uppercase fs-14px fw-semibold letter-spacing-5"><span className="text-hover-underline">Body Care</span></a>
                    </li>
                    <li className="nav-item">
                      <a href="#" title="Skin care" className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center text-uppercase fs-14px fw-semibold letter-spacing-5 active">
                        <span className="text-hover-underline me-2">Skin care </span>
                        <span data-bs-toggle="collapse" data-bs-target="#cat_skin-care" className="caret flex-grow-1 d-flex align-items-center justify-content-end collapsed"><svg className="icon">
                          <use xlinkHref="#icon-plus" />
                        </svg></span> </a>
                      <div id="cat_skin-care" className="collapse show" data-bs-parent="#widget_product_category">
                        <ul className="navbar-nav nav-submenu ps-8">
                          <li className="nav-item">
                            <a className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center" href="#"><span className="text-hover-underline">Cleanser</span></a>
                          </li>
                          <li className="nav-item">
                            <a className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center" href="#"><span className="text-hover-underline">Toner</span></a>
                          </li>
                          <li className="nav-item">
                            <a className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center" href="#"><span className="text-hover-underline">Scrubs &amp; Masks</span></a>
                          </li>
                          <li className="nav-item">
                            <a className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center" href="#"><span className="text-hover-underline">Serum</span></a>
                          </li>
                          <li className="nav-item">
                            <a className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center" href="#"><span className="text-hover-underline">Face Oils</span></a>
                          </li>
                          <li className="nav-item">
                            <a className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center" href="#"><span className="text-hover-underline">Moisturizer</span></a>
                          </li>
                          <li className="nav-item">
                            <a className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center" href="#"><span className="text-hover-underline">Eye Cream</span></a>
                          </li>
                        </ul>
                      </div>
                    </li>
                    <li className="nav-item">
                      <a href="#" title="Hair Care" className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center text-uppercase fs-14px fw-semibold letter-spacing-5"><span className="text-hover-underline">Hair Care</span></a>
                    </li>
                    <li className="nav-item">
                      <a href="#" title="Accessories" className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center text-uppercase fs-14px fw-semibold letter-spacing-5"><span className="text-hover-underline">Accessories</span></a>
                    </li>
                  </ul>
                </div>
                <div className="widget widget-product-hightlight">
                  <h4 className="widget-title fs-5 mb-6">Hightlight</h4>
                  <ul className="navbar-nav navbar-nav-cate" id="widget_product_hightlight">
                    <li className="nav-item">
                      <a href="#" title="Best Seller" className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center"><span className="text-hover-underline">Best Seller</span></a>
                    </li>
                    <li className="nav-item">
                      <a href="#" title="New Arrivals" className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center"><span className="text-hover-underline">New Arrivals</span></a>
                    </li>
                    <li className="nav-item">
                      <a href="#" title="Sale" className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center"><span className="text-hover-underline">Sale</span></a>
                    </li>
                    <li className="nav-item">
                      <a href="#" title="Hot Items" className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center"><span className="text-hover-underline">Hot Items</span></a>
                    </li>
                  </ul>
                </div>
                <div className="widget widget-product-price">
                  <h4 className="widget-title fs-5 mb-6">Price</h4>
                  <ul className="navbar-nav navbar-nav-cate" id="widget_product_price">
                    <li className="nav-item">
                      <a href="#" title="All" className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center"><span className="text-hover-underline">All</span></a>
                    </li>
                    <li className="nav-item">
                      <a href="#" title="$10 - $50" className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center"><span className="text-hover-underline">$10 - $50</span></a>
                    </li>
                    <li className="nav-item">
                      <a href="#" title="$50 - $100" className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center"><span className="text-hover-underline">$50 - $100</span></a>
                    </li>
                    <li className="nav-item">
                      <a href="#" title="$100 - $200" className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center"><span className="text-hover-underline">$100 - $200</span></a>
                    </li>
                  </ul>
                </div>
                <div className="widget widget-product-size">
                  <h4 className="widget-title fs-5 mb-6">Size</h4>
                  <ul className="navbar-nav navbar-nav-cate" id="widget_product_size">
                    <li className="nav-item">
                      <a href="#" title="Single" className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center"><span className="text-hover-underline">Single</span></a>
                    </li>
                    <li className="nav-item">
                      <a href="#" title="5 Pack" className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center"><span className="text-hover-underline">5 Pack</span></a>
                    </li>
                    <li className="nav-item">
                      <a href="#" title="Full size" className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center"><span className="text-hover-underline">Full size</span></a>
                    </li>
                    <li className="nav-item">
                      <a href="#" title="Mini size" className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center"><span className="text-hover-underline">Mini size</span></a>
                    </li>
                  </ul>
                </div>
                <div className="widget widget-product_colors">
                  <h4 className="widget-title fs-5 mb-6">Colors</h4>
                  <ul className="navbar-nav navbar-nav-cate" id="widget_product_colors">
                    <li className="nav-item">
                      <a href="#" title="Black" className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center"><span className="square rounded-circle me-4" style={{ backgroundColor: '#000000' }} /> <span className="text-hover-underline">Black</span></a>
                    </li>
                    <li className="nav-item">
                      <a href="#" title="White" className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center"><span className="square rounded-circle me-4" style={{ backgroundColor: '#FFFFFF' }} /> <span className="text-hover-underline">White</span></a>
                    </li>
                    <li className="nav-item">
                      <a href="#" title="Pink" className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center"><span className="square rounded-circle me-4" style={{ backgroundColor: '#0E328E' }} /> <span className="text-hover-underline">Pink</span></a>
                    </li>
                    <li className="nav-item">
                      <a href="#" title="Maroon" className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center"><span className="square rounded-circle me-4" style={{ backgroundColor: '#672612' }} /> <span className="text-hover-underline">Maroon</span></a>
                    </li>
                    <li className="nav-item">
                      <a href="#" title="Red" className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center"><span className="square rounded-circle me-4" style={{ backgroundColor: '#C71818' }} /> <span className="text-hover-underline">Red</span></a>
                    </li>
                    <li className="nav-item">
                      <a href="#" title="Dark Heathe" className="text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center"><span className="square rounded-circle me-4" style={{ backgroundColor: '#5E5E5E' }} /> <span className="text-hover-underline">Dark Heathe</span></a>
                    </li>
                  </ul>
                </div>
                <div className="widget widget-tags">
                  <h4 className="widget-title fs-5 mb-6">Tags</h4>
                  <ul className="w-100 mt-n4 list-unstyled d-flex flex-wrap mb-0">
                    <li className="me-6 mt-4">
                      <a href="#" title="Cleansing" className="text-reset d-block text-decoration-none text-body-emphasis-hover text-hover-underline">Cleansing</a>
                    </li>
                    <li className="me-6 mt-4">
                      <a href="#" title="Make up" className="text-reset d-block text-decoration-none text-body-emphasis-hover text-hover-underline">Make
                        up</a>
                    </li>
                    <li className="me-6 mt-4">
                      <a href="#" title="eye cream" className="text-reset d-block text-decoration-none text-body-emphasis-hover text-hover-underline">eye
                        cream</a>
                    </li>
                    <li className="me-6 mt-4">
                      <a href="#" title="nail" className="text-reset d-block text-decoration-none text-body-emphasis-hover text-hover-underline">nail</a>
                    </li>
                    <li className="me-6 mt-4">
                      <a href="#" title="shampoo" className="text-reset d-block text-decoration-none text-body-emphasis-hover text-hover-underline">shampoo</a>
                    </li>
                    <li className="me-6 mt-4">
                      <a href="#" title="coffee bean" className="text-reset d-block text-decoration-none text-body-emphasis-hover text-hover-underline">coffee
                        bean</a>
                    </li>
                    <li className="me-6 mt-4">
                      <a href="#" title="healthy" className="text-reset d-block text-decoration-none text-body-emphasis-hover text-hover-underline">healthy</a>
                    </li>
                    <li className="me-6 mt-4">
                      <a href="#" title="skin care" className="text-reset d-block text-decoration-none text-body-emphasis-hover text-hover-underline">skin
                        care</a>
                    </li>
                    <li className="me-6 mt-4">
                      <a href="#" title="sale" className="text-reset d-block text-decoration-none text-body-emphasis-hover text-hover-underline">sale</a>
                    </li>
                    <li className="me-6 mt-4">
                      <a href="#" title="Cosmetics" className="text-reset d-block text-decoration-none text-body-emphasis-hover text-hover-underline">Cosmetics</a>
                    </li>
                    <li className="me-6 mt-4">
                      <a href="#" title="Natural cleansers" className="text-reset d-block text-decoration-none text-body-emphasis-hover text-hover-underline">Natural
                        cleansers</a>
                    </li>
                    <li className="me-6 mt-4">
                      <a href="#" title="Organic" className="text-reset d-block text-decoration-none text-body-emphasis-hover text-hover-underline">Organic</a>
                    </li>
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </>

  )
}

export default AllProduct
