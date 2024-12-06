import { setCart } from '@/js/redux/cart';
import { MinusOutlined, PlusOutlined } from '@ant-design/icons';
import { Image } from 'antd';
import { ConfigProvider, Form, InputNumber, notification, Skeleton } from 'antd';
import axios from 'axios';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import Slider from 'react-slick';

const ProductDetail = () => {
  const { id } = useParams();
  const nav = useNavigate();
  const dispatch = useDispatch();
  const theme = useSelector(state => state.toggleMode.theme);
  const userInfo = useSelector(state => state.user.user);
  const [form] = Form.useForm()
  const [product, setProduct] = useState(null);
  const [sameCate, setSameCate] = useState([]);
  const [sameBrand, setSameBrand] = useState([]);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState(0);
  const [loading, setLoading] = useState(true);
  const [api, contextHolder] = notification.useNotification({ maxCount: 1 });
  const [uniqueColors, setUniqueColors] = useState()
  const [stock, setStock] = useState();
  const [imageIndex, setImageIndex] = useState(0);
  const [reviews, setReviews] = useState()

  let dragging = false

  const productSlider = {
    speed: 500,
    autoplay: true,
    autoplaySpeed: 3000,
    beforeChange: () => dragging = true,
    afterChange: () => dragging = false,
    customPaging: () => (
      <ul className="slick-dots" role="tablist">
        <li role="presentation">
          <span></span>
        </li>
      </ul>
    ),
    responsive: [
      {
        breakpoint: 1560,
        settings: {
          arrows: false,
          dots: true,
          slidesToShow: 4,
        }
      },
      {
        breakpoint: 1200,
        settings: {
          arrows: false,
          dots: true,
          slidesToShow: 3,
        }
      },
      {
        breakpoint: 992,
        settings: {
          arrows: false,
          dots: true,
          slidesToShow: 2,
        }
      },
      {
        breakpoint: 576,
        settings: {
          arrows: false,
          dots: true,
          slidesToShow: 1,
        }
      }
    ],
    slidesToShow: 3,
    arrows: false,
    dots: true,
  };

  const fetchProduct = async (id) => {
    try {
      const { data } = await axios.get(`/api/products/details/${id}`);
      setProduct(data);

      if (data.variants.length > 0) {
        // Lấy các màu độc nhất
        const allColors = [...new Set(data.variants.map(variant => variant.color))];

        // Lọc các màu có ít nhất một cỡ còn hàng
        const availableColors = allColors.filter(color => {
          const sizesForColor = data.variants.filter(item => item.color === color);
          return sizesForColor.some(size => size.stock > 0);
        });

        setUniqueColors(availableColors);
        setSelectedColor(availableColors[0]);

        // Lấy cỡ cho màu đã chọn
        const sizesForColor = data.variants.filter(item => item.color === availableColors[0]);
        const minSize = Math.min(...sizesForColor.map(item => item.size));
        setSelectedSize(minSize);
        const currentVariant = sizesForColor.find(item => item.size === minSize);
        if (currentVariant) {
          setStock(currentVariant.stock);
        }
      } else {
        nav('/');
      }

      return data;
    } catch (error) {
      console.error(error);
    }
  };

  const fetchReview = async (id) => {
    try {
      const { data } = await axios.get(`/api/reviews?product_id=${id}`);
      if (data.data.length > 0) {
        setReviews(data.data[0].reviews);
      } else setReviews(data.data)
    } catch (error) {
      console.error(error);
    }
  };
  const fetchCate = async (categoryId) => {
    try {
      const { data } = await axios.get(`/api/products?category_id=${categoryId}`);
      setSameCate(data.filter(item => item.id !== Number(id)));
    } catch (error) {
      console.error(error);
    }
  };

  const fetchBrand = async (brandId) => {
    try {
      const { data } = await axios.get(`/api/products?brand_id=${brandId}`);
      setSameBrand(data.filter(item => item.id !== Number(id)));
      setLoading(false);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      window.scrollTo(0, 0);
      const productData = await fetchProduct(id);
      if (productData) {
        fetchReview(id);
        fetchCate(productData.category_id);
        fetchBrand(productData.brand_id);
      }
    };
    loadData();
  }, [id]);

  const addToCartNotifi = () => {
    api.success({
      message: 'Thêm thành công!',
      description: 'Sản phẩm đã được thêm vào giỏ hàng của bạn!',
      duration: 1,
    });
  };

  const calculateTotalStars = () => {
    if (!reviews || reviews?.length === 0) return 0;
    return reviews?.reduce((total, review) => total + Number(review.star), 0);
  };

  const calculateAverageStars = () => {
    const totalStars = calculateTotalStars();
    return reviews?.length > 0 ? (totalStars / reviews?.length).toFixed(2) : 0;
  };

  const calculateStarCounts = () => {
    const starCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

    if (reviews?.length > 0) {
      reviews.forEach(review => {
        if (Number(review.star) >= 1 && Number(review.star) <= 5) {
          starCounts[Number(review.star)]++;
        }
      });
    }

    return starCounts;
  };

  const calculateStarPercentages = () => {
    const starCounts = calculateStarCounts();
    const totalReviews = reviews ? reviews.length : 0;

    const starPercentages = {};
    for (let i = 1; i <= 5; i++) {
      starPercentages[i] = totalReviews > 0 ? (starCounts[i] / totalReviews) * 100 : 0;
    }

    return starPercentages;
  };

  const starPercentages = calculateStarPercentages();

  return (
    <>
      {contextHolder}
      <div>
        <section className="z-index-2 position-relative pb-2 mb-12">
          <div className="bg-body-secondary mb-3">
            <div className="container">
              <nav className="py-4 lh-30px" aria-label="breadcrumb">
                <ol className="breadcrumb justify-content-center py-1 mb-0">
                  <li className="breadcrumb-item"><span title="Home" role='button' onClick={() => nav('/')}>Trang chủ</span></li>
                  <li className="breadcrumb-item"><span title="All Product" role='button' onClick={() => nav('/allproduct')}>Tất cả sản phẩm</span></li>
                  <li className="breadcrumb-item active" aria-current="page">{product?.name}</li>
                </ol>
              </nav>
            </div>
          </div>
        </section>
        {loading ? <Skeleton active /> : (
          <>
            <section className="container container-xxl pt-6 pb-13 pb-lg-20">
              <div className="row ">
                <div className="col-md-6 pe-lg-13">
                  <div className="position-sticky top-0">
                    <div className="row">
                      <div className="col-xl-2 pe-xl-0 order-1 order-xl-0 mt-5 mt-xl-0">
                        <Slider
                          arrows={false}
                          dots={false}
                          draggable={false}
                          responsive={[
                            {
                              breakpoint: 1260,
                              settings: {
                                vertical: false
                              }
                            }
                          ]}
                          slidesToShow={product.image.length}
                          vertical={true}
                          onClick={(event) => {
                            event.preventDefault(); // Ngăn chặn hành động click
                          }}
                        >
                          {product.image.map((img, index) => (
                            <img
                              onClick={() => setImageIndex(index)}
                              key={index}
                              src={`/storage/${img}`}
                              className="cursor-pointer lazy-image mx-3 mx-xl-0 px-0 mb-xl-7" width={75} height={100} />
                          ))}
                        </Slider>
                      </div>
                      <div className="col-xl-10 ps-xl-8 pe-xl-0 order-0 order-xl-1">
                        <div id="vertical-slider-slides" className="slick-slider slick-slider-arrow-inside slick-slider-dots-inside slick-slider-dots-light g-0" data-slick-options="{&quot;arrows&quot;:false,&quot;asNavFor&quot;:&quot;#vertical-slider-thumb&quot;,&quot;dots&quot;:false,&quot;slidesToShow&quot;:1,&quot;vertical&quot;:true}">
                          <Image src={`/storage/${product.image[imageIndex]}`} width={540} className="h-auto lazy-image" />
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
                <div className="col-md-6 pt-md-0 pt-10">
                  <h1 className="mb-4 pb-2 fs-4">{product?.name}</h1>
                  <p className="d-flex align-items-center mb-6">
                    <span className="text-body-emphasis fw-bold" style={{ fontSize: '35px' }}>{(Number(product?.price) + Number(product?.variants.find(variant => variant?.color == selectedColor && variant?.size == selectedSize)?.sale_price)).toLocaleString()} đ</span>
                  </p>
                  {reviews?.length <= 0 ? '' : (
                    <div className="d-flex align-items-center fs-15px mb-6">
                      <p className="mb-0 fw-semibold text-body-emphasis">{calculateAverageStars()}</p>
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
                          <div className="filled-stars" style={{ width: `${(calculateAverageStars() / 5) * 100}%` }}>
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
                      <a className="border-start ps-6 text-body">{reviews?.length !== 0 ? `Total ${reviews?.length} Review${reviews?.length > 1 ? 's' : ''}` : ''}</a>
                    </div>
                  )}
                  <p className="fs-15px">{product?.short_description}</p>
                  <Form form={form} onFinish={async (value) => {
                    if (!userInfo) {
                      // Nếu người dùng chưa đăng nhập, hiển thị thông báo hoặc redirect
                      api.error({
                        message: 'Chưa đăng nhập',
                        description: 'Vui lòng đăng nhập để thêm sản phẩm vào giỏ hàng!',
                        duration: 1,
                      });
                      return; // Dừng lại không thực hiện thêm vào giỏ hàng
                    }
                    try {
                      let { data } = await axios.post('/api/cart/add', {
                        user_id: userInfo.id,
                        product_id: product.id,
                        quantity: value.quantity,
                        price: Number(product?.price) + Number(product?.variants.find(variant => variant?.color == selectedColor && variant?.size == selectedSize)?.sale_price),
                        color: selectedColor,
                        size: selectedSize
                      })
                      addToCartNotifi()
                      dispatch(setCart([...data]))
                    } catch (error) {
                      api.error({
                        message: 'Lỗi',
                        description: 'Lỗi khi thêm sản phẩm vào giỏ hàng!',
                        duration: 1
                      })
                    }
                  }}
                    initialValues={{ quantity: 1 }} className="pb-8">
                    {product?.variants.length > 0 ? (
                      <>
                        <div className="form-group product-color mb-7 mt-3">
                          <label className="mb-2 pb-4">
                            <span className="fw-semibold text-body-emphasis me-2 pe-4">Màu sắc:</span>
                            <span className='text-white'>{selectedColor?.charAt(0).toUpperCase() + selectedColor?.slice(1)}</span>
                          </label>
                          {uniqueColors?.find(color => color != 'default') ? (
                            <ul className="list-inline d-flex justify-content-start mb-0">
                              {uniqueColors?.map(color => {
                                return (
                                  <li key={color} className={`list-inline-item list-color-product p-3 ${color == selectedColor ? 'selected' : ''}`}>
                                    <span role='button' onClick={() => {
                                      setSelectedColor(color);
                                      form.setFieldValue('quantity', 1)
                                      form.setFields([{ name: 'quantity', errors: [] }])
                                      const sizesForColor = product?.variants.filter(item => item.color === color);
                                      if (sizesForColor.length > 0) {
                                        const minSize = Math.min(...sizesForColor.map(item => item.size));
                                        setSelectedSize(minSize);
                                        const currentVariant = sizesForColor.find(item => item.size === minSize);

                                        if (currentVariant) {
                                          setStock(currentVariant.stock);
                                        }
                                      }
                                    }} className="d-block color-item" style={{ backgroundColor: `#${color}` }} />
                                  </li>
                                )
                              })}
                            </ul>
                          ) : ''}
                        </div>
                        <div className="form-group shop-swatch mb-7 d-flex align-items-center">
                          <span className="fw-semibold text-body-emphasis me-7">Kích cỡ: </span>
                          <ul className="list-inline d-flex justify-content-start mb-0">
                            {product?.variants.filter(item => item.color == selectedColor).sort((a, b) => a.size - b.size).map(item => (
                              <li key={item.size} className="list-inline-item me-4 fw-semibold">
                                <input type="radio" id={`${item.size}`} name="radio" className="product-info-size d-none" checked={item.size == selectedSize} onChange={event => {
                                  form.setFieldValue('quantity', 1)
                                  form.setFields([{ name: 'quantity', errors: [] }])
                                  setSelectedSize(event.target.id)
                                }} />
                                <label htmlFor={`${item.size}`} className={`fs-14px p-4 d-block rounded text-decoration-none border text-${theme === 'dark' ? 'white' : 'black'}`} data-var="full size">{item.size}</label>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="form-group shop-swatch mb-7 d-flex align-items-center">
                          <span className="fw-semibold text-body-emphasis me-7">Sản phẩm còn trong kho: {product?.variants.find(variant => variant?.color == selectedColor && variant?.size == selectedSize)?.stock}</span>
                        </div>
                      </>
                    ) : ''}
                    <div style={{ display: 'flex', gap: '20px', flexDirection: 'column' }}>
                      <div style={{ flexDirection: 'row', display: 'flex', alignItems: 'start', height: '100px' }}>
                        <label className="text-body-emphasis fw-semibold fs-15px pt-5">Số lượng: </label>
                        <ConfigProvider
                          theme={{
                            components: {
                              InputNumber: {
                                activeBg: theme === 'dark' ? '#343a40' : '#f5f5f5',
                                colorBgContainer: theme === 'dark' ? '#343a40' : '#f5f5f5',
                                colorText: theme === 'dark' ? "white" : 'black',
                                handleBg: theme === 'dark' ? '#343a40' : '#f5f5f5',
                                inputFontSize: 17
                              },
                            },
                          }}
                        >
                          <Form.Item
                            layout='horizontal'
                            name="quantity"
                            style={{ margin: 0 }}
                          >
                            <InputNumber
                              className='w-50 border-0 px-6 py-4'
                              size='large'
                              controls={false}
                              onChange={(value) => {
                                // Cập nhật giá trị
                                if (value < 1) {
                                  form.setFields([{ name: 'quantity', errors: ['Số lượng tối thiểu là 1!'] }]);
                                } else if (value > stock) {
                                  // Thiết lập thông báo lỗi khi vượt quá giới hạn
                                  form.setFields([{ name: 'quantity', errors: [`Số lượng tối đa là ${stock}!`] }]);
                                  // Reset giá trị về max
                                  form.setFieldValue('quantity', stock);
                                } else {
                                  // Xóa lỗi nếu giá trị hợp lệ
                                  form.setFields([{ name: 'quantity', errors: [] }]);
                                  // Cập nhật giá trị nếu hợp lệ
                                  form.setFieldValue('quantity', value);
                                }
                              }}
                              addonBefore={<MinusOutlined role='button' onClick={() => {
                                const currentValue = form.getFieldValue('quantity');
                                if (currentValue > 1) {
                                  form.setFieldValue('quantity', currentValue - 1);
                                  form.setFields([{ name: 'quantity', errors: [] }]); // Clear errors 
                                } else {
                                  form.setFields([{ name: 'quantity', errors: [`Số lượng tối thiểu là 1!`] }]);
                                }
                              }} />}
                              addonAfter={<PlusOutlined role='button' onClick={() => {
                                const currentValue = form.getFieldValue('quantity');
                                if (currentValue < stock) {
                                  form.setFieldValue('quantity', currentValue + 1);
                                  form.setFields([{ name: 'quantity', errors: [] }]); // Clear errors 
                                } else {
                                  form.setFields([{ name: 'quantity', errors: [`Số lượng còn trong kho là ${stock}!`] }]); // Set error 
                                }
                              }} />}
                            />
                          </Form.Item>
                        </ConfigProvider>
                      </div>
                      <div className="col-sm-8">
                        <button type="submit" className="btn-hover-bg-primary btn-hover-border-primary btn btn-lg btn-dark w-100">
                          Thêm vào giỏ hàng
                        </button>
                      </div>
                    </div>
                  </Form>
                  {/* <div className="d-flex align-items-center flex-wrap">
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
                  </div> */}
                  <ul className="single-product-meta list-unstyled border-top pt-7 mt-7">
                    <li className="d-flex mb-4 pb-2 align-items-center">
                      <span className="text-body-emphasis fw-semibold fs-14px">Mã Sản Phẩm:</span>
                      <span className="ps-4">{product?.product_code}</span>
                    </li>
                    <li className="d-flex mb-4 pb-2 align-items-center">
                      <span className="text-body-emphasis fw-semibold fs-14px">Danh Mục:</span>
                      <span className="ps-4">{product?.category?.name}</span>
                    </li>
                    <li className="d-flex mb-4 pb-2 align-items-center">
                      <span className="text-body-emphasis fw-semibold fs-14px">Hãng:</span>
                      <span className="ps-4">{product?.brand?.name}</span>
                    </li>
                  </ul>
                  <div className="mt-13">
                    <div className="accordion accordion-flush" id="accordionFlushExample">
                      <div className="accordion-item pb-4">
                        <h2 className="accordion-header" id="flush-headingOne">
                          <a className=" text-decoration-none" href="#" data-bs-toggle="collapse" data-bs-target="#flush-collapseOne" aria-expanded="false" aria-controls="flush-collapseOne">
                            <span className="fs-4">Mô Tả Về Sản Phẩm</span>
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
            {sameCate?.length > 0 ? (
              <>
                <div className="border-top w-100 h-1px" />
                <section className="container container-xxl pt-15 pb-15 pt-lg-17 pb-lg-20">
                  <div className="text-center">
                    <h2 className="mb-12">Sản phẩm có cùng danh mục</h2>
                  </div>
                  <Slider
                    centerMode={true}
                    infinite={true}
                    {...productSlider}
                  >
                    {sameCate?.map(item => (
                      <div key={item.id} className="mb-6">
                        <div className="card card-product grid-2 bg-transparent border-0">
                          <figure className="card-img-top position-relative mb-7 overflow-hidden">
                            <span role='button' onClick={() => {
                              if (!dragging) {
                                setLoading(true)
                                nav(`/product/${item.id}`)
                              }
                            }} className="hover-zoom-in d-block" title="Shield Conditioner">
                              <img src={`/storage/${item.image[0]}`} className="img-fluid lazy-image w-100" alt="Shield Spray" style={{ width: '270px', height: '360px' }} />
                            </span>
                            {/* <div className="position-absolute d-flex z-index-2 product-actions  vertical"><a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm quick-view" href="#" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Quick View">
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
                            </div> */}
                            {/* <span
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
                              role='button' className="btn btn-add-to-cart btn-dark btn-hover-bg-primary btn-hover-border-primary position-absolute z-index-2 text-nowrap">
                              Add To Cart
                            </span> */}
                          </figure>
                          <div className="card-body text-center p-0">
                            <span className="d-flex align-items-center price text-body-emphasis fw-bold justify-content-center mb-3 fs-6">
                              <ins className="text-decoration-none">{Number(item.price).toLocaleString()} đ</ins></span>
                            <h4 className="product-title card-title text-primary-hover text-body-emphasis fs-15px fw-500 mb-3"><span role='button' onClick={() => {
                              if (!dragging) {
                                setLoading(true)
                                nav(`/product/${item.id}`)
                              }
                            }} className="text-decoration-none text-reset">{item.name}</span></h4>
                            {/* <div className="d-flex align-items-center fs-12px justify-content-center">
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
                            </div> */}
                          </div>
                        </div>
                      </div>
                    ))}
                  </Slider>
                </section>
              </>
            ) : ''}
            {sameBrand?.length > 0 ? (
              <>
                <div className="border-top w-100 h-1px" />
                <section className="container container-xxl pt-15 pb-15 pt-lg-17 pb-lg-20">
                  <div className="text-center">
                    <h2 className="mb-12">Sản phẩm có cùng hãng</h2>
                  </div>
                  <Slider
                    centerMode={true}
                    infinite={true}
                    {...productSlider}
                  >
                    {sameBrand?.map(item => (
                      <div key={item?.id} className="mb-6">
                        <div className="card card-product grid-2 bg-transparent border-0">
                          <figure className="card-img-top position-relative mb-7 overflow-hidden">
                            <span role='button' onClick={() => {
                              if (!dragging) {
                                setLoading(true)
                                nav(`/product/${item.id}`)
                              }
                            }} className="hover-zoom-in d-block" title="Shield Conditioner">
                              <img src={`/storage/${item?.image[0]}`} className="img-fluid lazy-image w-100" alt="Shield Spray" style={{ width: '270px', height: '360px' }} />
                            </span>
                            {/* <div className="position-absolute d-flex z-index-2 product-actions  vertical"><a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm quick-view" href="#" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Quick View">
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
                            </div> */}
                            {/* <span
                              onClick={async () => {
                                try {
                                  let { data } = await axios.post('/api/cart/add', {
                                    user_id: userInfo.id,
                                    product_id: item?.id,
                                    quantity: 1,
                                    price: item?.price,
                                    variant_id: 1
                                  })
                                  addToCartNotifi()
                                  dispatch(setCart([...data]))
                                } catch (error) {
                                  console.log(error)
                                }
                              }}
                              role='button' className="btn btn-add-to-cart btn-dark btn-hover-bg-primary btn-hover-border-primary position-absolute z-index-2 text-nowrap">
                              Add To Cart
                            </span> */}
                          </figure>
                          <div className="card-body text-center p-0">
                            <span className="d-flex align-items-center price text-body-emphasis fw-bold justify-content-center mb-3 fs-6">
                              <ins className="text-decoration-none">{Number(item.price).toLocaleString()} đ</ins></span>
                            <h4 className="product-title card-title text-primary-hover text-body-emphasis fs-15px fw-500 mb-3"><span role='button' className="text-decoration-none text-reset" onClick={() => {
                              if (!dragging) {
                                setLoading(true)
                                nav(`/product/${item.id}`)
                              }
                            }}>{item.name}</span></h4>
                            {/* <div className="d-flex align-items-center fs-12px justify-content-center">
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
                            </div> */}
                          </div>
                        </div>
                      </div>
                    ))}
                  </Slider>
                </section>
              </>
            ) : ''}
            <div className="border-top w-100 h-1px" />
            {reviews?.length <= 0 ? '' : (
              <section className="container container-xxl pt-15 pb-15 pt-lg-17 pb-lg-20">
                <div className="text-center">
                  <h2 className="mb-16 fs-3">Customer Reviews</h2>
                </div>
                <div className="row">
                  <div className=" col-xl-3 col-md-5">
                    <div className="position-sticky top-0 mb-md-0 mb-12">
                      <div className="card text-center border border-2 rounded product-review-info">
                        <div className="card-body px-4 py-10">
                          <h5 className="card-title fs-1 mb-6">{calculateAverageStars()}</h5>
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
                              <div className="filled-stars" style={{ width: `${(calculateAverageStars() / 5) * 100}%` }}>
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
                          <p className="card-text mb-5 mt-4">{reviews?.length} Review{reviews?.length > 1 ? "s" : ''}</p>
                          <div className="mb-8">
                            {Object.keys(starPercentages).map(star => (
                              <div key={star} className="d-flex align-items-center justify-content-center mb-5">
                                <p className="text-start m-0 review-star d-flex gap-2 align-items-center">
                                  <span>{star}</span>
                                  <svg className="icon star text-primary">
                                    <use href="#star" />
                                  </svg>
                                </p>
                                <div className="mx-5 d-block mw-160px mw-lg-120px mw-sm-60 w-100">
                                  <div className="progress" style={{ height: 6 }}>
                                    <div className="progress-bar" role="progressbar" style={{ width: `${starPercentages[star]}%` }} aria-valuenow={starPercentages[star]} aria-valuemin={0} aria-valuemax={100} />
                                  </div>
                                </div>
                                <p className="text-end m-0 review-percent">{starPercentages[star].toFixed(0)}%</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="ps-lg-12 ps-auto col-xl-9 col-md-7">
                    {/* <div className="product-filter-review">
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
                          <button className="btn btn-link text-secondary fs-15px px-7" type="submit"><i className="fa-solid fa-search" />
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
                </div> */}
                    {reviews?.length <= 0 ? "" : (
                      <div className=" mt-12">
                        <h3 className="fs-5">{reviews.length} Review{reviews.length > 1 ? 's' : ''}</h3>
                        {reviews.map(review => {
                          const targetDate = dayjs(review.created_at, 'DD/MM/YYYY HH:mm:ss');
                          const currentDate = dayjs();

                          const diffDays = currentDate.diff(targetDate, 'day');
                          const diffHours = currentDate.diff(targetDate, 'hour') % 24; // Lấy giờ trong ngày
                          const diffMinutes = currentDate.diff(targetDate, 'minute') % 60;

                          return (
                            <div key={review.id} className="border-bottom pb-7 pt-10">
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
                                    <div className="filled-stars" style={{ width: `${review.star * 2}0%` }}>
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
                                <span className="fs-14">{diffDays !== 0 ? `${diffDays} day${diffDays > 1 ? 's' : ''}` : diffHours !== 0 ? `${diffHours} hour${diffHours > 1 ? 's' : ''}` : `${diffMinutes} minute${diffMinutes > 1 ? 's' : ''}`} ago</span>
                              </div>
                              <div className="d-flex justify-content-start align-items-center mb-5">
                                <img src={`/storage/${review.user.avatar ? review.user.avatar : '../images/blank-avatar-photo-place-holder-600nw-1114445501.webp'}`} className="me-6 lazy-image rounded-circle" width={60} height={60} alt="Avatar" />
                                <div >
                                  <h5 className="mt-0 mb-4 fs-14px text-uppercase ls-1">{review.user.name}</h5>
                                </div>
                              </div>
                              <p className="mb-10 fs-6">{review.content}</p>
                              {/* <div className="d-flex justify-content-end align-items-center">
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
                        </div> */}
                            </div>
                          )
                        })}
                      </div>
                    )}

                    {/* <nav className="d-flex mt-13 pt-3 justify-content-center" aria-label="pagination">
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
                </nav> */}
                  </div>
                </div>
              </section>
            )}
          </>
        )}
      </div >
    </>
  );
};

export default ProductDetail;
