import React from 'react'

function Header() {
    return (
        <header id="header" className="header header-sticky header-sticky-smart disable-transition-all z-index-5">
            <div className="topbar bg-section-10">
                <div className="container-xxl container">
                    <p className="mb-0 text-body-emphasis text-center p-4 fs-15px fw-bold ls-1 text-uppercase">
                        Free shipping on all U.S orders $50+
                    </p>
                </div>
            </div>
            <div className="header-above">
                <div className="container-xxl container d-none d-xl-block">
                    <div className="pt-8 d-flex">
                        <div className="icons-actions d-flex justify-content-start w-xl-50 fs-28px text-body-emphasis">
                            <form action="#" method="get" className="search-box-2 w-60">
                                <div className="position-relative">
                                    <input type="text" name="s" className="form-control form-control bg-transparent pe-12 lh-1 py-5" placeholder="Search product" />
                                    <button className="position-absolute pos-fixed-right-center bg-transparent border-0 px-0 fs-4 px-6 top-0 bottom-0 end-0 my-auto z-index-3 text-body-emphasis" type="submit">
                                        <svg className="icon fs-18px mt-n3">
                                            <use xlinkHref="#search" />
                                        </svg>
                                    </button>
                                </div>
                            </form>
                        </div>
                        <a href="index-2.html" className="navbar-brand px-8 py-4 mx-auto">
                            <img className="light-mode-img" src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/others/logo.png" width={179} height={26} alt="Glowing - Bootstrap 5 HTML Templates" />
                            <img className="dark-mode-img" src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/others/logo-white.png" width={179} height={26} alt="Glowing - Bootstrap 5 HTML Templates" /></a>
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
                                    <span className="badge bg-dark text-white position-absolute top-0 start-100 translate-middle mt-4 rounded-circle fs-13px p-0 square" style={{ squareSize: 18 }}>3</span>
                                </a>
                            </div>
                            <div className="px-5 d-none d-xl-inline-block">
                                <a className="position-relative lh-1 color-inherit text-decoration-none" href="#" data-bs-toggle="offcanvas" data-bs-target="#shoppingCart" aria-controls="shoppingCart" aria-expanded="false">
                                    <svg className="icon icon-star-light">
                                        <use xlinkHref="#icon-shopping-bag-open-light" />
                                    </svg>
                                    <span className="badge bg-dark text-white position-absolute top-0 start-100 translate-middle mt-4 rounded-circle fs-13px p-0 square" style={{ squareSize: 18 }}>3</span>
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
                                        <button type="button" className="dropdown-item d-flex align-items-center active" data-bs-theme-value="light" aria-pressed="true">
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
                                        <button type="button" className="dropdown-item d-flex align-items-center" data-bs-theme-value="dark" aria-pressed="false">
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
            <div className="sticky-area">
                <div className="main-header nav navbar bg-body navbar-light navbar-expand-xl py-6 py-xl-0">
                    <div className="container-xxl container">
                        <div className="d-flex d-xl-none w-100">
                            <div className="w-72px d-flex d-xl-none">
                                <button className="navbar-toggler align-self-center  border-0 shadow-none px-0 canvas-toggle p-4" type="button" data-bs-toggle="offcanvas" data-bs-target="#offCanvasNavBar" aria-controls="offCanvasNavBar" aria-expanded="false" aria-label="Toggle Navigation">
                                    <span className="fs-24 toggle-icon" />
                                </button>
                            </div>
                            <div className="d-flex mx-auto">
                                <a href="index-2.html" className="navbar-brand px-8 py-4 mx-auto">
                                    <img className="light-mode-img" src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/others/logo.png" width={179} height={26} alt="Glowing - Bootstrap 5 HTML Templates" />
                                    <img className="dark-mode-img" src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/others/logo-white.png" width={179} height={26} alt="Glowing - Bootstrap 5 HTML Templates" /></a>
                            </div>
                            <div className="icons-actions d-flex justify-content-end w-xl-50 fs-28px text-body-emphasis w-72px">
                                <div className="px-xl-5 d-inline-block">
                                    <a className="lh-1 color-inherit text-decoration-none" href="#" data-bs-toggle="offcanvas" data-bs-target="#searchModal" aria-controls="searchModal" aria-expanded="false">
                                        <svg className="icon icon-magnifying-glass-light">
                                            <use xlinkHref="#icon-magnifying-glass-light" />
                                        </svg>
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
                                            <button type="button" className="dropdown-item d-flex align-items-center active" data-bs-theme-value="light" aria-pressed="true">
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
                                            <button type="button" className="dropdown-item d-flex align-items-center" data-bs-theme-value="dark" aria-pressed="false">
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
                        <div className="w-100 d-none d-xl-flex align-items-center justify-content-center">
                            <ul className="navbar-nav">
                                <li className="nav-item transition-all-xl-1 py-xl-7 py-0 me-xxl-12 me-xl-10 dropdown dropdown-hover dropdown-fullwidth">
                                    <a className="nav-link d-flex justify-content-between position-relative py-xl-0 px-xl-0 fw-semibold ls-1 fs-6 fs-xl-15px text-body-emphasis dropdown-toggle" href="index.html" data-bs-toggle="dropdown" id="menu-item-home" aria-haspopup="true" aria-expanded="false">Home</a>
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
                                <li className="nav-item transition-all-xl-1 py-xl-7 py-0 me-xxl-12 me-xl-10 dropdown dropdown-hover dropdown-fullwidth position-static">
                                    <a className="nav-link d-flex justify-content-between position-relative py-xl-0 px-xl-0 fw-semibold ls-1 fs-6 fs-xl-15px text-body-emphasis dropdown-toggle" href="store.html" data-bs-toggle="dropdown" id="menu-item-shop" aria-haspopup="true" aria-expanded="false">Shop</a>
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
                                <li className="nav-item transition-all-xl-1 py-xl-7 py-0 me-xxl-12 me-xl-10 dropdown dropdown-hover">
                                    <a className="nav-link d-flex justify-content-between position-relative py-xl-0 px-xl-0 fw-semibold ls-1 fs-6 fs-xl-15px text-body-emphasis dropdown-toggle" href="#" data-bs-toggle="dropdown" id="menu-item-pages" aria-haspopup="true" aria-expanded="false">Pages</a>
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
                                <li className="nav-item transition-all-xl-1 py-xl-7 py-0 me-xxl-12 me-xl-10 dropdown dropdown-hover dropdown-fullwidth">
                                    <a className="nav-link d-flex justify-content-between position-relative py-xl-0 px-xl-0 fw-semibold ls-1 fs-6 fs-xl-15px text-body-emphasis dropdown-toggle" href="#" data-bs-toggle="dropdown" id="menu-item-blocks" aria-haspopup="true" aria-expanded="false">Blocks</a>
                                    <div className="dropdown-menu mega-menu start-0 py-6 " aria-labelledby="menu-item-blocks" style={{ width: 800 }}>
                                        <div className="megamenu-home container py-8 px-12">
                                            <div className="row">
                                                <div className="col">
                                                    <h6 className="fs-18px">Group 1</h6>
                                                    <ul className="list-unstyled">
                                                        <li>
                                                            <a href="blocks/blog.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Blog</span></a>
                                                        </li>
                                                        <li>
                                                            <a href="blocks/banner.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Banner</span></a>
                                                        </li>
                                                        <li>
                                                            <a href="blocks/call-to-action.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Call To Action</span></a>
                                                        </li>
                                                        <li>
                                                            <a href="blocks/hero.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Hero</span></a>
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div className="col">
                                                    <h6 className="fs-18px">Group 2</h6>
                                                    <ul className="list-unstyled">
                                                        <li>
                                                            <a href="blocks/products.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Products</span></a>
                                                        </li>
                                                        <li>
                                                            <a href="blocks/products-slide.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Products Slide</span></a>
                                                        </li>
                                                        <li>
                                                            <a href="blocks/product-tabs.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Product Tabs</span></a>
                                                        </li>
                                                        <li>
                                                            <a href="blocks/news-letter.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">News Letter</span></a>
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div className="col">
                                                    <h6 className="fs-18px">Group 3</h6>
                                                    <ul className="list-unstyled">
                                                        <li>
                                                            <a href="blocks/features.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Features</span></a>
                                                        </li>
                                                        <li>
                                                            <a href="blocks/info.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Info</span></a>
                                                        </li>
                                                        <li>
                                                            <a href="blocks/instagram.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Instagram</span></a>
                                                        </li>
                                                        <li>
                                                            <a href="blocks/video.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Video</span></a>
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div className="col">
                                                    <h6 className="fs-18px">Group 4</h6>
                                                    <ul className="list-unstyled">
                                                        <li>
                                                            <a href="blocks/team.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Team</span></a>
                                                        </li>
                                                        <li>
                                                            <a href="blocks/testimonials.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Testimonials</span></a>
                                                        </li>
                                                        <li>
                                                            <a href="blocks/header.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Header</span></a>
                                                        </li>
                                                        <li>
                                                            <a href="blocks/footer.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Footer</span></a>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li className="nav-item transition-all-xl-1 py-xl-7 py-0 me-xxl-12 me-xl-10 dropdown dropdown-hover dropdown-fullwidth">
                                    <a className="nav-link d-flex justify-content-between position-relative py-xl-0 px-xl-0 fw-semibold ls-1 fs-6 fs-xl-15px text-body-emphasis dropdown-toggle" href="#" data-bs-toggle="dropdown" id="menu-item-docs" aria-haspopup="true" aria-expanded="false">Docs</a>
                                    <div className="dropdown-menu mega-menu start-0 py-6 " aria-labelledby="menu-item-docs">
                                        <div className="menumega-docs px-8" style={{ minWidth: 250 }}>
                                            <a href="docs/usage/getting-started.html" className="d-flex text-decoration-none mb-4 mb-lg-0" title="Documentation">
                                                <div className="flex-shrink-0 fs-5 lh-1 text-muted pt-2">
                                                    <svg className="icon">
                                                        <use xlinkHref="#book" />
                                                    </svg>
                                                </div>
                                                <div className="flex-grow-1 ps-6">
                                                    <h6 className="mb-2">Documentation</h6>
                                                    <small>Kick-start customization</small>
                                                </div>
                                            </a>
                                            <hr className="dropdown-divider mx-n8" />
                                            <a href="docs/components/accordion.html" className="d-flex text-decoration-none mb-4 mb-lg-0" title="UI Kit">
                                                <div className="flex-shrink-0 fs-5 lh-1 text-muted pt-2">
                                                    <svg className="icon">
                                                        <use xlinkHref="#layer-group" />
                                                    </svg>
                                                </div>
                                                <div className="flex-grow-1 ps-6">
                                                    <h6 className="mb-2">UI Kit</h6>
                                                    <small>Flexible components</small>
                                                </div>
                                            </a>
                                            <hr className="dropdown-divider mx-n8" />
                                            <a href="docs/usage/changelog.html" className="d-flex text-decoration-none mb-4 mb-lg-0" title="Changelog">
                                                <div className="flex-shrink-0 fs-5 lh-1 text-muted pt-2">
                                                    <svg className="icon">
                                                        <use xlinkHref="#pen-to-square" />
                                                    </svg>
                                                </div>
                                                <div className="flex-grow-1 ps-6">
                                                    <h6 className="mb-2">Changelog</h6>
                                                    <small>Regular updates</small>
                                                </div>
                                            </a>
                                            <hr className="dropdown-divider mx-n8" />
                                            <a href="https://sp.g5plus.net/" className="d-flex text-decoration-none mb-4 mb-lg-0" title="Support" target="_blank">
                                                <div className="flex-shrink-0 fs-5 lh-1 text-muted pt-2">
                                                    <svg className="icon">
                                                        <use xlinkHref="#headset" />
                                                    </svg>
                                                </div>
                                                <div className="flex-grow-1 ps-6">
                                                    <h6 className="mb-2">Support</h6>
                                                    <small>https://sp.g5plus.net/</small>
                                                </div>
                                            </a>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </header >

    )
}

export default Header
