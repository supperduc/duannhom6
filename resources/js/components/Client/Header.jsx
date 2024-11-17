import { setCart } from '@/js/redux/cart';
import { toggleMode } from '@/js/redux/toggleTheme';
import { ConfigProvider, InputNumber, notification } from 'antd';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

function Header() {
    const nav = useNavigate()
    const themeMode = useSelector(state => state.toggleMode.theme)
    const cart = useSelector(state => state.cart.userCart)
    const dispatch = useDispatch()
    const [products, setProducts] = useState()

    const fetchProducts = async () => {
        try {
            const productIds = cart?.map(item => item.product_id);
            let { data } = await axios.post('/api/products/bulk', { ids: productIds });
            setProducts(data)
        } catch (error) {
            console.log(error)
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [cart])

    return (
        <>
            <header id="header" className="header header-sticky header-sticky-smart disable-transition-all z-index-5">
                <div className="sticky-area">
                    <div className="main-header nav navbar bg-body navbar-light navbar-expand-xl py-6 py-xl-0">
                        <div className="container-wide container flex-nowrap">
                            <div className="w-72px d-flex d-xl-none">
                                <button className="navbar-toggler align-self-center  border-0 shadow-none px-0 canvas-toggle p-4" type="button" data-bs-toggle="offcanvas" data-bs-target="#offCanvasNavBar" aria-controls="offCanvasNavBar" aria-expanded="false" aria-label="Toggle Navigation">
                                    <span className="fs-24 toggle-icon" />
                                </button>
                            </div>
                            <div className="d-none d-xl-flex w-xl-50">
                                <ul className="navbar-nav">
                                    <li className="nav-item transition-all-xl-1 py-11 me-xxl-12 me-xl-10 dropdown dropdown-hover dropdown-fullwidth">
                                        <a className="nav-link d-flex justify-content-between position-relative py-0 px-0 text-uppercase fw-semibold ls-1 fs-14px dropdown-toggle" href="index.html" data-bs-toggle="dropdown" id="menu-item-home" aria-haspopup="true" aria-expanded="false">Home</a>
                                        <div className="dropdown-menu mega-menu start-0 py-6 " aria-labelledby="menu-item-home" style={{ width: 320 }}>
                                            <div className="megamenu-home container py-8 px-12">
                                                <div className="row">
                                                    <div className="col">
                                                        <h6 className="fs-18px">Group 1</h6>
                                                        <ul className="list-unstyled">
                                                            <li>
                                                                <a href="home-01.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Home 01</span></a>
                                                            </li>
                                                            <li>
                                                                <a href="home-02.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Home 02</span></a>
                                                            </li>
                                                            <li>
                                                                <a href="home-03.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Home 03</span></a>
                                                            </li>
                                                            <li>
                                                                <a href="home-04.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Home 04</span></a>
                                                            </li>
                                                            <li>
                                                                <a href="home-05.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Home 05</span></a>
                                                            </li>
                                                            <li>
                                                                <a href="home-06.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Home 06</span></a>
                                                            </li>
                                                            <li>
                                                                <a href="home-07.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Home 07</span></a>
                                                            </li>
                                                            <li>
                                                                <a href="home-08.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Home 08</span></a>
                                                            </li>
                                                            <li>
                                                                <a href="home-09.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Home 09</span></a>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                    <div className="col">
                                                        <h6 className="fs-18px">Group 2</h6>
                                                        <ul className="list-unstyled">
                                                            <li>
                                                                <a href="home-10.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Home 10</span></a>
                                                            </li>
                                                            <li>
                                                                <a href="home-11.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Home 11</span></a>
                                                            </li>
                                                            <li>
                                                                <a href="home-12.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Home 12</span></a>
                                                            </li>
                                                            <li>
                                                                <a href="home-13.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Home 13</span></a>
                                                            </li>
                                                            <li>
                                                                <a href="home-14.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Home 14</span></a>
                                                            </li>
                                                            <li>
                                                                <a href="home-15.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Home 15</span></a>
                                                            </li>
                                                            <li>
                                                                <a href="home-16.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Home 16</span></a>
                                                            </li>
                                                            <li>
                                                                <a href="home-17.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Home 17</span></a>
                                                            </li>
                                                            <li>
                                                                <a href="home-18.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Home 18</span></a>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                    <li className="nav-item transition-all-xl-1 py-11 me-xxl-12 me-xl-10 dropdown dropdown-hover dropdown-fullwidth position-static">
                                        <a className="nav-link d-flex justify-content-between position-relative py-0 px-0 text-uppercase fw-semibold ls-1 fs-14px dropdown-toggle" href="store.html" data-bs-toggle="dropdown" id="menu-item-shop" aria-haspopup="true" aria-expanded="false">Shop</a>
                                        <div className="dropdown-menu mega-menu start-0 py-6  w-100" aria-labelledby="menu-item-shop">
                                            <div className="megamenu-shop container-wide py-8 px-12">
                                                <div className="row">
                                                    <div className="col">
                                                        <h6 className="fs-18px">Shop Pages</h6>
                                                        <ul className="list-unstyled mb-0">
                                                            <li>
                                                                <a href="shop/shop-layout-v1.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Shop Layout
                                                                    <sup>v1</sup></span></a>
                                                            </li>
                                                            <li>
                                                                <a href="shop/shop-layout-v2.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Shop Layout
                                                                    <sup>v2</sup></span></a>
                                                            </li>
                                                            <li>
                                                                <a href="shop/shop-layout-v3.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Shop Layout
                                                                    <sup>v3</sup></span></a>
                                                            </li>
                                                            <li>
                                                                <a href="shop/shop-layout-v4.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Shop Layout
                                                                    <sup>v4</sup></span></a>
                                                            </li>
                                                            <li>
                                                                <a href="shop/shop-layout-v5.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Shop Layout
                                                                    <sup>v5</sup></span></a>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                    <div className="col">
                                                        <h6 className="fs-18px">Product Pages</h6>
                                                        <ul className="list-unstyled mb-0">
                                                            <li>
                                                                <a href="shop/product-details-v1.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Product Detail
                                                                    <sup>v1</sup></span></a>
                                                            </li>
                                                            <li>
                                                                <a href="shop/product-details-v2.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Product Detail
                                                                    <sup>v2</sup></span></a>
                                                            </li>
                                                            <li>
                                                                <a href="shop/product-details-v3.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Product Detail
                                                                    <sup>v3</sup></span></a>
                                                            </li>
                                                            <li>
                                                                <a href="shop/product-details-v4.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Product Detail
                                                                    <sup>v4</sup></span></a>
                                                            </li>
                                                            <li>
                                                                <a href="shop/product-details-v5.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Product Detail
                                                                    <sup>v5</sup></span></a>
                                                            </li>
                                                            <li>
                                                                <a href="shop/product-details-v6.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Product Detail
                                                                    <sup>v6</sup></span></a>
                                                            </li>
                                                            <li>
                                                                <a href="shop/product-details-v7.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Product Detail
                                                                    <sup>v7</sup></span></a>
                                                            </li>
                                                            <li>
                                                                <a href="shop/product-details-v8.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Product Detail
                                                                    <sup>v8</sup></span></a>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                    <div className="col">
                                                        <h6 className="fs-18px">Product Types</h6>
                                                        <ul className="list-unstyled mb-0">
                                                            <li>
                                                                <a href="shop/product-simple.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Product Simple</span></a>
                                                            </li>
                                                            <li>
                                                                <a href="shop/product-variable.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Product Variable</span></a>
                                                            </li>
                                                            <li>
                                                                <a href="shop/product-time-limit.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Product Time
                                                                    Limit</span></a>
                                                            </li>
                                                            <li>
                                                                <a href="shop/product-grouped.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Product Grouped</span></a>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                    <div className="col">
                                                        <h6 className="fs-18px">Other Pages</h6>
                                                        <ul className="list-unstyled mb-0">
                                                            <li>
                                                                <a href="shop/shopping-cart.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Shopping Cart</span></a>
                                                            </li>
                                                            <li>
                                                                <a href="shop/compare.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Compare</span></a>
                                                            </li>
                                                            <li>
                                                                <a href="shop/wishlist.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Wishlist</span></a>
                                                            </li>
                                                            <li>
                                                                <a href="shop/checkout.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Checkout</span></a>
                                                            </li>
                                                            <li>
                                                                <a href="user-registration.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Register</span></a>
                                                            </li>
                                                            <li>
                                                                <a href="user-login.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Login</span></a>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                    <div className="col d-xxl-block d-none megamenu-shop-banner" data-bs-theme="light">
                                                        <div className="card border-0 mt-4">
                                                            <img src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/background/bg-mega-menu-shop.jpg" alt="bg mega menu" className="card-img" />
                                                            <div className="card-img-overlay d-flex flex-column mx-2 px-9 py-6">
                                                                <p className="text-body-emphasis ls-1 fw-semibold mb-4 mt-6 text-uppercase">
                                                                    new collection
                                                                </p>
                                                                <h3 className="fs-3">
                                                                    Special <br />
                                                                    Offer
                                                                </h3>
                                                                <div className="mt-auto">
                                                                    <a href="#" className="btn btn-white">Shop Sale</a>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                    <li className="nav-item transition-all-xl-1 py-11 me-xxl-12 me-xl-10 dropdown dropdown-hover">
                                        <a className="nav-link d-flex justify-content-between position-relative py-0 px-0 text-uppercase fw-semibold ls-1 fs-14px dropdown-toggle" href="#" data-bs-toggle="dropdown" id="menu-item-pages" aria-haspopup="true" aria-expanded="false">Pages</a>
                                        <ul className="dropdown-menu py-6" aria-labelledby="menu-item-pages">
                                            <li className="dropend dropdown-hover" aria-haspopup="true" aria-expanded="false">
                                                <a className="dropdown-item pe-6 dropdown-toggle d-flex justify-content-between border-hover" href="#" data-bs-toggle="dropdown" id="menu-item-blog">
                                                    <span className="border-hover-target">
                                                        Blog
                                                    </span>
                                                </a>
                                                <ul className="dropdown-menu py-6" aria-labelledby="menu-item-blog" data-bs-popper="none">
                                                    <li>
                                                        <a className="dropdown-item border-hover" href="blog/grid.html">
                                                            <span className="border-hover-target">Blog Grid</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item border-hover" href="blog/grid-sidebar.html">
                                                            <span className="border-hover-target">Blog Grid Sidebar</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item border-hover" href="blog/masonry.html">
                                                            <span className="border-hover-target">Blog Masonry</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item border-hover" href="blog/list.html">
                                                            <span className="border-hover-target">Blog List</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item border-hover" href="blog/classic.html">
                                                            <span className="border-hover-target">Blog Classic</span>
                                                        </a>
                                                    </li>
                                                    <li className="dropdown-divider" />
                                                    <li>
                                                        <a className="dropdown-item border-hover" href="blog/details-01.html">
                                                            <span className="border-hover-target">Blog Details 01</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item border-hover" href="blog/details-02.html">
                                                            <span className="border-hover-target">Blog Details 02</span>
                                                        </a>
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="dropdown-divider" />
                                            <li className="dropend dropdown-hover" aria-haspopup="true" aria-expanded="false">
                                                <a className="dropdown-item pe-6 dropdown-toggle d-flex justify-content-between border-hover" href="#" data-bs-toggle="dropdown" id="menu-item-about-us">
                                                    <span className="border-hover-target">
                                                        About Us
                                                    </span>
                                                </a>
                                                <ul className="dropdown-menu py-6" aria-labelledby="menu-item-about-us" data-bs-popper="none">
                                                    <li>
                                                        <a className="dropdown-item border-hover" href="about-us-01.html">
                                                            <span className="border-hover-target">About Us 01</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item border-hover" href="about-us-02.html">
                                                            <span className="border-hover-target">About Us 02</span>
                                                        </a>
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="dropend dropdown-hover" aria-haspopup="true" aria-expanded="false">
                                                <a className="dropdown-item pe-6 dropdown-toggle d-flex justify-content-between border-hover" href="#" data-bs-toggle="dropdown" id="menu-item-contact-us">
                                                    <span className="border-hover-target">
                                                        Contact us
                                                    </span>
                                                </a>
                                                <ul className="dropdown-menu py-6" aria-labelledby="menu-item-contact-us" data-bs-popper="none">
                                                    <li>
                                                        <a className="dropdown-item border-hover" href="contact-us-01.html">
                                                            <span className="border-hover-target">Contact Us 01</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item border-hover" href="contact-us-02.html">
                                                            <span className="border-hover-target">Contact Us 02</span>
                                                        </a>
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="dropend dropdown-hover" aria-haspopup="true" aria-expanded="false">
                                                <a className="dropdown-item pe-6 dropdown-toggle d-flex justify-content-between border-hover" href="dashboard/dashboard.html" data-bs-toggle="dropdown" id="menu-item-dashboard">
                                                    <span className="border-hover-target">
                                                        Dashboard
                                                    </span>
                                                </a>
                                                <ul className="dropdown-menu py-6" aria-labelledby="menu-item-dashboard" data-bs-popper="none">
                                                    <li>
                                                        <a className="dropdown-item border-hover" href="dashboard/dashboard.html">
                                                            <span className="border-hover-target">Dashboard</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item border-hover" href="dashboard/product-grid.html">
                                                            <span className="border-hover-target">Products</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item border-hover" href="dashboard/order-list.html">
                                                            <span className="border-hover-target">Orders</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item border-hover" href="dashboard/sellers-cards.html">
                                                            <span className="border-hover-target">Sellers</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item border-hover" href="dashboard/add-product-1.html">
                                                            <span className="border-hover-target">Add Product</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item border-hover" href="dashboard/transactions-1.html">
                                                            <span className="border-hover-target">Transaction</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item border-hover" href="dashboard/reviews.html">
                                                            <span className="border-hover-target">Reviews</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item border-hover" href="dashboard/brands.html">
                                                            <span className="border-hover-target">Brands</span>
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a className="dropdown-item border-hover" href="dashboard/profile-settings.html">
                                                            <span className="border-hover-target">Settings</span>
                                                        </a>
                                                    </li>
                                                </ul>
                                            </li>
                                            <li>
                                                <a className="dropdown-item pe-6 border-hover" href="faqs.html">
                                                    <span className="border-hover-target">
                                                        FAQs
                                                    </span>
                                                </a>
                                            </li>
                                            <li>
                                                <a className="dropdown-item pe-6 border-hover" href="find-a-store.html">
                                                    <span className="border-hover-target">
                                                        Store
                                                    </span>
                                                </a>
                                            </li>
                                            <li>
                                                <a className="dropdown-item pe-6 border-hover" href="404.html">
                                                    <span className="border-hover-target">
                                                        404
                                                    </span>
                                                </a>
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                            </div>
                            <span role='button' onClick={() => nav('/')} className="navbar-brand px-8 py-4 mx-auto">
                                <img className="light-mode-img" src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/others/logo.png" width={179} height={26} alt="Glowing - Bootstrap 5 HTML Templates" />
                                <img className="dark-mode-img" src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/others/logo-white.png" width={179} height={26} alt="Glowing - Bootstrap 5 HTML Templates" /></span>
                            <div className="icons-actions d-flex justify-content-end w-xl-50 fs-28px text-body-emphasis">
                                <div className="px-5 d-none d-xl-inline-block">
                                    <a className="lh-1 color-inherit text-decoration-none" href="#" data-bs-toggle="modal" data-bs-target="#signInModal">
                                        <svg className="icon icon-user-light">
                                            <use xlinkHref="#icon-user-light" />
                                        </svg>
                                    </a>
                                </div>
                                <div className="px-5 d-none d-xl-inline-block">
                                    <a className="position-relative lh-1 color-inherit text-decoration-none" href="shop/wishlist.html">
                                        <svg className="icon icon-star-light">
                                            <use xlinkHref="#icon-star-light" />
                                        </svg>
                                        <span className="badge bg-dark text-white position-absolute top-0 start-100 translate-middle mt-4 rounded-circle fs-13px p-0 square" style={{ width: 18, height: 18 }}>3</span>
                                    </a>
                                </div>
                                <div className="px-5 d-none d-xl-inline-block">
                                    <a className="position-relative lh-1 color-inherit text-decoration-none" href="#" data-bs-toggle="offcanvas" data-bs-target="#shoppingCart" aria-controls="shoppingCart" aria-expanded="false">
                                        <svg className="icon icon-star-light">
                                            <use xlinkHref="#icon-shopping-bag-open-light" />
                                        </svg>
                                        <span className="badge bg-dark text-white position-absolute top-0 start-100 translate-middle mt-4 rounded-circle fs-13px p-0 square" style={{ width: 18, height: 18 }}>{cart?.length}</span>
                                    </a>
                                </div>
                                <div className="color-modes position-relative ps-5">
                                    <a className="bd-theme btn btn-link nav-link dropdown-toggle d-inline-flex align-items-center justify-content-center text-primary p-0 position-relative rounded-circle" href="#" aria-expanded="true" data-bs-toggle="dropdown" data-bs-display="static" aria-label="Toggle theme (light)">
                                        <svg className="bi my-1 theme-icon-active">
                                            <use href="#sun-fill" />
                                        </svg>
                                    </a>
                                    <ul className="dropdown-menu dropdown-menu-end fs-14px" data-bs-popper="static">
                                        <li>
                                            <button onClick={() => dispatch(toggleMode('light'))} type="button" className="dropdown-item d-flex align-items-center active" data-bs-theme-value="light" aria-pressed="true">
                                                <svg className="bi me-4 opacity-50 theme-icon">
                                                    <use href="#sun-fill" />
                                                </svg>
                                                Light
                                                <svg className="bi ms-auto d-none">
                                                    <use href="#check2" />
                                                </svg>
                                            </button>
                                        </li>
                                        <li>
                                            <button onClick={() => dispatch(toggleMode('dark'))} type="button" className="dropdown-item d-flex align-items-center" data-bs-theme-value="dark" aria-pressed="false">
                                                <svg className="bi me-4 opacity-50 theme-icon">
                                                    <use href="#moon-stars-fill" />
                                                </svg>
                                                Dark
                                                <svg className="bi ms-auto d-none">
                                                    <use href="#check2" />
                                                </svg>
                                            </button>
                                        </li>
                                        <li>
                                            <button type="button" className="dropdown-item d-flex align-items-center" data-bs-theme-value="auto" aria-pressed="false">
                                                <svg className="bi me-4 opacity-50 theme-icon">
                                                    <use href="#circle-half" />
                                                </svg>
                                                Auto
                                                <svg className="bi ms-auto d-none">
                                                    <use href="#check2" />
                                                </svg>
                                            </button>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div >
            </header >

            <div id="shoppingCart" data-bs-scroll="false" className="offcanvas offcanvas-end">
                <div className="offcanvas-header fs-4">
                    <h4 className="offcanvas-title fw-semibold">Shopping Bag</h4>
                    <button id='btnCloseCart' type="button" className="btn-close btn-close-bg-none" data-bs-dismiss="offcanvas" aria-label="Close">
                        <i className="fa-solid fa-times"></i>
                    </button>
                </div>
                <div className="offcanvas-body pt-0 mb-2 mb-xl-0">
                    <form className="table-responsive-md shopping-cart pb-8 pb-lg-10">
                        <table className="table table-borderless">
                            <tbody>
                                {cart?.map(item => {
                                    let product = products?.find(e => e.id == item?.product_id)
                                    return (
                                        <tr key={item.id} className="position-relative">
                                            <td className="align-middle text-center">
                                                <span role='button' onClick={async () => {
                                                    try {
                                                        let res = await axios.delete(`/api/cart/delete/${item.id}`);
                                                        if (res.status === 200) {
                                                            dispatch(setCart([...cart.filter(e => e.id != item.id)]))
                                                        }
                                                    } catch (error) {
                                                        console.log(error)
                                                    }
                                                }} className="d-block clear-product">
                                                    <i className="fa-solid fa-times"></i>
                                                </span>
                                            </td>
                                            <td className="shop-product">
                                                <div className="d-flex align-items-center">
                                                    <div className="me-6">
                                                        <img src={`/storage/${product?.image[0]}`} width="60" height="80"
                                                            alt={product?.name} />
                                                    </div>
                                                    <div className='d-flex flex-column'>
                                                        <p className="card-text mb-1">
                                                            <span className="fs-12px fw-bold text-body-emphasis">{Number(item.price).toLocaleString()} đ</span>
                                                        </p>
                                                        <div className='text-truncate-2line'>
                                                            <p className="fw-500 fs-12px text-body-emphasis" style={{ maxWidth: 150, maxHeight: 60, margin: 0 }}>{product?.name}</p>
                                                        </div>
                                                        <div className='fs-12px'>
                                                            Size: {item?.size} {item.color != null ? (`Color: ${item.color != null ? item?.color.charAt(0).toUpperCase() + item?.color.slice(1) : ''}`) : ''}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="align-middle p-0">
                                                <div className="input-group position-relative shop-quantity">
                                                    <ConfigProvider
                                                        theme={{
                                                            components: {
                                                                InputNumber: {
                                                                    activeBg: themeMode === 'dark' ? '#343a40' : '#f5f5f5',
                                                                    colorBgContainer: themeMode === 'dark' ? '#343a40' : '#f5f5f5',
                                                                    colorText: themeMode === 'dark' ? "white" : 'black',
                                                                    handleBg: themeMode === 'dark' ? '#343a40' : '#f5f5f5',
                                                                },
                                                            },
                                                        }}
                                                    >
                                                        <InputNumber
                                                            className='border-0'
                                                            size='large'
                                                            max={product?.variants.find(variant => variant.color === item.color && variant.size === item.size)?.stock || 0}
                                                            min={1}
                                                            value={item.quantity}
                                                            onChange={async (value) => {
                                                                try {
                                                                    const variant = product?.variants.find(variant => variant.color === item.color && variant.size === item.size);
                                                                    if (variant) {
                                                                        if (value <= variant.stock) {
                                                                            let { data } = await axios.put(`/api/cart/edit/${item.id}`, {
                                                                                user_id: 13,
                                                                                product_id: product.id,
                                                                                quantity: value,
                                                                                price: Number(product.price) + Number(variant.sale_price),
                                                                                variant_id: variant.id
                                                                            });
                                                                            dispatch(setCart([...data]));
                                                                        } else {
                                                                            notification.error({
                                                                                message: 'Thông báo',
                                                                                description: `Bạn đã đạt tối đa số lượng của sản phẩm: ${variant.stock}`,
                                                                            });
                                                                        }
                                                                    } else {
                                                                        notification.error({
                                                                            message: 'Thông báo',
                                                                            description: 'Không tìm thấy variant với màu và kích thước này.',
                                                                        });
                                                                    }
                                                                } catch (error) {
                                                                    console.log(error);
                                                                }
                                                            }}
                                                        />
                                                    </ConfigProvider>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </form>
                </div>
                <div className="offcanvas-footer flex-wrap">
                    <div className="d-flex align-items-center justify-content-between w-100 mb-5">
                        <span className="text-body-emphasis">Total price:</span>
                        <span className="cart-total fw-bold text-body-emphasis">{cart?.reduce((total, item) => {
                            return total += Number(item?.total_price)
                        }, 0).toLocaleString()} đ</span>
                    </div>
                    {cart?.length != 0 ? (
                        <>
                            <span href="https://templates.g5plus.net/shop/checkout.html" className="btn btn-dark w-100 mb-7"
                                title="Check Out" onClick={() => {
                                    nav('/checkout')
                                    document.getElementById('btnCloseCart').click()
                                }}>Check Out</span>
                            <span role='button' onClick={() => {
                                nav('/cart')
                                document.getElementById('btnCloseCart').click()
                            }} className="btn btn-outline-dark w-100"
                                title="View shopping cart">View shopping cart</span>
                        </>
                    ) : ''}
                </div>
            </div>
        </>
    )
}

export default Header
