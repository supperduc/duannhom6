import { setCart } from '@/js/redux/cart'
import { ConfigProvider, Form, InputNumber, notification } from 'antd'
import axios from 'axios'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import Slider from 'react-slick'
const { VITE_BASE_URL } = import.meta.env

function ProductDetail() {
  const { id } = useParams()
  const nav = useNavigate()
  const dispatch = useDispatch()
  const themeMode = useSelector(state => state.toggleMode.theme)
  const [product, setProduct] = useState([])
  const [api, contextHolder] = notification.useNotification({ maxCount: 1 })

  const sameSlideSetting = {
    arrows: true,
    centerMode: true,
    centerPadding: "calc((100% - 1440px) / 2)",
    dots: true,
    responsive: [
      {
        
      }
    ]
  }

  const fetchProduct = async (id) => {
    try {
      let { data } = await axios.get(`/api/products/details/${id}`)
      setProduct(data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    window.scrollTo(0, 0)
    fetchProduct(id)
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
      <div>
        <section className="z-index-2 position-relative pb-2 mb-12">
          <div className="bg-body-secondary mb-3">
            <div className="container">
              <nav className="py-4 lh-30px" aria-label="breadcrumb">
                <ol className="breadcrumb justify-content-center py-1 mb-0">
                  <li className="breadcrumb-item"><span title="Home" role='button' onClick={() => nav('/')}>Home</span></li>
                  <li className="breadcrumb-item"><span title="All Product" role='button' onClick={() => nav('/allproduct')}>All Product</span></li>
                  <li className="breadcrumb-item active" aria-current="page">{product?.name}</li>
                </ol>
              </nav>
            </div>
          </div>
        </section>
        <section className="container container-xxl pt-6 pb-13 pb-lg-20">
          <div className="row ">
            <div className="col-md-6 pe-lg-13">
              <div className="position-sticky top-0">
                <div className="row">
                  <div className="col-xl-2 pe-xl-0 order-1 order-xl-0 mt-5 mt-xl-0">
                  </div>
                  <div className="col-xl-10 ps-xl-8 pe-xl-0 order-0 order-xl-1">
                    <div className="position-relative">
                      <div className="position-absolute z-index-2 w-100 d-flex justify-content-end">
                        <div className="p-6">
                          <a href="#" className="d-flex align-items-center justify-content-center product-gallery-action rounded-circle" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Add to wishlist">
                            <svg className="icon fs-4">
                              <use href="#icon-star-light" />
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>
                    <div id="slide-5" className="slick-slider slick-slider-arrow-inside slick-slider-dots-inside slick-slider-dots-light g-0" data-slick-options="{&quot;arrows&quot;:false,&quot;asNavFor&quot;:&quot;#slide-thumb-5&quot;,&quot;dots&quot;:false,&quot;slidesToShow&quot;:1,&quot;vertical&quot;:true}">
                      <a href={`${VITE_BASE_URL}/../storage/${product?.image}`} data-gallery="gallery5" data-thumb-src={`${VITE_BASE_URL}/../storage/${product?.image}`}>
                        <img src={`${VITE_BASE_URL}/../storage/${product?.image}`} className="h-auto lazy-image" width={540} height={540} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-6 pt-md-0 pt-10">
              <p className="d-flex align-items-center mb-6">
                <span className="fs-18px text-body-emphasis fw-bold">{Number(product?.price).toLocaleString()} đ</span>
                {/* <span className="badge text-bg-primary fs-6 fw-semibold ms-7 px-6 py-3">20%</span> */}
              </p>
              <h1 className="mb-4 pb-2 fs-4">{product?.name}</h1>
              <div className="d-flex align-items-center fs-15px mb-6">
                <p className="mb-0 fw-semibold text-body-emphasis">4.86</p>
                <div className="d-flex align-items-center fs-12px justify-content-center mb-0 px-6 rating-result">
                  <div className="rating">
                    <div className="empty-stars">
                      <span className="star">
                        <svg className="icon star-o">
                          <use href="#star-o" />
                        </svg>
                      </span>
                      <span className="star">
                        <svg className="icon star-o">
                          <use href="#star-o" />
                        </svg>
                      </span>
                      <span className="star">
                        <svg className="icon star-o">
                          <use href="#star-o" />
                        </svg>
                      </span>
                      <span className="star">
                        <svg className="icon star-o">
                          <use href="#star-o" />
                        </svg>
                      </span>
                      <span className="star">
                        <svg className="icon star-o">
                          <use href="#star-o" />
                        </svg>
                      </span>
                    </div>
                    <div className="filled-stars" style={{ width: '100%' }}>
                      <span className="star">
                        <svg className="icon star text-primary">
                          <use href="#star" />
                        </svg>
                      </span>
                      <span className="star">
                        <svg className="icon star text-primary">
                          <use href="#star" />
                        </svg>
                      </span>
                      <span className="star">
                        <svg className="icon star text-primary">
                          <use href="#star" />
                        </svg>
                      </span>
                      <span className="star">
                        <svg className="icon star text-primary">
                          <use href="#star" />
                        </svg>
                      </span>
                      <span className="star">
                        <svg className="icon star text-primary">
                          <use href="#star" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
                <a href="#" className="border-start ps-6 text-body">Read 2947 reviews</a>
              </div>
              <p className="fs-15px">{product?.short_description}</p>
              <Form onFinish={async (value) => {
                try {
                  let { data } = await axios.post('/api/cart/add', {
                    user_id: 13,
                    product_id: product.id,
                    quantity: value.quantity,
                    price: product.price,
                    variant_id: 1
                  })
                  addToCartNotifi()
                  dispatch(setCart([...data]))
                } catch (error) {
                  console.log(error)
                }
              }}
                initialValues={{ quantity: 1 }} className="pb-8">
                {/* <div className="form-group shop-swatch mb-7 d-flex align-items-center">
                  <span className="fw-semibold text-body-emphasis me-7">Size: </span>
                  <ul className="list-inline d-flex justify-content-start mb-0">
                    <li className="list-inline-item me-4 fw-semibold">
                      <input type="radio" id="radio1" name="radio" className="product-info-size d-none" defaultChecked />
                      <label htmlFor="radio1" className="fs-14px p-4 d-block rounded text-decoration-none border" data-var="full size">Full size</label>
                    </li>
                    <li className="list-inline-item me-4 fw-semibold">
                      <input type="radio" id="radio2" name="radio" className="product-info-size d-none" />
                      <label htmlFor="radio2" className="fs-14px p-4 d-block rounded text-decoration-none border" data-var="full size">Mini size</label>
                    </li>
                  </ul>
                </div> */}
                {/* <div className="form-group product-color mb-7 mt-3">
                  <label className="mb-2 pb-4"><span className="fw-semibold text-body-emphasis me-2 pe-4">Color:</span> <span>Green
                    - Revitalizing</span></label>
                  <ul className="list-inline d-flex justify-content-start mb-0">
                    <li className="list-inline-item list-color-product selected p-3">
                      <a href="#" className="d-block color-item green-revitalizing" />
                    </li>
                    <li className="list-inline-item list-color-product p-3">
                      <a href="#" className="d-block color-item pink" />
                    </li>
                    <li className="list-inline-item list-color-product p-3">
                      <a href="#" className="d-block color-item green" />
                    </li>
                    <li className="list-inline-item list-color-product p-3">
                      <a href="#" className="d-block color-item purple" />
                    </li>
                  </ul>
                  <select name="swatches" className="form-select d-none">
                    <option selected value="Green - Revitalizing">Green - Revitalizing</option>
                    <option value="Pink">Pink</option>
                    <option value="Green">Green</option>
                    <option value="Purple">Purple</option>
                  </select>
                </div> */}
                <div className="row align-items-end">
                  <div className="form-group col-sm-4">
                    <label className=" text-body-emphasis fw-semibold fs-15px pb-6" htmlFor="number">Quantity: </label>
                    <div className="input-group position-relative w-100 input-group-lg">
                      <ConfigProvider
                        theme={{
                          components: {
                            InputNumber: {
                              activeBg: themeMode === 'dark' ? '#343a40' : '#f5f5f5',
                              colorBgContainer: themeMode === 'dark' ? '#343a40' : '#f5f5f5',
                              colorText: themeMode === 'dark' ? "white" : 'black',
                              handleBg: themeMode === 'dark' ? '#343a40' : '#f5f5f5',
                              inputFontSize: 17
                            },
                          },
                        }}
                      >
                        <Form.Item name="quantity" style={{ margin: 0 }}>
                          <InputNumber className='w-100 border-0 px-6 py-4' min={1} max={50} />
                        </Form.Item>
                      </ConfigProvider>
                    </div>
                  </div>
                  <div className="col-sm-8 pt-9 mt-2 mt-sm-0 pt-sm-0">
                    <button type="submit" className="btn-hover-bg-primary btn-hover-border-primary btn btn-lg btn-dark w-100">Add To Cart
                    </button>
                  </div>
                </div>
              </Form>
              <div className="d-flex align-items-center flex-wrap">
                <a href="compare.html" className="text-decoration-none fw-semibold fs-6 me-9 pe-2 d-flex align-items-center">
                  <svg className="icon fs-5">
                    <use href="#icon-arrows-left-right-light" />
                  </svg>
                  <span className="ms-4 ps-2">Compare</span>
                </a>
                <a href="#" className="text-decoration-none fw-semibold fs-6 me-9 pe-2 d-flex align-items-center">
                  <svg className="icon fs-5">
                    <use href="#icon-star-light" />
                  </svg>
                  <span className="ms-4 ps-2">Add to wishlist</span>
                </a>
                <a href="#" className="text-decoration-none fw-semibold fs-6 me-9 pe-2 d-flex align-items-center">
                  <svg className="icon fs-5">
                    <use href="#icon-ShareNetwork" />
                  </svg>
                  <span className="ms-4 ps-2">Share</span>
                </a>
              </div>
              <ul className="single-product-meta list-unstyled border-top pt-7 mt-7">
                <li className="d-flex mb-4 pb-2 align-items-center">
                  <span className="text-body-emphasis fw-semibold fs-14px">SKU:</span>
                  <span className="ps-4">{product?.product_code}</span>
                </li>
                <li className="d-flex mb-4 pb-2 align-items-center">
                  <span className="text-body-emphasis fw-semibold fs-14px">Categories:</span>
                  <span className="ps-4"></span>
                </li>
              </ul>
              <div className="mt-13">
                <div className="accordion accordion-flush" id="accordionFlushExample">
                  <div className="accordion-item pb-4">
                    <h2 className="accordion-header" id="flush-headingOne">
                      <a className="product-info-accordion text-decoration-none" href="#" data-bs-toggle="collapse" data-bs-target="#flush-collapseOne" aria-expanded="false" aria-controls="flush-collapseOne">
                        <span className="fs-4">Product Detail</span>
                      </a>
                    </h2>
                  </div>
                  <div id="flush-collapseOne" className="accordion-collapse collapse show" aria-labelledby="flush-headingOne" data-bs-parent="#accordionFlushExample">
                    <div className="pt-8 pb-3">
                      <p className="mb-2 pb-4">{product?.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="border-top w-100 h-1px" />
        <section className="container container-xxl pt-15 pb-15 pt-lg-17 pb-lg-20">
          <div className="text-center">
            <h2 className="mb-12">You may also like</h2>
          </div>
          <Slider data-slick-options="{&quot;arrows&quot;:true,&quot;centerMode&quot;:true,&quot;centerPadding&quot;:&quot;calc((100% - 1440px) / 2)&quot;,&quot;dots&quot;:true,&quot;infinite&quot;:true,&quot;responsive&quot;:[{&quot;breakpoint&quot;:1200,&quot;settings&quot;:{&quot;arrows&quot;:false,&quot;dots&quot;:false,&quot;slidesToShow&quot;:3}},{&quot;breakpoint&quot;:992,&quot;settings&quot;:{&quot;arrows&quot;:false,&quot;dots&quot;:false,&quot;slidesToShow&quot;:2}},{&quot;breakpoint&quot;:576,&quot;settings&quot;:{&quot;arrows&quot;:false,&quot;dots&quot;:false,&quot;slidesToShow&quot;:1}}],&quot;slidesToShow&quot;:4}">
            <div className="mb-6">
              <div className="card card-product grid-2 bg-transparent border-0">
                <figure className="card-img-top position-relative mb-7 overflow-hidden">
                  <a href="product-details-v1.html" className="hover-zoom-in d-block" title="Shield Conditioner">
                    <img src="#" data-src="../assets/images/products/product-01-330x440.jpg" className="img-fluid lazy-image w-100" alt="Shield Conditioner" width={330} height={440} />
                  </a>
                  <div className="position-absolute product-flash z-index-2 "><span className="badge badge-product-flash on-sale bg-primary">-25%</span></div>
                  <div className="position-absolute d-flex z-index-2 product-actions  vertical"><a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm quick-view" href="#" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Quick View">
                    <span data-bs-toggle="modal" data-bs-target="#quickViewModal" className="d-flex align-items-center justify-content-center">
                      <svg className="icon icon-eye-light">
                        <use href="#icon-eye-light" />
                      </svg>
                    </span>
                  </a>
                    <a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm wishlist" href="#" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Add To Wishlist">
                      <svg className="icon icon-star-light">
                        <use href="#icon-star-light" />
                      </svg>
                    </a>
                    <a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm compare" href="compare.html" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Compare">
                      <svg className="icon icon-arrows-left-right-light">
                        <use href="#icon-arrows-left-right-light" />
                      </svg>
                    </a>
                  </div><a href="#" className="btn btn-add-to-cart btn-dark btn-hover-bg-primary btn-hover-border-primary position-absolute z-index-2 text-nowrap">Add
                    To Cart</a>
                </figure>
                <div className="card-body text-center p-0">
                  <span className="d-flex align-items-center price text-body-emphasis fw-bold justify-content-center mb-3 fs-6">
                    <del className=" text-body fw-500 me-4 fs-13px">$40.00</del>
                    <ins className="text-decoration-none">$30.00</ins></span>
                  <h4 className="product-title card-title text-primary-hover text-body-emphasis fs-15px fw-500 mb-3"><a className="text-decoration-none text-reset" href="product-details-v1.html">Shield Conditioner</a></h4>
                  <div className="d-flex align-items-center fs-12px justify-content-center">
                    <div className="rating">
                      <div className="empty-stars">
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                      </div>
                      <div className="filled-stars" style={{ width: '80%' }}>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                      </div>
                    </div><span className="reviews ms-4 pt-3 fs-14px">2947 reviews</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mb-6">
              <div className="card card-product grid-2 bg-transparent border-0">
                <figure className="card-img-top position-relative mb-7 overflow-hidden">
                  <a href="product-details-v1.html" className="hover-zoom-in d-block" title="Perfecting Facial Oil">
                    <img src="#" data-src="../assets/images/products/product-02-330x440.jpg" className="img-fluid lazy-image w-100" alt="Perfecting Facial Oil" width={330} height={440} />
                  </a>
                  <div className="position-absolute d-flex z-index-2 product-actions  vertical"><a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm quick-view" href="#" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Quick View">
                    <span data-bs-toggle="modal" data-bs-target="#quickViewModal" className="d-flex align-items-center justify-content-center">
                      <svg className="icon icon-eye-light">
                        <use href="#icon-eye-light" />
                      </svg>
                    </span>
                  </a>
                    <a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm wishlist" href="#" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Add To Wishlist">
                      <svg className="icon icon-star-light">
                        <use href="#icon-star-light" />
                      </svg>
                    </a>
                    <a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm compare" href="compare.html" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Compare">
                      <svg className="icon icon-arrows-left-right-light">
                        <use href="#icon-arrows-left-right-light" />
                      </svg>
                    </a>
                  </div><a href="#" className="btn btn-add-to-cart btn-dark btn-hover-bg-primary btn-hover-border-primary position-absolute z-index-2 text-nowrap">Add
                    To Cart</a>
                </figure>
                <div className="card-body text-center p-0">
                  <span className="d-flex align-items-center price text-body-emphasis fw-bold justify-content-center mb-3 fs-6">$20.00</span>
                  <h4 className="product-title card-title text-primary-hover text-body-emphasis fs-15px fw-500 mb-3"><a className="text-decoration-none text-reset" href="product-details-v1.html">Perfecting Facial Oil</a></h4>
                  <div className="d-flex align-items-center fs-12px justify-content-center">
                    <div className="rating">
                      <div className="empty-stars">
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                      </div>
                      <div className="filled-stars" style={{ width: '100%' }}>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                      </div>
                    </div><span className="reviews ms-4 pt-3 fs-14px">2947 reviews</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mb-6">
              <div className="card card-product grid-2 bg-transparent border-0">
                <figure className="card-img-top position-relative mb-7 overflow-hidden">
                  <a href="product-details-v1.html" className="hover-zoom-in d-block" title="Enriched Hand & Body Wash">
                    <img src="#" data-src="../assets/images/products/product-03-330x440.jpg" className="img-fluid lazy-image w-100" alt="Enriched Hand & Body Wash" width={330} height={440} />
                  </a>
                  <div className="position-absolute product-flash z-index-2 "><span className="badge badge-product-flash on-new">New</span></div>
                  <div className="position-absolute d-flex z-index-2 product-actions  vertical"><a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm quick-view" href="#" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Quick View">
                    <span data-bs-toggle="modal" data-bs-target="#quickViewModal" className="d-flex align-items-center justify-content-center">
                      <svg className="icon icon-eye-light">
                        <use href="#icon-eye-light" />
                      </svg>
                    </span>
                  </a>
                    <a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm wishlist" href="#" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Add To Wishlist">
                      <svg className="icon icon-star-light">
                        <use href="#icon-star-light" />
                      </svg>
                    </a>
                    <a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm compare" href="compare.html" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Compare">
                      <svg className="icon icon-arrows-left-right-light">
                        <use href="#icon-arrows-left-right-light" />
                      </svg>
                    </a>
                  </div><a href="#" className="btn btn-add-to-cart btn-dark btn-hover-bg-primary btn-hover-border-primary position-absolute z-index-2 text-nowrap">Add
                    To Cart</a>
                </figure>
                <div className="card-body text-center p-0">
                  <span className="d-flex align-items-center price text-body-emphasis fw-bold justify-content-center mb-3 fs-6">$29.00</span>
                  <h4 className="product-title card-title text-primary-hover text-body-emphasis fs-15px fw-500 mb-3"><a className="text-decoration-none text-reset" href="product-details-v1.html">Enriched Hand &amp; Body
                    Wash</a></h4>
                  <div className="d-flex align-items-center fs-12px justify-content-center">
                    <div className="rating">
                      <div className="empty-stars">
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                      </div>
                      <div className="filled-stars" style={{ width: '100%' }}>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                      </div>
                    </div><span className="reviews ms-4 pt-3 fs-14px">2947 reviews</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mb-6">
              <div className="card card-product grid-2 bg-transparent border-0">
                <figure className="card-img-top position-relative mb-7 overflow-hidden">
                  <a href="product-details-v1.html" className="hover-zoom-in d-block" title="Shield Shampoo">
                    <img src="#" data-src="../assets/images/products/product-04-330x440.jpg" className="img-fluid lazy-image w-100" alt="Shield Shampoo" width={330} height={440} />
                  </a>
                  <div className="position-absolute product-flash z-index-2 "><span className="badge badge-product-flash on-sale bg-primary">-24%</span></div>
                  <div className="position-absolute d-flex z-index-2 product-actions  vertical"><a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm quick-view" href="#" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Quick View">
                    <span data-bs-toggle="modal" data-bs-target="#quickViewModal" className="d-flex align-items-center justify-content-center">
                      <svg className="icon icon-eye-light">
                        <use href="#icon-eye-light" />
                      </svg>
                    </span>
                  </a>
                    <a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm wishlist" href="#" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Add To Wishlist">
                      <svg className="icon icon-star-light">
                        <use href="#icon-star-light" />
                      </svg>
                    </a>
                    <a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm compare" href="compare.html" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Compare">
                      <svg className="icon icon-arrows-left-right-light">
                        <use href="#icon-arrows-left-right-light" />
                      </svg>
                    </a>
                  </div><a href="#" className="btn btn-add-to-cart btn-dark btn-hover-bg-primary btn-hover-border-primary position-absolute z-index-2 text-nowrap">Add
                    To Cart</a>
                </figure>
                <div className="card-body text-center p-0">
                  <span className="d-flex align-items-center price text-body-emphasis fw-bold justify-content-center mb-3 fs-6">
                    <del className=" text-body fw-500 me-4 fs-13px">$25.00</del>
                    <ins className="text-decoration-none">$19.00</ins></span>
                  <h4 className="product-title card-title text-primary-hover text-body-emphasis fs-15px fw-500 mb-3"><a className="text-decoration-none text-reset" href="product-details-v1.html">Shield Shampoo</a></h4>
                  <div className="d-flex align-items-center fs-12px justify-content-center">
                    <div className="rating">
                      <div className="empty-stars">
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                      </div>
                      <div className="filled-stars" style={{ width: '80%' }}>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                      </div>
                    </div><span className="reviews ms-4 pt-3 fs-14px">2947 reviews</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mb-6">
              <div className="card card-product grid-2 bg-transparent border-0">
                <figure className="card-img-top position-relative mb-7 overflow-hidden">
                  <a href="product-details-v1.html" className="hover-zoom-in d-block" title="Enriched Hand Wash">
                    <img src="#" data-src="../assets/images/products/product-05-330x440.jpg" className="img-fluid lazy-image w-100" alt="Enriched Hand Wash" width={330} height={440} />
                  </a>
                  <div className="position-absolute product-flash z-index-2 "><span className="badge badge-product-flash on-sale bg-primary">-26%</span></div>
                  <div className="position-absolute d-flex z-index-2 product-actions  vertical"><a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm quick-view" href="#" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Quick View">
                    <span data-bs-toggle="modal" data-bs-target="#quickViewModal" className="d-flex align-items-center justify-content-center">
                      <svg className="icon icon-eye-light">
                        <use href="#icon-eye-light" />
                      </svg>
                    </span>
                  </a>
                    <a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm wishlist" href="#" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Add To Wishlist">
                      <svg className="icon icon-star-light">
                        <use href="#icon-star-light" />
                      </svg>
                    </a>
                    <a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm compare" href="compare.html" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Compare">
                      <svg className="icon icon-arrows-left-right-light">
                        <use href="#icon-arrows-left-right-light" />
                      </svg>
                    </a>
                  </div><a href="#" className="btn btn-add-to-cart btn-dark btn-hover-bg-primary btn-hover-border-primary position-absolute z-index-2 text-nowrap">Add
                    To Cart</a>
                </figure>
                <div className="card-body text-center p-0">
                  <span className="d-flex align-items-center price text-body-emphasis fw-bold justify-content-center mb-3 fs-6">
                    <del className=" text-body fw-500 me-4 fs-13px">$39.00</del>
                    <ins className="text-decoration-none">$29.00</ins></span>
                  <h4 className="product-title card-title text-primary-hover text-body-emphasis fs-15px fw-500 mb-3"><a className="text-decoration-none text-reset" href="product-details-v1.html">Enriched Hand Wash</a></h4>
                  <div className="d-flex align-items-center fs-12px justify-content-center">
                    <div className="rating">
                      <div className="empty-stars">
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                      </div>
                      <div className="filled-stars" style={{ width: '80%' }}>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                      </div>
                    </div><span className="reviews ms-4 pt-3 fs-14px">2947 reviews</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mb-6">
              <div className="card card-product grid-2 bg-transparent border-0">
                <figure className="card-img-top position-relative mb-7 overflow-hidden">
                  <a href="product-details-v1.html" className="hover-zoom-in d-block" title="Enriched Duo">
                    <img src="#" data-src="../assets/images/products/product-06-330x440.jpg" className="img-fluid lazy-image w-100" alt="Enriched Duo" width={330} height={440} />
                  </a>
                  <div className="position-absolute d-flex z-index-2 product-actions  vertical"><a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm quick-view" href="#" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Quick View">
                    <span data-bs-toggle="modal" data-bs-target="#quickViewModal" className="d-flex align-items-center justify-content-center">
                      <svg className="icon icon-eye-light">
                        <use href="#icon-eye-light" />
                      </svg>
                    </span>
                  </a>
                    <a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm wishlist" href="#" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Add To Wishlist">
                      <svg className="icon icon-star-light">
                        <use href="#icon-star-light" />
                      </svg>
                    </a>
                    <a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm compare" href="compare.html" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Compare">
                      <svg className="icon icon-arrows-left-right-light">
                        <use href="#icon-arrows-left-right-light" />
                      </svg>
                    </a>
                  </div><a href="#" className="btn btn-add-to-cart btn-dark btn-hover-bg-primary btn-hover-border-primary position-absolute z-index-2 text-nowrap">Add
                    To Cart</a>
                </figure>
                <div className="card-body text-center p-0">
                  <span className="d-flex align-items-center price text-body-emphasis fw-bold justify-content-center mb-3 fs-6">$29.00</span>
                  <h4 className="product-title card-title text-primary-hover text-body-emphasis fs-15px fw-500 mb-3"><a className="text-decoration-none text-reset" href="product-details-v1.html">Enriched Duo</a></h4>
                  <div className="d-flex align-items-center fs-12px justify-content-center">
                    <div className="rating">
                      <div className="empty-stars">
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                      </div>
                      <div className="filled-stars" style={{ width: '100%' }}>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                      </div>
                    </div><span className="reviews ms-4 pt-3 fs-14px">2947 reviews</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mb-6">
              <div className="card card-product grid-2 bg-transparent border-0">
                <figure className="card-img-top position-relative mb-7 overflow-hidden">
                  <a href="product-details-v1.html" className="hover-zoom-in d-block" title="Shield Spray">
                    <img src="#" data-src="../assets/images/products/product-07-330x440.jpg" className="img-fluid lazy-image w-100" alt="Shield Spray" width={330} height={440} />
                  </a>
                  <div className="position-absolute d-flex z-index-2 product-actions  vertical"><a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm quick-view" href="#" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Quick View">
                    <span data-bs-toggle="modal" data-bs-target="#quickViewModal" className="d-flex align-items-center justify-content-center">
                      <svg className="icon icon-eye-light">
                        <use href="#icon-eye-light" />
                      </svg>
                    </span>
                  </a>
                    <a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm wishlist" href="#" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Add To Wishlist">
                      <svg className="icon icon-star-light">
                        <use href="#icon-star-light" />
                      </svg>
                    </a>
                    <a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm compare" href="compare.html" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Compare">
                      <svg className="icon icon-arrows-left-right-light">
                        <use href="#icon-arrows-left-right-light" />
                      </svg>
                    </a>
                  </div><a href="#" className="btn btn-add-to-cart btn-dark btn-hover-bg-primary btn-hover-border-primary position-absolute z-index-2 text-nowrap">Add
                    To Cart</a>
                </figure>
                <div className="card-body text-center p-0">
                  <span className="d-flex align-items-center price text-body-emphasis fw-bold justify-content-center mb-3 fs-6">$29.00</span>
                  <h4 className="product-title card-title text-primary-hover text-body-emphasis fs-15px fw-500 mb-3"><a className="text-decoration-none text-reset" href="product-details-v1.html">Shield Spray</a></h4>
                  <div className="d-flex align-items-center fs-12px justify-content-center">
                    <div className="rating">
                      <div className="empty-stars">
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                      </div>
                      <div className="filled-stars" style={{ width: '100%' }}>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                      </div>
                    </div><span className="reviews ms-4 pt-3 fs-14px">2947 reviews</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mb-6">
              <div className="card card-product grid-2 bg-transparent border-0">
                <figure className="card-img-top position-relative mb-7 overflow-hidden">
                  <a href="product-details-v1.html" className="hover-zoom-in d-block" title="Shield Spray">
                    <img src="#" data-src="../assets/images/products/product-08-330x440.jpg" className="img-fluid lazy-image w-100" alt="Shield Spray" width={330} height={440} />
                  </a>
                  <div className="position-absolute product-flash z-index-2 "><span className="badge badge-product-flash on-sale bg-primary">-36%</span></div>
                  <div className="position-absolute d-flex z-index-2 product-actions  vertical"><a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm quick-view" href="#" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Quick View">
                    <span data-bs-toggle="modal" data-bs-target="#quickViewModal" className="d-flex align-items-center justify-content-center">
                      <svg className="icon icon-eye-light">
                        <use href="#icon-eye-light" />
                      </svg>
                    </span>
                  </a>
                    <a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm wishlist" href="#" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Add To Wishlist">
                      <svg className="icon icon-star-light">
                        <use href="#icon-star-light" />
                      </svg>
                    </a>
                    <a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm compare" href="compare.html" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Compare">
                      <svg className="icon icon-arrows-left-right-light">
                        <use href="#icon-arrows-left-right-light" />
                      </svg>
                    </a>
                  </div><a href="#" className="btn btn-add-to-cart btn-dark btn-hover-bg-primary btn-hover-border-primary position-absolute z-index-2 text-nowrap">Add
                    To Cart</a>
                </figure>
                <div className="card-body text-center p-0">
                  <span className="d-flex align-items-center price text-body-emphasis fw-bold justify-content-center mb-3 fs-6">
                    <del className=" text-body fw-500 me-4 fs-13px">$39.00</del>
                    <ins className="text-decoration-none">$25.00</ins></span>
                  <h4 className="product-title card-title text-primary-hover text-body-emphasis fs-15px fw-500 mb-3"><a className="text-decoration-none text-reset" href="product-details-v1.html">Shield Spray</a></h4>
                  <div className="d-flex align-items-center fs-12px justify-content-center">
                    <div className="rating">
                      <div className="empty-stars">
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star-o">
                            <use href="#star-o" />
                          </svg>
                        </span>
                      </div>
                      <div className="filled-stars" style={{ width: '90%' }}>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                        <span className="star">
                          <svg className="icon star text-primary">
                            <use href="#star" />
                          </svg>
                        </span>
                      </div>
                    </div><span className="reviews ms-4 pt-3 fs-14px">2947 reviews</span>
                  </div>
                </div>
              </div>
            </div>
          </Slider>
        </section>
        <div className="border-top w-100 h-1px" />
        <section className="container container-xxl pt-15 pb-15 pt-lg-17 pb-lg-20">
          <div className="text-center">
            <h2 className="mb-16 fs-3">Customer Reviews</h2>
          </div>
          <div className="row">
            <div className=" col-xl-3 col-md-5">
              <div className="position-sticky top-0 mb-md-0 mb-12">
                <div className="card text-center border border-2 rounded product-review-info">
                  <div className="card-body px-4 py-10">
                    <h5 className="card-title fs-1 mb-6">4.86</h5>
                    <div className="d-flex align-items-center fs-15px ls-0 justify-content-center mb-4">
                      <div className="rating">
                        <div className="empty-stars">
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                        </div>
                        <div className="filled-stars" style={{ width: '90%' }}>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="card-text mb-5 mt-4">2947 Reviews, 18 Q&amp;As</p>
                    <div className="mb-8">
                      <div className="d-flex align-items-center justify-content-center mb-5">
                        <p className="text-start m-0 review-star">5 stars</p>
                        <div className="mx-5 d-block mw-160px mw-lg-120px mw-sm-60 w-100">
                          <div className="progress" style={{ height: 6 }}>
                            <div className="progress-bar" role="progressbar" aria-label="Example 1px high" style={{ width: '78%' }} aria-valuenow={25} aria-valuemin={0} aria-valuemax={100} />
                          </div>
                        </div>
                        <p className="text-end m-0 review-percent">78%</p>
                      </div>
                      <div className="d-flex align-items-center justify-content-center mb-5">
                        <p className="text-start m-0 review-star">4 stars</p>
                        <div className="mx-5 d-block mw-160px mw-lg-120px mw-sm-60 w-100">
                          <div className="progress" style={{ height: 6 }}>
                            <div className="progress-bar" role="progressbar" aria-label="Example 1px high" style={{ width: '17%' }} aria-valuenow={25} aria-valuemin={0} aria-valuemax={100} />
                          </div>
                        </div>
                        <p className="text-end m-0 review-percent">17%</p>
                      </div>
                      <div className="d-flex align-items-center justify-content-center mb-5">
                        <p className="text-start m-0 review-star">3 stars</p>
                        <div className="mx-5 d-block mw-160px mw-lg-120px mw-sm-60 w-100">
                          <div className="progress" style={{ height: 6 }}>
                            <div className="progress-bar" role="progressbar" aria-label="Example 1px high" style={{ width: '3%' }} aria-valuenow={25} aria-valuemin={0} aria-valuemax={100} />
                          </div>
                        </div>
                        <p className="text-end m-0 review-percent">3%</p>
                      </div>
                      <div className="d-flex align-items-center justify-content-center mb-5">
                        <p className="text-start m-0 review-star">2 stars</p>
                        <div className="mx-5 d-block mw-160px mw-lg-120px mw-sm-60 w-100">
                          <div className="progress" style={{ height: 6 }}>
                            <div className="progress-bar" role="progressbar" aria-label="Example 1px high" style={{ width: '2%' }} aria-valuenow={25} aria-valuemin={0} aria-valuemax={100} />
                          </div>
                        </div>
                        <p className="text-end m-0 review-percent">2%</p>
                      </div>
                      <div className="d-flex align-items-center justify-content-center mb-5">
                        <p className="text-start m-0 review-star">1 stars</p>
                        <div className="mx-5 d-block mw-160px mw-lg-120px mw-sm-60 w-100">
                          <div className="progress" style={{ height: 6 }}>
                            <div className="progress-bar" role="progressbar" aria-label="Example 1px high" style={{ width: '0%' }} aria-valuenow={25} aria-valuemin={0} aria-valuemax={100} />
                          </div>
                        </div>
                        <p className="text-end m-0 review-percent">0%</p>
                      </div>
                    </div>
                    <a href="#customer-review" className="btn btn-outline-dark" data-bs-toggle="collapse" role="button" aria-expanded="false" aria-controls="customer-review"><svg className="icon">
                      <use href="#icon-Pencil" />
                    </svg>
                      Wire A Review</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="ps-lg-12 ps-auto col-xl-9 col-md-7">
              <div className="collapse mb-14" id="customer-review">
                <form className="product-review-form">
                  <div className="row">
                    <div className="col-sm-4">
                      <div className="form-group mb-7">
                        <label className="mb-4 fs-6 fw-semibold text-body-emphasis" htmlFor="reviewName">Name</label>
                        <input id="reviewName" className="form-control" type="text" name="name" />
                      </div>
                    </div>
                    <div className="col-sm-4">
                      <div className="form-group mb-4">
                        <label className="mb-4 fs-6 fw-semibold text-body-emphasis" htmlFor="reviewEmail">Email</label>
                        <input id="reviewEmail" type="email" name="email" className="form-control" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="mt-4 mb-5 fs-6 fw-semibold text-body-emphasis">Your Rating*</p>
                    <div className="form-group mb-6 d-flex justify-content-start">
                      <div className="rate-input">
                        <input type="radio" id="star5" name="rate" defaultValue={5} style={{}} />
                        <label htmlFor="star5" title="text" className="mb-0 mr-1 lh-1">
                          <i className="far fa-star" />
                        </label>
                        <input type="radio" id="star4" name="rate" defaultValue={5} style={{}} />
                        <label htmlFor="star4" title="text" className="mb-0 mr-1 lh-1">
                          <i className="far fa-star" />
                        </label>
                        <input type="radio" id="star3" name="rate" defaultValue={5} style={{}} />
                        <label htmlFor="star3" title="text" className="mb-0 mr-1 lh-1">
                          <i className="far fa-star" />
                        </label>
                        <input type="radio" id="star2" name="rate" defaultValue={5} style={{}} />
                        <label htmlFor="star2" title="text" className="mb-0 mr-1 lh-1">
                          <i className="far fa-star" />
                        </label>
                        <input type="radio" id="star1" name="rate" defaultValue={5} style={{}} />
                        <label htmlFor="star1" title="text" className="mb-0 mr-1 lh-1">
                          <i className="far fa-star" />
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="form-group mb-7">
                    <label className="mb-4 fs-6 fw-semibold text-body-emphasis" htmlFor="reviewTitle">Title of Review:</label>
                    <input id="reviewTitle" type="text" name="title" className="form-control" />
                  </div>
                  <div className="form-group mb-10">
                    <label className="mb-4 fs-6 fw-semibold text-body-emphasis" htmlFor="reviewMessage">How was your overall
                      experience?</label>
                    <textarea id="reviewMessage" className="form-control" name="message" rows={5} defaultValue={""} />
                  </div>
                  <div className="d-flex">
                    <div className="me-4">
                      <div className="input-group align-items-center">
                        <input type="file" name="img" className="form-control border" id="reviewrAddPhoto" />
                      </div>
                    </div>
                  </div>
                </form>
              </div>
              <div className="product-filter-review">
                <h3 className="fs-5">Filter Review</h3>
                <ul className="list-inline mb-8 mx-n3 filter-review">
                  <li className="list-inline-item spacing">
                    <a href="#" className="btn btn-outline btn-hove-border-body-emphasis-color btn-border-1 py-4 px-6 fw-500">
                      Foundation
                    </a>
                  </li>
                  <li className="list-inline-item spacing">
                    <a href="#" className="btn btn-outline btn-hove-border-body-emphasis-color btn-border-1 py-4 px-6 fw-500">
                      Coverage
                    </a>
                  </li>
                  <li className="list-inline-item spacing">
                    <a href="#" className="btn btn-outline btn-hove-border-body-emphasis-color btn-border-1 py-4 px-6 fw-500">
                      Skin
                    </a>
                  </li>
                  <li className="list-inline-item spacing">
                    <a href="#" className="btn btn-outline btn-hove-border-body-emphasis-color btn-border-1 py-4 px-6 fw-500">
                      Color
                    </a>
                  </li>
                  <li className="list-inline-item spacing">
                    <a href="#" className="btn btn-outline btn-hove-border-body-emphasis-color btn-border-1 py-4 px-6 fw-500">
                      Shade
                    </a>
                  </li>
                  <li className="list-inline-item spacing">
                    <a href="#" className="btn btn-outline btn-hove-border-body-emphasis-color btn-border-1 py-4 px-6 fw-500">
                      Make up
                    </a>
                  </li>
                  <li className="list-inline-item spacing">
                    <a href="#" className="btn btn-outline btn-hove-border-body-emphasis-color btn-border-1 py-4 px-6 fw-500">
                      Face
                    </a>
                  </li>
                  <li className="list-inline-item spacing">
                    <a href="#" className="btn btn-outline btn-hove-border-body-emphasis-color btn-border-1 py-4 px-6 fw-500">
                      Ingredients
                    </a>
                  </li>
                  <li className="list-inline-item spacing">
                    <a href="#" className="btn btn-outline btn-hove-border-body-emphasis-color btn-border-1 py-4 px-6 fw-500">
                      Moisturizer
                    </a>
                  </li>
                  <li className="list-inline-item spacing">
                    <a href="#" className="btn btn-outline btn-hove-border-body-emphasis-color btn-border-1 py-4 px-6 fw-500">
                      Pure
                    </a>
                  </li>
                  <li className="list-inline-item spacing">
                    <a href="#" className="btn btn-outline btn-hove-border-body-emphasis-color btn-border-1 py-4 px-6 fw-500">
                      Nature
                    </a>
                  </li>
                  <li className="list-inline-item">
                    <a className="btn btn-outline btn-hove-border-body-emphasis-color btn-border-1 py-4 px-6 fw-500" data-bs-toggle="collapse" href="#collapseExample" role="button" aria-expanded="false" aria-controls="collapseExample">
                      ...
                    </a>
                  </li>
                  <li className="collapse m-3 list-inline-item collapse" id="collapseExample">
                    <ul className="list-inline list-inline-item">
                      <li className="list-inline-item">
                        <a href="#" className="btn btn-outline btn-hove-border-body-emphasis-color btn-border-1 py-4 px-6 fw-500">
                          Good Value
                        </a>
                      </li>
                    </ul>
                    <ul className="list-inline list-inline-item">
                      <li className="list-inline-item">
                        <a href="#" className="btn btn-outline btn-hove-border-body-emphasis-color btn-border-1 py-4 px-6 fw-500">
                          Lightweight
                        </a>
                      </li>
                    </ul>
                    <ul className="list-inline list-inline-item">
                      <li className="list-inline-item">
                        <a href="#" className="btn btn-outline btn-hove-border-body-emphasis-color btn-border-1 py-4 px-6 fw-500">
                          Smells Great
                        </a>
                      </li>
                    </ul>
                    <ul className="list-inline list-inline-item">
                      <li className="list-inline-item">
                        <a href="#" className="btn btn-outline btn-hove-border-body-emphasis-color btn-border-1 py-4 px-6 fw-500">
                          Easy To Use
                        </a>
                      </li>
                    </ul>
                  </li>
                </ul>
                <div className="row gy-15px align-items-center spacing-02">
                  <div className="col-auto search-review w-100 px-4">
                    <div className="form-group product-review-form">
                      <div className="input-group-prepend position-absolute z-index-10">
                        <button className="btn btn-link text-secondary fs-15px px-7" type="submit"><i className="far fa-search" />
                        </button>
                      </div>
                      <input type="text" id="search_reviews" name="search_reviews" className="form-control fs-15px pe-7 ps-13  rounded" placeholder="Search reviews" />
                      <label htmlFor="search_reviews" className="visually-hidden">Search reviews</label>
                    </div>
                  </div>
                  <div className="col-auto dropdown skin-goal px-4">
                    <label htmlFor="skin_goal" className="visually-hidden">Skin goal</label>
                    <select name="skin_goal" id="skin_goal" className="form-select">
                      <option>Skin goal</option>
                      <option>Looking Pores</option>
                      <option>Clear Skin</option>
                      <option>Chicagon</option>
                      <option>Dewy-Looking Skin</option>
                      <option>Radiant</option>
                    </select>
                  </div>
                  <div className="col-auto dropdown skin-goal px-4">
                    <label htmlFor="image_video" className="visually-hidden">Image &amp; Video</label>
                    <select name="image_video" id="image_video" className="form-select">
                      <option>Image &amp; Video</option>
                      <option>Newest</option>
                      <option>Oldest</option>
                    </select>
                  </div>
                  <div className="col-auto dropdown skin-goal px-4">
                    <label htmlFor="sort_by" className="visually-hidden">Sort by</label>
                    <select name="sort_by" id="sort_by" className="form-select">
                      <option>Sort by</option>
                      <option>Newest</option>
                      <option>Oldest</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className=" mt-12">
                <h3 className="fs-5">2947 Reviews</h3>
                <div className="border-bottom pb-7 pt-10">
                  <div className="d-flex align-items-center mb-6">
                    <div className="d-flex align-items-center fs-15px ls-0">
                      <div className="rating">
                        <div className="empty-stars">
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                        </div>
                        <div className="filled-stars" style={{ width: '100%' }}>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                        </div>
                      </div>
                    </div>
                    <span className="fs-3px mx-5"><i className="fas fa-circle" /></span>
                    <span className="fs-14">5 day ago</span>
                  </div>
                  <div className="d-flex justify-content-start align-items-center mb-5">
                    <img src="#" data-src="../assets/images/others/single-product-01.png" className="me-6 lazy-image rounded-circle" width={60} height={60} alt="Avatar" />
                    <div >
                      <h5 className="mt-0 mb-4 fs-14px text-uppercase ls-1">JENNIFER C.</h5>
                      <p className="mb-0">/ Orlando, FL</p>
                    </div>
                  </div>
                  <p className="fw-semibold fs-6 text-body-emphasis mb-5">Favorite Foundation</p>
                  <p className="mb-10 fs-6">I order the samples so as not to make mistakes when choosing my color Is a good
                    product as a light shade but the sample doesn't contain enough product to cover the skin and decide
                    clearly, around my eyes I used the “peach bisque”. I used with primer all mu face and finished texture
                    is good. At the end for my latin tan skin a choose “golden peach” But is out of stock the primer I think
                    is a good match.</p>
                  <div className="d-flex justify-content-end align-items-center">
                    <a href="#" className="fs-14px mb-0 text-secondary">Was This Review Helpful?</a>
                    <p className="mb-0 ms-7 text-body-emphasis">
                      <svg className="icon icon-like align-baseline">
                        <use href="#icon-like" />
                      </svg>
                      10
                    </p>
                    <p className="mb-0 ms-6 text-body-emphasis">
                      <svg className="icon icon-unlike align-baseline">
                        <use href="#icon-unlike" />
                      </svg>
                      1
                    </p>
                  </div>
                </div>
                <div className="border-bottom pb-7 pt-10">
                  <div className="d-flex align-items-center mb-6">
                    <div className="d-flex align-items-center fs-15px ls-0">
                      <div className="rating">
                        <div className="empty-stars">
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                        </div>
                        <div className="filled-stars" style={{ width: '80%' }}>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                        </div>
                      </div>
                    </div>
                    <span className="fs-3px mx-5"><i className="fas fa-circle" /></span>
                    <span className="fs-14">3 day ago</span>
                  </div>
                  <div className="d-flex justify-content-start align-items-center mb-5">
                    <img src="#" data-src="../assets/images/others/product-review-avatar-01.jpg" className="me-6 lazy-image rounded-circle" width={60} height={60} alt="Avatar" />
                    <div >
                      <h5 className="mt-0 mb-4 fs-14px text-uppercase ls-1">JENNIFER C.</h5>
                      <p className="mb-0">/ Georgia</p>
                    </div>
                  </div>
                  <p className="fw-semibold fs-6 text-body-emphasis mb-5">Good as light coverage</p>
                  <p className="mb-10 fs-6">The foundation feels light on my face, and the color matches great. Also the
                    customer service is phenomenal. I would purchase again.</p>
                  <div className="mb-10"><img src="#" data-src="../assets/images/others/single-product-03.jpg" className="mx-3 w-auto lazy-image" />
                    <img src="#" data-src="../assets/images/others/single-product-02.jpg" className="mx-3 w-auto lazy-image" />
                  </div>
                  <div className="d-flex justify-content-end align-items-center">
                    <a href="#" className="fs-14px mb-0 text-secondary">Was This Review Helpful?</a>
                    <p className="mb-0 ms-7 text-body-emphasis">
                      <svg className="icon icon-like align-baseline">
                        <use href="#icon-like" />
                      </svg>
                      12
                    </p>
                    <p className="mb-0 ms-6 text-body-emphasis">
                      <svg className="icon icon-unlike align-baseline">
                        <use href="#icon-unlike" />
                      </svg>
                      4
                    </p>
                  </div>
                </div>
                <div className="border-bottom pb-7 pt-10">
                  <div className="d-flex align-items-center mb-6">
                    <div className="d-flex align-items-center fs-15px ls-0">
                      <div className="rating">
                        <div className="empty-stars">
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                        </div>
                        <div className="filled-stars" style={{ width: '100%' }}>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                        </div>
                      </div>
                    </div>
                    <span className="fs-3px mx-5"><i className="fas fa-circle" /></span>
                    <span className="fs-14">3 day ago</span>
                  </div>
                  <div className="d-flex justify-content-start align-items-center mb-5">
                    <img src="#" data-src="../assets/images/others/product-review-avatar-03.jpg" className="me-6 lazy-image rounded-circle" width={60} height={60} alt="Avatar" />
                    <div >
                      <h5 className="mt-0 mb-4 fs-14px text-uppercase ls-1">JENNIFER C.</h5>
                      <p className="mb-0">/ Orlando, FL</p>
                    </div>
                  </div>
                  <p className="fw-semibold fs-6 text-body-emphasis mb-5">Favorite Foundation</p>
                  <p className="mb-10 fs-6">The foundation feels light on my face, and the color matches great. Also the
                    customer service is phenomenal. I would purchase again.</p>
                  <div className="mb-10"><img src="#" data-src="../assets/images/others/single-product-03.jpg" className="mx-3 w-auto lazy-image" />
                    <img src="#" data-src="../assets/images/others/single-product-02.jpg" className="mx-3 w-auto lazy-image" />
                  </div>
                  <div className="d-flex justify-content-end align-items-center">
                    <a href="#" className="fs-14px mb-0 text-secondary">Was This Review Helpful?</a>
                    <p className="mb-0 ms-7 text-body-emphasis">
                      <svg className="icon icon-like align-baseline">
                        <use href="#icon-like" />
                      </svg>
                      10
                    </p>
                    <p className="mb-0 ms-6 text-body-emphasis">
                      <svg className="icon icon-unlike align-baseline">
                        <use href="#icon-unlike" />
                      </svg>
                      0
                    </p>
                  </div>
                </div>
                <div className="border-bottom pb-7 pt-10">
                  <div className="d-flex align-items-center mb-6">
                    <div className="d-flex align-items-center fs-15px ls-0">
                      <div className="rating">
                        <div className="empty-stars">
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                        </div>
                        <div className="filled-stars" style={{ width: '100%' }}>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                        </div>
                      </div>
                    </div>
                    <span className="fs-3px mx-5"><i className="fas fa-circle" /></span>
                    <span className="fs-14">3 day ago</span>
                  </div>
                  <div className="d-flex justify-content-start align-items-center mb-5">
                    <img src="#" data-src="../assets/images/others/product-review-avatar-02.jpg" className="me-6 lazy-image rounded-circle" width={60} height={60} alt="Avatar" />
                    <div >
                      <h5 className="mt-0 mb-4 fs-14px text-uppercase ls-1">JENNIFER C.</h5>
                      <p className="mb-0">/ Orlando, FL</p>
                    </div>
                  </div>
                  <p className="fw-semibold fs-6 text-body-emphasis mb-5">Favorite Foundation</p>
                  <p className="mb-10 fs-6">I order the samples so as not to make mistakes when choosing my color Is a good
                    product as a light shade but the sample doesn’t contain enough product to cover the skin and decide
                    clearly, around my eyes I used the “peach bisque”.I used with primer all mu face and finished texture is
                    good. At the end for my latin tan skin a choose “golden peach” But is out of stock the primer I think is
                    a good match.</p>
                  <div className="d-flex justify-content-end align-items-center">
                    <a href="#" className="fs-14px mb-0 text-secondary">Was This Review Helpful?</a>
                    <p className="mb-0 ms-7 text-body-emphasis">
                      <svg className="icon icon-like align-baseline">
                        <use href="#icon-like" />
                      </svg>
                      10
                    </p>
                    <p className="mb-0 ms-6 text-body-emphasis">
                      <svg className="icon icon-unlike align-baseline">
                        <use href="#icon-unlike" />
                      </svg>
                      0
                    </p>
                  </div>
                </div>
                <div className="border-bottom pb-7 pt-10">
                  <div className="d-flex align-items-center mb-6">
                    <div className="d-flex align-items-center fs-15px ls-0">
                      <div className="rating">
                        <div className="empty-stars">
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star-o">
                              <use href="#star-o" />
                            </svg>
                          </span>
                        </div>
                        <div className="filled-stars" style={{ width: '100%' }}>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                          <span className="star">
                            <svg className="icon star text-primary">
                              <use href="#star" />
                            </svg>
                          </span>
                        </div>
                      </div>
                    </div>
                    <span className="fs-3px mx-5"><i className="fas fa-circle" /></span>
                    <span className="fs-14">3 day ago</span>
                  </div>
                  <div className="d-flex justify-content-start align-items-center mb-5">
                    <img src="#" data-src="../assets/images/others/product-review-avatar-03.jpg" className="me-6 lazy-image rounded-circle" width={60} height={60} alt="Avatar" />
                    <div >
                      <h5 className="mt-0 mb-4 fs-14px text-uppercase ls-1">Lucille D</h5>
                      <p className="mb-0">/ Georgia</p>
                    </div>
                  </div>
                  <p className="fw-semibold fs-6 text-body-emphasis mb-5">Good as light coverage</p>
                  <p className="mb-10 fs-6">The foundation feels light on my face, and the color matches great. Also the
                    customer service is phenomenal. I would purchase again.</p>
                  <div className="mb-10"><img src="#" data-src="../assets/images/others/single-product-03.jpg" className="mx-3 w-auto lazy-image" />
                    <img src="#" data-src="../assets/images/others/single-product-02.jpg" className="mx-3 w-auto lazy-image" />
                  </div>
                  <div className="d-flex justify-content-end align-items-center">
                    <a href="#" className="fs-14px mb-0 text-secondary">Was This Review Helpful?</a>
                    <p className="mb-0 ms-7 text-body-emphasis">
                      <svg className="icon icon-like align-baseline">
                        <use href="#icon-like" />
                      </svg>
                      10
                    </p>
                    <p className="mb-0 ms-6 text-body-emphasis">
                      <svg className="icon icon-unlike align-baseline">
                        <use href="#icon-unlike" />
                      </svg>
                      0
                    </p>
                  </div>
                </div>
              </div>
              <nav className="d-flex mt-13 pt-3 justify-content-center" aria-label="pagination">
                <ul className="pagination m-0">
                  <li className="page-item">
                    <a className="page-link rounded-circle d-flex align-items-center justify-content-center" href="#" aria-label="Previous">
                      <svg className="icon">
                        <use href="#icon-angle-double-left" />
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
                        <use href="#icon-angle-double-right" />
                      </svg>
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </section>
      </div>

    </>
  )
}

export default ProductDetail