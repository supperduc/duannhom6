import {Input, notification, Skeleton} from 'antd';
import axios from 'axios';
import {useEffect, useState} from 'react';
import {useDispatch} from 'react-redux';
import {useNavigate, useSearchParams} from 'react-router-dom';
import AllProductSideBar from './AllProductSideBar';

function AllProduct() {
    const nav = useNavigate()
    const dispatch = useDispatch()
    const [search, setSearch] = useState('')
    const [searchParams, setSearchParams] = useSearchParams();
    const [api, contextHolder] = notification.useNotification({maxCount: 1})
    const [products, setProducts] = useState()
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [])

    const fetchProducts = async (searchParams, search) => {
        try {
            setLoading(true);
            const queryParams = [];
            if (search) queryParams.push(`key=${search}`);
            if (searchParams.get('category')) queryParams.push(`category_id=${searchParams.get('category')}`);
            if (searchParams.get('brand')) queryParams.push(`brand_id=${searchParams.get('brand')}`);
            if (searchParams.get('status')) queryParams.push(`status=${searchParams.get('status')}`);

            const queryString = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
            const {data} = await axios.get(`/api/products${queryString}`);
            const filteredProducts = data
                .map(product => {
                    // Lọc các variant có stock > 0
                    const filteredVariants = product.variants.filter(variant => variant.stock > 0);

                    // Nếu còn variant nào thì giữ lại sản phẩm, ngược lại ẩn sản phẩm
                    if (filteredVariants.length > 0) {
                        return {
                            ...product,
                            variants: filteredVariants
                        };
                    }
                    return null; // Trả về null nếu sản phẩm không còn variant nào
                })
                .filter(product => product !== null);

            setProducts(filteredProducts)
            setLoading(false)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        const timeout = setTimeout(() => {
            fetchProducts(searchParams, search);
        }, 300)

        return () => clearTimeout(timeout)
    }, [searchParams, search])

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
                                <li className="breadcrumb-item"><span role='button'
                                                                      onClick={() => nav('/')}>Trang chủ</span></li>
                                <li className="breadcrumb-item active" role='button' aria-current="page">Tất cả sản
                                    phẩm
                                </li>
                            </ol>
                        </nav>
                    </div>
                </div>
                <div className="text-center py-13">
                    <div className="container">
                        <h2 className="mb-0">Tất cả sản phẩm</h2>
                    </div>
                </div>
            </section>
            <section className="container container-xxl">
                <div className="tool-bar mb-11 align-items-center justify-content-between d-lg-flex">
                    <div className="tool-bar-left mb-6 mb-lg-0 fs-18px">Có tổng cộng <span
                        className="text-body-emphasis fw-semibold">{products?.length}</span>
                        {' '}sản phẩm phù hợp với bạn
                    </div>
                    <div className="tool-bar-right align-items-center d-flex ">
                        <ul className="list-unstyled d-flex align-items-center list-inline me-lg-7 me-0 mb-0 ">
                            <li className="list-inline-item me-7">
                                <a className="fs-32px text-body-emphasis-hovertext-body-emphasis cursor-pointer">
                                    <svg className="icon icon-squares-four">
                                        <use xlinkHref="#icon-squares-four"/>
                                    </svg>
                                </a>
                            </li>
                            {/* <li className="list-inline-item me-0">
                <a className="fs-32px text-body-emphasis-hover  text-muted" href="shop-layout-v5.html">
                  <svg className="icon icon-list">
                    <use xlinkHref="#icon-list" />
                  </svg>
                </a>
              </li> */}
                        </ul>
                        <ul className="list-unstyled d-flex align-items-center list-inline mb-0 ms-auto">
                            <li className="list-inline-item me-0">
                                <Input size='large' placeholder='Tìm kiếm theo tên sản phẩm'
                                       onChange={(event) => setSearch(event.target.value)}/>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>
            <div className="container container-xxl pb-16 pb-lg-18">
                <div className="row">
                    <div className="col-lg-9 order-lg-1">
                        {loading ? <Skeleton active/> : (
                            <div className="row gy-11">
                                {products?.map(product => (
                                    <div key={product?.id} className="col-sm-6  col-lg-4 col-xl-3">
                                        <div className="card card-product grid-2 bg-transparent border-0">
                                            <figure className="card-img-top position-relative mb-7 overflow-hidden">
                        <span role='button' onClick={() => nav(`/product/${product?.id}`)}
                              className="hover-zoom-in d-block" title="Shield Conditioner">
                          <img loading='lazy' src={`/storage/${product?.image[0]}`}
                               className="img-fluid lazy-image w-100" alt="Shield Conditioner" width={330}
                               height={440}/>
                        </span>
                                                {/* <div className="position-absolute d-flex z-index-2 product-actions  vertical"><a className="text-body-emphasis bg-body bg-dark-hover text-light-hover rounded-circle square product-action shadow-sm quick-view sm" href="#" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Quick View">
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
                        </div> */}
                                                {/* <span
                          role='button'
                          onClick={() => {
                            nav(``)
                          }}
                          className="btn btn-add-to-cart btn-dark btn-hover-bg-primary btn-hover-border-primary position-absolute z-index-2 text-nowrap btn-sm px-6 py-3 lh-2"
                        >
                          Show Detail
                        </span> */}
                                            </figure>
                                            <div className="card-body text-center p-0">
                        <span
                            className="d-flex align-items-center price text-body-emphasis fw-bold justify-content-center mb-3 fs-6">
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
                                                {/* <div className="d-flex align-items-center fs-12px justify-content-center">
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
                          </div>
                          <span className="reviews ms-4 pt-3 fs-14px">2947 reviews</span>
                        </div> */}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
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
                    <AllProductSideBar searchParams={searchParams} setSearchParams={setSearchParams}/>
                </div>
            </div>
        </>
    )
}

export default AllProduct
