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
      setTopSell(data);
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
                    Giày Thể Thao Đa Năng
                    <br />
                    Cho Mọi Hoạt Động
                  </h1>
                  <p className='hero-desc fs-18px mb-11 text-body-calculate'>
                    Tận hưởng sự thoải mái và phong cách với giày thể thao đa năng, hoàn hảo cho mọi hoạt động.
                  </p>
                  <p className='fs-5 fw-semibold text-body-emphasis mb-7'>Giá chỉ từ 999.000đ</p>
                </div>
                <a
                  onClick={() => nav('/allproduct')}
                  className='cursor-pointer btn btn-dark rounded btn-hover-bg-primary btn-hover-border-primary'
                >
                  Mua Ngay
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
                    Giày Thể Thao Chạy Bộ
                    <br />
                    Tăng Cường Hiệu Suất
                  </h1>
                  <p className='hero-desc fs-18px mb-11 text-body-calculate'>
                    Được thiết kế đặc biệt để hỗ trợ bạn trong những buổi chạy bộ, mang lại cảm giác nhẹ nhàng và thoải mái.
                  </p>
                  <p className='fs-5 fw-semibold text-body-emphasis mb-7'>Giá chỉ từ 1.199.000đ</p>
                </div>
                <a
                  onClick={() => nav('/allproduct')}
                  className='cursor-pointer btn btn-dark rounded btn-hover-bg-primary btn-hover-border-primary'
                >
                  Mua Ngay
                </a>
              </div>
            </div>
            <img
              className='lazy-bg bg-overlay position-absolute z-index-1 w-100 h-100 light-mode-img'
              src='/images/banner/Banner2.webp'
              alt="" />
            <img
              className='lazy-bg bg-overlay position-absolute z-index-1 w-100 h-100 dark-mode-img'
              src='/images/banner/Banner2.webp'
              alt="" />
          </div>

          <div className='vh-100 d-flex align-items-center py-lg-21 px-0'>
            <div className='z-index-2 container container-xxl py-21 pt-xl-10 pb-xl-11 ps-lg-19 ps-6'>
              <div className='hero-content text-start'>
                <div>
                  <h1 className='mb-7 hero-title fs-1'>
                    Giày Thể Thao Thoải Mái
                    <br />
                    Dành Cho Mọi Ngày
                  </h1>
                  <p className='hero-desc fs-18px mb-11 text-body-calculate'>
                    Lựa chọn hoàn hảo cho những ngày dài, mang lại sự thoải mái và phong cách cho bạn.
                  </p>
                  <p className='fs-5 fw-semibold text-body-emphasis mb-7'>Giá chỉ từ 799.000đ</p>
                </div>
                <a
                  onClick={() => nav('/allproduct')}
                  className='cursor-pointer btn btn-dark rounded btn-hover-bg-primary btn-hover-border-primary'
                >
                  Mua Ngay
                </a>
              </div>
            </div>
            <img
              className='lazy-bg bg-overlay position-absolute z-index-1 w-100 h-100 light-mode-img'
              src='/images/banner/Banner3.webp'
              alt="" />
            <img
              className='lazy-bg bg-overlay position-absolute z-index-1 w-100 h-100 dark-mode-img'
              src='/images/banner/Banner3.webp'
              alt="" />
          </div>
        </Slider>
      </section>
      {topSell && topSell?.length >= 5 ? (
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
                      <div key={item?.product_id}>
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
                              title={item.product.name}
                            >
                              <img
                                src={`/storage/${item?.product.image[0]}`}
                                className='img-fluid w-100'
                                alt={item.product.name}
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
                              <ins className='text-decoration-none'>{Number(item.product.price.split('.')[0]).toLocaleString()}đ</ins>
                            </span>
                            <h4 className='product-title card-title text-primary-hover text-body-emphasis fs-15px fw-500 mb-3'>
                              <span className='text-decoration-none text-reset' role='button' onClick={() => nav(`/product/${item.product_id}`)}>
                                {item.product.name}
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
      {topView && topView?.length >= 5 ? (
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
                              {Array.isArray(item.image) && item.image.length > 0 && (
                                <img
                                  src={`/storage/${item.image[0]}`}
                                  className='img-fluid w-100'
                                  alt={item.name}
                                  style={{ width: 258, height: 258 }}
                                  loading='eager'
                                />
                              )}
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
      {/* <section className="about-us py-5">
        <div className="container container-xxl">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h2 className="h3 mb-4">Giới Thiệu Về Chúng Tôi</h2>
              <p className="text-body-emphasis">
                Chào mừng bạn đến với [Tên Thương Hiệu], nơi chúng tôi mang đến cho bạn những đôi giày chất lượng cao, phong cách và thoải mái nhất. Với sứ mệnh cung cấp sản phẩm tốt nhất cho khách hàng, chúng tôi cam kết sử dụng nguyên liệu an toàn và bền vững trong từng sản phẩm.
              </p>
              <p className="text-body-emphasis">
                Tại [Tên Thương Hiệu], chúng tôi tin rằng mỗi bước đi đều quan trọng. Đó là lý do tại sao chúng tôi không ngừng cải tiến và đổi mới để mang đến cho bạn những sản phẩm phù hợp nhất với nhu cầu và phong cách sống của bạn.
              </p>
              <a href="/about" className="btn btn-primary mt-3">Tìm Hiểu Thêm</a>
            </div>
            <div className="col-lg-6">
              <img src="/images/about-us.jpg" alt="Giới thiệu về chúng tôi" className="img-fluid rounded" />
            </div>
          </div>
        </div>
      </section> */}
    </>
  )
}

export default HomePage
