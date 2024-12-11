import { setCart } from '@/js/redux/cart';
import { setNotification } from '@/js/redux/notification';
import { Skeleton } from 'antd';
import axios from 'axios';
import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Slider from 'react-slick';

const HomePage = () => {
  const nav = useNavigate();
  const dispatch = useDispatch();
  const userInfo = useSelector(state => state.user.user)
  const [products, setProducts] = useState(undefined);
  const [topSell, setTopSell] = useState(undefined);
  const [topView, setTopView] = useState(undefined);
  const [loading, setLoading] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const productSliderSettings = useMemo(() => ({
    arrows: true,
    dots: false,
    speed: 500,
    beforeChange: () => setIsDragging(true),
    afterChange: () => setIsDragging(false),
    customPaging: () => (
      <ul className="slick-dots" role="tablist">
        <li role="presentation">
          <span></span>
        </li>
      </ul>
    ),
    slidesToShow: 5,
    slidesToScroll: 5,
    responsive: [
      {
        breakpoint: 1560,
        settings: {
          arrows: false,
          dots: true,
          slidesToShow: 5,
          slidesToScroll: 5
        }
      },
      {
        breakpoint: 1200,
        settings: {
          arrows: false,
          dots: true,
          slidesToShow: 3,
          slidesToScroll: 3
        }
      },
      {
        breakpoint: 992,
        settings: {
          arrows: false,
          dots: true,
          slidesToShow: 2,
          slidesToScroll: 2
        }
      },
      {
        breakpoint: 576,
        settings: {
          arrows: false,
          dots: true,
          slidesToShow: 1
        }
      }
    ],
  }), []);

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get('/api/products?status=active');
      const filteredProducts = data.filter(product => product.variants.some(variant => variant.stock > 0));

      // Kiểm tra độ dài của filteredProducts
      if (filteredProducts.length > 0) {
        setProducts(filteredProducts);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const fetchTopSell = async () => {
    try {
      const { data } = await axios.get('/api/products/top-selling'); // Thay thế bằng URL API thực tế
      const filteredTopSell = data.filter(product => product.variants.some(variant => variant.stock > 0));

      // Kiểm tra độ dài của filteredTopSell
      if (filteredTopSell.length > 0) {
        setTopSell(filteredTopSell);
      }
    } catch (error) {
      console.error('Error fetching top sell products:', error);
    }
  };

  const fetchTopView = async () => {
    try {
      const { data } = await axios.get('/api/products/top-view'); // Thay thế bằng URL API thực tế
      const filteredTopView = data.filter(product => product.variants.some(variant => variant.stock > 0));

      // Kiểm tra độ dài của filteredTopView
      if (filteredTopView.length > 0) {
        setTopView(filteredTopView);
      }
    } catch (error) {
      console.error('Error fetching top view products:', error);
    }
  };

  const addToCartNotifi = () => {
    dispatch(setNotification({
      type: 'success',
      message: 'Thêm thành công!',
      description: 'Sản phẩm đã được thêm vào giỏ hàng!'
    }));
  };

  useEffect(() => {
    setLoading(true);
    fetchProducts();
    fetchTopSell();
    fetchTopView();
    setLoading(false);
  }, []);

  return (
    <>
      <section>
        <Slider
          className='hero hero-header-04 slick-slider-dots-inside container container-xxl mx-auto'
          arrows={false}
          autoplay={true}
          cssEase='ease-in-out'
          dots={true}
          fade={true}
          infinite={true}
          slidesToShow={1}
          speed={600}
          customPaging={() => (
            <ul className="slick-dots" role="tablist">
              <li role="presentation">
                <span></span>
              </li>
            </ul>
          )}
        >
          <div className='vh-100 d-flex align-items-center py-lg-21 px-0'>
            <div className='z-index-2 container container-xxl py-21 pt-xl-10 pb-xl-11 ps-lg-19 ps-6'>
              <div className='hero-content text-start'>
                <div>
                  <h1 className='mb-7 hero-title fs-1'>
                    Reveal The
                    <br />
                    Beauty of Skin
                  </h1>
                  <p className='hero-desc fs-18px mb-11 text-body-calculate'>
                    Made using clean, non-toxic ingredients, our products are designed for everyone.
                  </p>
                  <p className='fs-5 fw-semibold text-body-emphasis mb-7'>Starting at $7.99 </p>
                </div>
                <a
                  href='#'

                  className='btn btn-dark rounded btn-hover-bg-primary btn-hover-border-primary'
                >
                  Shop Now
                </a>
              </div>
            </div>
            <img
              className='lazy-bg bg-overlay position-absolute z-index-1 w-100 h-100 light-mode-img'
              src="/images/banner/Banner1.webp" alt="" />
            <img
              className='lazy-bg bg-overlay position-absolute z-index-1 w-100 h-100 dark-mode-img'
              src="/images/banner/Banner1.webp" alt="" />
          </div>
          <div className='vh-100 d-flex align-items-center py-lg-21 px-0'>
            <div className='z-index-2 container container-xxl py-21 pt-xl-10 pb-xl-11 ps-lg-19 ps-6'>
              <div className='hero-content text-start'>
                <div>
                  <h1 className='mb-7 hero-title fs-1'>
                    Reveal The
                    <br />
                    Beauty of Skin
                  </h1>
                  <p className='hero-desc fs-18px mb-11 text-body-calculate'>
                    Made using clean, non-toxic ingredients, our products are designed for everyone.
                  </p>
                  <p className='fs-5 fw-semibold text-body-emphasis mb-7'>Starting at $7.99 </p>
                </div>
                <a
                  href='#'

                  className='btn btn-dark rounded btn-hover-bg-primary btn-hover-border-primary'
                >
                  Shop Now
                </a>
              </div>
            </div>
            <img
              className='lazy-bg bg-overlay position-absolute z-index-1 w-100 h-100   light-mode-img'
              src='/images/banner/Banner2.webp'
            />
            <img
              className='lazy-bg bg-overlay dark-mode-img position-absolute z-index-1 w-100 h-100'
              src='/images/banner/Banner2.webp'
            />
          </div>
          <div className='vh-100 d-flex align-items-center py-lg-21 px-0'>
            <div className='z-index-2 container container-xxl py-21 pt-xl-10 pb-xl-11 ps-lg-19 ps-6'>
              <div className='hero-content text-start'>
                <div>
                  <h1 className='mb-7 hero-title fs-1'>
                    Reveal The
                    <br />
                    Beauty of Skin
                  </h1>
                  <p className='hero-desc fs-18px mb-11 text-body-calculate'>
                    Made using clean, non-toxic ingredients, our products are designed for everyone.
                  </p>
                  <p className='fs-5 fw-semibold text-body-emphasis mb-7'>Starting at $7.99 </p>
                </div>
                <a
                  href='#'

                  className='btn btn-dark rounded btn-hover-bg-primary btn-hover-border-primary'
                >
                  Shop Now
                </a>
              </div>
            </div>
            <img
              className='lazy-bg bg-overlay position-absolute z-index-1 w-100 h-100   light-mode-img'
              src='/images/banner/Banner3.webp'
            />
            <img
              className='lazy-bg bg-overlay dark-mode-img position-absolute z-index-1 w-100 h-100'
              src='/images/banner/Banner3.webp'
            />
          </div>
        </Slider>
      </section>
      {topSell ? (
        loading ? <Skeleton active /> : (
          <section style={{ marginBottom: '50px' }}>
            <div className='container container-xxl pt-14 pt-lg-18'>
              <div className='row align-items-center mb-9 mt-3'>
                <div className='col-sm-8'>
                  <h2 className='h3 mb-0'>Sản phẩm bán chạy</h2>
                </div>
                <div className='col-sm-4 text-sm-end'>
                  <span
                    role='button'
                    onClick={() => nav('/allproduct')}
                    className='btn btn-link p-0 text-body-emphasis text-decoration-none fw-semibold text-primary-hover'
                  >
                    Xem tất cả sản phẩm khác{' '}
                    <svg className='icon'>
                      <use href='#icon-arrow-right'></use>
                    </svg>
                  </span>
                </div>
              </div>
              <Slider {...productSliderSettings}>
                {topSell?.map((item, index) => {
                  if (index < 20) {
                    return (
                      <div key={item?.id}>
                        <div className='card card-product grid-1 bg-transparent border-0'>
                          <figure className='card-img-top position-relative mb-7 overflow-hidden'>
                            <span
                              role='button'
                              onMouseDown={() => setIsDragging(true)}
                              onMouseUp={() => setIsDragging(false)}
                              onMouseLeave={() => setIsDragging(false)}
                              onClick={(e) => {
                                if (!isDragging) {
                                  setTimeout(() => {
                                    nav(`/product/${item.id}`);
                                  }, 0);
                                } else {
                                  e.preventDefault();
                                }
                              }}
                              className='hover-zoom-in d-block'
                              title={item.name}
                            >
                              <img
                                src={`/storage/${item?.image[0]}`}
                                className='img-fluid w-100'
                                alt={item.name}
                                style={{ width: 258, height: 258 }}
                                loading='eager'
                              />
                            </span>
                            <div className='position-absolute d-flex z-index-2 horizontal'>
                              <a
                                role='button'
                                className='text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm add_to_cart'
                                onClick={async () => {
                                  try {
                                    let { data } = await axios.post('/api/cart/add', {
                                      user_id: userInfo.id,
                                      product_id: item.id,
                                      quantity: 1,
                                      price: item.price,
                                      variant_id: 1
                                    });
                                    addToCartNotifi();
                                    dispatch(setCart([...data]));
                                  } catch (error) {
                                    console.log(error);
                                  }
                                }}
                              // data-bs-toggle='tooltip'
                              // data-bs-placement='top'
                              // data-bs-title='Add To Cart'
                              >
                                {/* <svg className='icon icon-shopping-bag-open-light'>
                                  <use href='#icon-shopping-bag-open-light'></use>
                                </svg> */}
                              </a>
                              {/* Other action buttons */}
                            </div>
                          </figure>
                          <div className='card-body text-center p-0'>
                            <span className='d-flex align-items-center price text-body-emphasis fw-bold justify-content-center mb-3 fs-6'>
                              <ins className='text-decoration-none'>{Number(item.price.split('.')[0]).toLocaleString()}đ</ins>
                            </span>
                            <h4 className='product-title card-title text-primary-hover text-body-emphasis fs-15px fw-500 mb-3'>
                              <span className='text-decoration-none text-reset' role='button' onClick={() => nav(`/product/${item.id}`)}>
                                {item.name}
                              </span>
                            </h4>
                            <div className='d-flex align-items-center fs-12px justify-content-center'>
                              <div className='rating'>
                                {/* Rating stars */}
                              </div>
                              {/* <span className='reviews ms-4 pt-3 fs-14px'>2947 reviews</span> */}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  }
                })}
              </Slider>
            </div>
          </section>
        )
      ) : ''}
      {topView ? (
        loading ? <Skeleton active /> : (
          <section style={{ marginBottom: '50px' }}>
            <div className='container container-xxl pt-14 pt-lg-18'>
              <div className='row align-items-center mb-9 mt-3'>
                <div className='col-sm-8'>
                  <h2 className='h3 mb-0'>Sản phẩm có nhiều lượt xem</h2>
                </div>
                <div className='col-sm-4 text-sm-end'>
                  <span
                    role='button'
                    onClick={() => nav('/allproduct')}
                    className='btn btn-link p-0 text-body-emphasis text-decoration-none fw-semibold text-primary-hover'
                  >
                    Xem tất cả sản phẩm khác{' '}
                    <svg className='icon'>
                      <use href='#icon-arrow-right'></use>
                    </svg>
                  </span>
                </div>
              </div>
              <Slider {...productSliderSettings}>
                {topView?.map((item, index) => {
                  if (index < 20) {
                    return (
                      <div key={item?.id}>
                        <div className='card card-product grid-1 bg-transparent border-0'>
                          <figure className='card-img-top position-relative mb-7 overflow-hidden'>
                            <span
                              role='button'
                              onMouseDown={() => setIsDragging(true)}
                              onMouseUp={() => setIsDragging(false)}
                              onMouseLeave={() => setIsDragging(false)}
                              onClick={(e) => {
                                if (!isDragging) {
                                  setTimeout(() => {
                                    nav(`/product/${item.id}`);
                                  }, 0);
                                } else {
                                  e.preventDefault();
                                }
                              }}
                              className='hover-zoom-in d-block'
                              title={item.name}
                            >
                              <img
                                src={`/storage/${item?.image[0]}`}
                                className='img-fluid w-100'
                                alt={item.name}
                                style={{ width: 258, height: 258 }}
                                loading='eager'
                              />
                            </span>
                            <div className='position-absolute d-flex z-index-2 horizontal'>
                              <a
                                role='button'
                                className='text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm add_to_cart'
                                onClick={async () => {
                                  try {
                                    let { data } = await axios.post('/api/cart/add', {
                                      user_id: userInfo.id,
                                      product_id: item.id,
                                      quantity: 1,
                                      price: item.price,
                                      variant_id: 1
                                    });
                                    addToCartNotifi();
                                    dispatch(setCart([...data]));
                                  } catch (error) {
                                    console.log(error);
                                  }
                                }}
                              // data-bs-toggle='tooltip'
                              // data-bs-placement='top'
                              // data-bs-title='Add To Cart'
                              >
                                {/* <svg className='icon icon-shopping-bag-open-light'>
                                  <use href='#icon-shopping-bag-open-light'></use>
                                </svg> */}
                              </a>
                              {/* Other action buttons */}
                            </div>
                          </figure>
                          <div className='card-body text-center p-0'>
                            <span className='d-flex align-items-center price text-body-emphasis fw-bold justify-content-center mb-3 fs-6'>
                              <ins className='text-decoration-none'>{Number(item.price.split('.')[0]).toLocaleString()}đ</ins>
                            </span>
                            <h4 className='product-title card-title text-primary-hover text-body-emphasis fs-15px fw-500 mb-3'>
                              <span className='text-decoration-none text-reset' role='button' onClick={() => nav(`/product/${item.id}`)}>
                                {item.name}
                              </span>
                            </h4>
                            <div className='d-flex align-items-center fs-12px justify-content-center'>
                              <div className='rating'>
                                {/* Rating stars */}
                              </div>
                              {/* <span className='reviews ms-4 pt-3 fs-14px'>2947 reviews</span> */}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  }
                })}
              </Slider>
            </div>
          </section>
        )
      ) : ''}
      {products ? (
        loading ? <Skeleton active /> : (
          <section style={{ marginBottom: '200px' }}>
            <div className='container container-xxl pt-14 pt-lg-18'>
              <div className='row align-items-center mb-9 mt-3'>
                <div className='col-sm-8'>
                  <h2 className='h3 mb-0'>Sản phẩm đang hot</h2>
                </div>
                <div className='col-sm-4 text-sm-end'>
                  <span
                    role='button'
                    onClick={() => nav('/allproduct')}
                    className='btn btn-link p-0 text-body-emphasis text-decoration-none fw-semibold text-primary-hover'
                  >
                    Xem tất cả sản phẩm khác{' '}
                    <svg className='icon'>
                      <use href='#icon-arrow-right'></use>
                    </svg>
                  </span>
                </div>
              </div>
              <Slider {...productSliderSettings}>
                {products?.map((item, index) => {
                  if (index < 20) {
                    return (
                      <div key={item?.id}>
                        <div className='card card-product grid-1 bg-transparent border-0'>
                          <figure className='card-img-top position-relative mb-7 overflow-hidden'>
                            <span
                              role='button'
                              onMouseDown={() => setIsDragging(true)}
                              onMouseUp={() => setIsDragging(false)}
                              onMouseLeave={() => setIsDragging(false)}
                              onClick={(e) => {
                                if (!isDragging) {
                                  setTimeout(() => {
                                    nav(`/product/${item.id}`);
                                  }, 0);
                                } else {
                                  e.preventDefault();
                                }
                              }}
                              className='hover-zoom-in d-block'
                              title={item.name}
                            >
                              <img
                                src={`/storage/${item?.image[0]}`}
                                className='img-fluid w-100'
                                alt={item.name}
                                style={{ width: 258, height: 258 }}
                                loading='eager'
                              />
                            </span>
                            <div className='position-absolute d-flex z-index-2 horizontal'>
                              <a
                                role='button'
                                className='text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm add_to_cart'
                                onClick={async () => {
                                  try {
                                    let { data } = await axios.post('/api/cart/add', {
                                      user_id: userInfo.id,
                                      product_id: item.id,
                                      quantity: 1,
                                      price: item.price,
                                      variant_id: 1
                                    });
                                    addToCartNotifi();
                                    dispatch(setCart([...data]));
                                  } catch (error) {
                                    console.log(error);
                                  }
                                }}
                              // data-bs-toggle='tooltip'
                              // data-bs-placement='top'
                              // data-bs-title='Add To Cart'
                              >
                                {/* <svg className='icon icon-shopping-bag-open-light'>
                                  <use href='#icon-shopping-bag-open-light'></use>
                                </svg> */}
                              </a>
                              {/* Other action buttons */}
                            </div>
                          </figure>
                          <div className='card-body text-center p-0'>
                            <span className='d-flex align-items-center price text-body-emphasis fw-bold justify-content-center mb-3 fs-6'>
                              <ins className='text-decoration-none'>{Number(item.price.split('.')[0]).toLocaleString()}đ</ins>
                            </span>
                            <h4 className='product-title card-title text-primary-hover text-body-emphasis fs-15px fw-500 mb-3'>
                              <span className='text-decoration-none text-reset' role='button' onClick={() => nav(`/product/${item.id}`)}>
                                {item.name}
                              </span>
                            </h4>
                            <div className='d-flex align-items-center fs-12px justify-content-center'>
                              <div className='rating'>
                                {/* Rating stars */}
                              </div>
                              {/* <span className='reviews ms-4 pt-3 fs-14px'>2947 reviews</span> */}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  }
                })}
              </Slider>
            </div>
          </section>
        )
      ) : ''}
      {/* {loading ? <Skeleton active /> : (
        <section id='under_25'>
          <div className='container container-xxl pt-14 pt-lg-17 pb-16 pb-lg-20 mt-3'>
            <div className='row align-items-center mb-9 mt-3'>
              <div className='col-sm-8' >
                <h2 className='h3 mb-0'>Under 1,000,000 đ</h2>
              </div>
              <div className='col-sm-4 text-sm-end' >
                <span
                  role='button'
                  onClick={() => nav('/allproduct')}
                  className='btn btn-link p-0 text-body-emphasis text-decoration-none fw-semibold text-primary-hover'
                >
                  Shop All Products{' '}
                  <svg className='icon'>
                    <use href='#icon-arrow-right'></use>
                  </svg>
                </span>
              </div>
            </div>
            {products ? (
              <Slider {...productSliderSettings} infinite={true}>
                {products.filter(product => Number(product.price) < 1000000).map(item => {
                  return (
                    <div key={item.id}>
                      <div className='card card-product grid-1 bg-transparent border-0'>
                        <figure className='card-img-top position-relative mb-7 overflow-hidden '>
                          <span role='button' onClick={() => {
                            if (!dragging) {
                              nav(`/product/${item.id}`)
                            }
                          }} className='hover-zoom-in d-block' title={item.name}>
                            <img
                              src={`/storage/${item.image[0]}`}
                              className='img-fluid w-100'
                              alt={item.image}
                              style={{ width: 258, height: 258 }}
                              loading='eager'
                            />
                          </span>
                          <div className='position-absolute d-flex z-index-2 product-actions  horizontal'>
                            <a
                              role='button'
                              className='text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm add_to_cart'
                              onClick={async () => {
                                try {
                                  let { data } = await axios.post('/api/cart/add', {
                                    user_id: userInfo.id,
                                    product_id: item.id,
                                    quantity: 1,
                                    price: item.price,
                                    variant_id: 1
                                  })
                                  addToCartNotifi()
                                  dispatch(setCart([...data]))
                                } catch (error) {
                                  console.log(error)
                                }
                              }}
                              data-bs-toggle='tooltip'
                              data-bs-placement='top'
                              data-bs-title='Add To Cart'
                            >
                              <svg className='icon icon-shopping-bag-open-light'>
                                <use href='#icon-shopping-bag-open-light'></use>
                              </svg>
                            </a>
                            <a
                              className='text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm quick-view'
                              href='#'
                              data-bs-toggle='tooltip'
                              data-bs-placement='top'
                              data-bs-title='Quick View'
                            >
                              <span
                                data-bs-toggle='modal'
                                data-bs-target='#quickViewModal'
                                className='d-flex align-items-center justify-content-center'
                              >
                                <svg className='icon icon-eye-light'>
                                  <use href='#icon-eye-light'></use>
                                </svg>
                              </span>
                            </a>
                            <a
                              className='text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm wishlist'
                              href='#'
                              data-bs-toggle='tooltip'
                              data-bs-placement='top'
                              data-bs-title='Add To Wishlist'
                            >
                              <svg className='icon icon-star-light'>
                                <use href='#icon-star-light'></use>
                              </svg>
                            </a>
                            <a
                              className='text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm compare'
                              href='shop/compare.html'
                              data-bs-toggle='tooltip'
                              data-bs-placement='top'
                              data-bs-title='Compare'
                            >
                              <svg className='icon icon-arrows-left-right-light'>
                                <use href='#icon-arrows-left-right-light'></use>
                              </svg>
                            </a>
                          </div>
                        </figure>
                        <div className='card-body text-center p-0'>
                          <span className='d-flex align-items-center price text-body-emphasis fw-bold justify-content-center mb-3 fs-6'>
                            <ins className='text-decoration-none'>{Number(item?.price?.split('.')[0]).toLocaleString()}đ</ins>
                          </span>
                          <h4 className='product-title card-title text-primary-hover text-body-emphasis fs-15px fw-500 mb-3'>
                            <span className='text-decoration-none text-reset' role='button' onClick={() => nav(`/product/${item.id}`)}>
                              {item.name}
                            </span>
                          </h4>
                          <div className='d-flex align-items-center fs-12px justify-content-center'>
                            <div className='rating'>
                              <div className='empty-stars'>
                                <span className='star'>
                                  <svg className='icon star-o'>
                                    <use href='#star-o'></use>
                                  </svg>
                                </span>
                                <span className='star'>
                                  <svg className='icon star-o'>
                                    <use href='#star-o'></use>
                                  </svg>
                                </span>
                                <span className='star'>
                                  <svg className='icon star-o'>
                                    <use href='#star-o'></use>
                                  </svg>
                                </span>
                                <span className='star'>
                                  <svg className='icon star-o'>
                                    <use href='#star-o'></use>
                                  </svg>
                                </span>
                                <span className='star'>
                                  <svg className='icon star-o'>
                                    <use href='#star-o'></use>
                                  </svg>
                                </span>
                              </div>
                              <div className='filled-stars w-[80%]'>
                                <span className='star'>
                                  <svg className='icon star text-primary'>
                                    <use href='#star'></use>
                                  </svg>
                                </span>
                                <span className='star'>
                                  <svg className='icon star text-primary'>
                                    <use href='#star'></use>
                                  </svg>
                                </span>
                                <span className='star'>
                                  <svg className='icon star text-primary'>
                                    <use href='#star'></use>
                                  </svg>
                                </span>
                                <span className='star'>
                                  <svg className='icon star text-primary'>
                                    <use href='#star'></use>
                                  </svg>
                                </span>
                                <span className='star'>
                                  <svg className='icon star text-primary'>
                                    <use href='#star'></use>
                                  </svg>
                                </span>
                              </div>
                            </div>
                            <span className='reviews ms-4 pt-3 fs-14px'>2947 reviews</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </Slider>
            ) : ''}
          </div>
        </section>
      )} */}
      {/* <section>
        <div className='container container-xxl'>
          <div className='row gx-30px gy-30px'>
            <div className='col-12 col-lg-8 col-md-7' >
              <div className='card border-0 rounded-0 banner-06 hover-zoom-in hover-shine'>
                <img
                  className=' w-100 card-img object-fit-cover light-mode-img'
                  src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/banner/banner-10.jpg'
                  width='930'
                  height='420'
                  alt='Discover Our Autumn Skincare'
                />
                <img
                  className=' dark-mode-img w-100 card-img object-fit-cover'
                  src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/banner/banner-white-10.jpg'
                  width='930'
                  height='420'
                  alt='Discover Our Autumn Skincare'
                />
                <div className='card-img-overlay p-md-12 m-2 p-9'>
                  <h5 className='card-subtitle ls-1 mb-4 fw-semibold fs-15px text-body-emphasis fw-bold pb-3'>
                    NEW COLLECTION
                  </h5>
                  <h3 className='card-title card-title lh-45px fs-3 font-primary mw-lg-60 pe-xl-25 pe-lg-10 pe-md-0 pe-sm-20'>
                    Discover Our Autumn Skincare
                  </h3>
                  <div className='mt-7'>
                    <a href='#' className='btn btn-white'>
                      Explore More
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className='col-12 col-lg-4 col-md-5' >
              <div className='card border-0 rounded-0 banner-01 hover-zoom-in hover-shine'>
                <img
                  className=' object-fit-cover card-img light-mode-img'
                  src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/banner/banner-09.jpg'
                  width='690'
                  height='420'
                  alt='25% off Everything'
                />
                <img
                  className=' dark-mode-img object-fit-cover card-img'
                  src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/banner/banner-white-09.jpg'
                  width='690'
                  height='420'
                  alt='25% off Everything'
                />
                <div className='card-img-overlay d-inline-flex flex-column p-md-12 m-md-2 p-8'>
                  <h3 className='card-title lh-45px fs-3'>25% off Everything</h3>
                  <p className='card-text fs-15px text-body-emphasis mw-xl-60'>
                    Makeup with extended range in colors for every human.
                  </p>
                  <div className='mt-7'>
                    <a href='#' className='btn btn-white'>
                      Shop Sale
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className='container container-xxl pt-lg-20 pt-15 pb-lg-18 pb-16'>
          <div className='mb-md-15 mb-11'>
            <div className='text-center' >
              <h2>Why Shop with Glowing?</h2>
            </div>
          </div>
          <div className='row gy-30px'>
            <div className='col-md-4' >
              <div>
                <div className='d-flex justify-content-center'>
                  <img
                    className=' img-fluid light-mode-img'
                    src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/image-box/image-box-11.png'
                    width='102'
                    height='118'
                    alt='Guaranteed PURE'
                  />
                  <img
                    className=' dark-mode-img img-fluid'
                    src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/image-box/image-box-white-11.png'
                    width='102'
                    height='118'
                    alt='Guaranteed PURE'
                  />
                </div>
                <div className='card-body text-center pt-7 mt-3'>
                  <h3 className='fs-4 mb-6'>Guaranteed PURE</h3>
                  <p className='mb-0 px-lg-6'>
                    All Grace formulations adhere to strict purity standards and will never contain harsh or toxic
                    ingredients
                  </p>
                </div>
              </div>
            </div>
            <div className='col-md-4' >
              <div>
                <div className='d-flex justify-content-center'>
                  <img
                    className=' img-fluid light-mode-img'
                    src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/image-box/image-box-02.png'
                    width='102'
                    height='118'
                    alt='Completely Cruelty-Free'
                  />
                  <img
                    className=' dark-mode-img img-fluid'
                    src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/image-box/image-box-white-02.png'
                    width='102'
                    height='118'
                    alt='Completely Cruelty-Free'
                  />
                </div>
                <div className='card-body text-center pt-7 mt-3'>
                  <h3 className='fs-4 mb-6'>Completely Cruelty-Free</h3>
                  <p className='mb-0 px-lg-6'>
                    All Grace formulations adhere to strict purity standards and will never contain harsh or toxic
                    ingredients
                  </p>
                </div>
              </div>
            </div>
            <div className='col-md-4' >
              <div>
                <div className='d-flex justify-content-center'>
                  <img
                    className=' img-fluid light-mode-img'
                    src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/image-box/image-box-03.png'
                    width='102'
                    height='118'
                    alt='Ingredient Sourcing'
                  />
                  <img
                    className=' dark-mode-img img-fluid'
                    src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/image-box/image-box-white-03.png'
                    width='102'
                    height='118'
                    alt='Ingredient Sourcing'
                  />
                </div>
                <div className='card-body text-center pt-7 mt-3'>
                  <h3 className='fs-4 mb-6'>Ingredient Sourcing</h3>
                  <p className='mb-0 px-lg-6'>
                    All Grace formulations adhere to strict purity standards and will never contain harsh or toxic
                    ingredients
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className='pb-lg-17 pb-16'>
        <div className='container container-xxl'>
          <div className='row align-items-center'>
            <div className='col-lg-3 col-5' >
              <img
                className=' img-fluid light-mode-img'
                src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/Countdown/Countdown-03.jpg'
                width='305'
                height='408'
                alt='Countdown-01'
              />
              <img
                className=' dark-mode-img img-fluid'
                src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/Countdown/Countdown-white-03.jpg'
                width='305'
                height='408'
                alt='Countdown-01'
              />
            </div>
            <div className='col-lg-4 col-7' >
              <img
                className=' img-fluid light-mode-img'
                src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/Countdown/Countdown-04.jpg'
                width='450'
                height='625'
                alt='Countdown-01'
              />
              <img
                className=' dark-mode-img img-fluid'
                src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/Countdown/Countdown-white-04.jpg'
                width='450'
                height='625'
                alt='Countdown-01'
              />
            </div>
            <div className='col-lg-5 col-12 pt-lg-0 pt-14 ps-xxl-21' >
              <div className='text-left'>
                <p className='fs-15px mb-6 ls-1 text-body-emphasis fw-semibold'>
                  SPECIAL OFFER <span className='badge bg-primary fs-15px py-3 px-4 ms-4'>-20%</span>
                </p>
                <h2 className='mb-6'>Mountain Pine Bath Oil</h2>
                <p className='fs-18px me-md-25 me-lg-0 me-xl-10 mb-7'>
                  Made using clean, non-toxic ingredients, our products are designed for everyone.
                </p>
              </div>
              <div
                className='d-flex countdown ms-n4 ms-md-n7'
                data-countdown='true'
                data-countdown-end='Jan 27, 2024 18:24:25'
              >
                <div className='countdown-item text-center px-md-7 px-4 fs-1'>
                  <span className='day fw-semibold text-primary font-primary'></span>
                </div>
                <div className='separate fw-semibold fs-1 text-primary'>:</div>
                <div className='countdown-item text-center px-md-7 px-4 fs-1'>
                  <span className='hour fw-semibold text-primary font-primary'></span>
                </div>
                <div className='separate fw-semibold fs-1 text-primary'>:</div>
                <div className='countdown-item text-center px-md-7 px-4 fs-1'>
                  <span className='minute fw-semibold text-primary font-primary'></span>
                </div>
                <div className='separate fw-semibold fs-1 text-primary'>:</div>
                <div className='countdown-item text-center px-md-7 px-4 fs-1'>
                  <span className='second fw-semibold text-primary font-primary'></span>
                </div>
              </div>
              <a href='#' className='mt-11 btn btn-dark btn-hover-border-primary btn-hover-bg-primary shadow'>
                Get Only $39,00
              </a>
            </div>
          </div>
        </div>
      </section> */}
      {/* <section id='with_client_logo_2'>
        <div className='container-xxl'>
          <div className='bg-body-tertiary'>
            <div className='container pt-14 pb-16 py-lg-17'>
              <div className='row mt-4 mb-15' >
                <div className='col-lg-9 offset-lg-1 col-xl-8 offset-xl-2'>
                  <div
                    className='slick-slider main'
                    data-slick-options='{"slidesToShow": 1,"dots":false,"arrows":false, "asNavFor": "#with_client_logo_2 .thumb"}'
                  >
                    <div className='text-center'>
                      <h4 className='mb-0'>
                        "Millions of combinations, meaning you get a totally unique piece of furniture exactly the way
                        you want it."
                      </h4>
                    </div>
                    <div className='text-center'>
                      <h4 className='mb-0'>
                        "Great tags, Millie has got used to it, nothing like the old tin tags of years gone by. Light
                        weight and great colours available."
                      </h4>
                    </div>
                    <div className='text-center'>
                      <h4 className='mb-0'>
                        "Amazing product. The results are so transformative in texture and my face feels plump and
                        healthy. Highly recommend!"
                      </h4>
                    </div>
                    <div className='text-center'>
                      <h4 className='mb-0'>
                        "Millions of combinations, meaning you get a totally unique piece of furniture exactly the way
                        you want it."
                      </h4>
                    </div>
                    <div className='text-center'>
                      <h4 className='mb-0'>
                        "Great tags, Millie has got used to it, nothing like the old tin tags of years gone by. Light
                        weight and great colours available."
                      </h4>
                    </div>
                    <div className='text-center'>
                      <h4 className='mb-0'>
                        "Millions of combinations, meaning you get a totally unique piece of furniture exactly the way
                        you want it."
                      </h4>
                    </div>
                    <div className='text-center'>
                      <h4 className='mb-0'>
                        "Millions of combinations, meaning you get a totally unique piece of furniture exactly the way
                        you want it."
                      </h4>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className='slick-slider thumb'
                data-slick-options='{"slidesToShow": 6,"focusOnSelect": true,"arrows": false, "dots": false, "asNavFor": "#with_client_logo_2 .main", "responsive":[{"breakpoint":992,"settings":{"dots":true,"slidesToShow":4}},{"breakpoint":768,"settings":{"dots":true,"slidesToShow":3}},{"breakpoint":576,"settings":{"dots":true,"slidesToShow":2}}] }'
              >
                <div className='client-logo-item' >
                  <img
                    className=' w-auto mx-auto opacity-30 light-mode-img'
                    src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/client-logo/client-logo-01.png'
                    width='150'
                    height='82'
                    alt='goodness'
                  />
                  <img
                    className=' dark-mode-img w-auto mx-auto opacity-30'
                    src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/client-logo/client-logo-white-01.png'
                    width='150'
                    height='82'
                    alt='goodness'
                  />
                </div>
                <div className='client-logo-item' >
                  <img
                    className=' w-auto mx-auto opacity-30 light-mode-img'
                    src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/client-logo/client-logo-02.png'
                    width='150'
                    height='82'
                    alt='grandgolden'
                  />
                  <img
                    className=' dark-mode-img w-auto mx-auto opacity-30'
                    src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/client-logo/client-logo-white-02.png'
                    width='150'
                    height='82'
                    alt='grandgolden'
                  />
                </div>
                <div className='client-logo-item' >
                  <img
                    className=' w-auto mx-auto opacity-30 light-mode-img'
                    src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/client-logo/client-logo-03.png'
                    width='150'
                    height='82'
                    alt='parker'
                  />
                  <img
                    className=' dark-mode-img w-auto mx-auto opacity-30'
                    src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/client-logo/client-logo-white-03.png'
                    width='150'
                    height='82'
                    alt='parker'
                  />
                </div>
                <div className='client-logo-item' >
                  <img
                    className=' w-auto mx-auto opacity-30 light-mode-img'
                    src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/client-logo/client-logo-04.png'
                    width='150'
                    height='82'
                    alt='thebeast'
                  />
                  <img
                    className=' dark-mode-img w-auto mx-auto opacity-30'
                    src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/client-logo/client-logo-white-04.png'
                    width='150'
                    height='82'
                    alt='thebeast'
                  />
                </div>
                <div className='client-logo-item' >
                  <img
                    className=' w-auto mx-auto opacity-30 light-mode-img'
                    src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/client-logo/client-logo-05.png'
                    width='150'
                    height='82'
                    alt='hayden'
                  />
                  <img
                    className=' dark-mode-img w-auto mx-auto opacity-30'
                    src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/client-logo/client-logo-white-05.png'
                    width='150'
                    height='82'
                    alt='hayden'
                  />
                </div>
                <div className='client-logo-item' >
                  <img
                    className=' w-auto mx-auto opacity-30 light-mode-img'
                    src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/client-logo/client-logo-06.png'
                    width='150'
                    height='82'
                    alt='goodmood'
                  />
                  <img
                    className=' dark-mode-img w-auto mx-auto opacity-30'
                    src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/client-logo/client-logo-white-06.png'
                    width='150'
                    height='82'
                    alt='goodmood'
                  />
                </div>
                <div className='client-logo-item' >
                  <img
                    className=' w-auto mx-auto opacity-30 light-mode-img'
                    src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/client-logo/client-logo-01.png'
                    width='150'
                    height='82'
                    alt='goodness'
                  />
                  <img
                    className=' dark-mode-img w-auto mx-auto opacity-30'
                    src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/client-logo/client-logo-white-01.png'
                    width='150'
                    height='82'
                    alt='goodness'
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className='pt-14 pt-lg-16 pb-8 pb-md-12 pb-lg-16'>
        <div className='container container-xxl'>
          <div className='mb-11'>
            <div className='text-center' >
              <h2 className='mb-6'>More to Discover</h2>
            </div>
          </div>
          <div className='row'>
            <div className='col-md-4 mb-9 mb-md-0' >
              <div className='card border-0 hover-zoom-in'>
                <div className='image-box-4'>
                  <img
                    className=' img-fluid '
                    src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/image-box/image-box-21.jpg'
                    width='960'
                    height='640'
                  />
                </div>
                <div className='card-body text-body-emphasis text-center pt-9 mt-2'>
                  <h5 className='card-titletext-decoration-none fs-4 d-block fw-semibold'>
                    <a className='color-inherit text-decoration-none' href='#'>
                      Find a Store
                    </a>
                  </h5>
                  <a href='#' title='Shop now' className='btn btn-link fw-semibold text-body-emphasis'>
                    Our Store <i className='fa-solid fa-arrow-right fs-14px ps-2 ms-1'></i>
                  </a>
                </div>
              </div>
            </div>
            <div className='col-md-4 mb-9 mb-md-0' >
              <div className='card border-0 hover-zoom-in'>
                <div className='image-box-4'>
                  <img
                    className=' img-fluid '
                    src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/image-box/image-box-13.jpg'
                    width='960'
                    height='640'
                  />
                </div>
                <div className='card-body text-body-emphasis text-center pt-9 mt-2'>
                  <h5 className='card-titletext-decoration-none fs-4 d-block fw-semibold'>
                    <a className='color-inherit text-decoration-none' href='#'>
                      From Our Blog
                    </a>
                  </h5>
                  <a href='#' title='Shop now' className='btn btn-link fw-semibold text-body-emphasis'>
                    Read more <i className='fa-solid fa-arrow-right fs-14px ps-2 ms-1'></i>
                  </a>
                </div>
              </div>
            </div>
            <div className='col-md-4 mb-9 mb-md-0' >
              <div className='card border-0 hover-zoom-in'>
                <div className='image-box-4'>
                  <img
                    className=' img-fluid '
                    src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/image-box/image-box-14.jpg'
                    width='960'
                    height='640'
                  />
                </div>
                <div className='card-body text-body-emphasis text-center pt-9 mt-2'>
                  <h5 className='card-titletext-decoration-none fs-4 d-block fw-semibold'>
                    <a className='color-inherit text-decoration-none' href='#'>
                      Our Story
                    </a>
                  </h5>
                  <a href='#' title='Shop now' className='btn btn-link fw-semibold text-body-emphasis'>
                    View More <i className='fa-solid fa-arrow-right fs-14px ps-2 ms-1'></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}
    </>
  )
}

export default HomePage
