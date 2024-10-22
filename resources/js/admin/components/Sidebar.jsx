import React from 'react'
import logo from '@/images/others/logo.png'
import logoWhite from '@/images/others/logo-white.png'

function Sidebar() {
    return (
        <div className="db-sidebar bg-body">
            <aside className="navbar navbar-expand-xl navbar-light d-block px-0 header-sticky dashboard-nav py-0">
                <div className="sticky-area border-right">
                    <div className="d-flex px-6 px-xl-10 w-100 border-bottom py-7 justify-content-between">
                        <a href="../index-2.html" className="navbar-brand py-4">
                            <img className="light-mode-img" src={logo} width="179"
                                height="26" alt="Glowing - Bootstrap 5 HTML Templates" />
                            <img className="dark-mode-img" src={logoWhite} width="179"
                                height="26" alt="Glowing - Bootstrap 5 HTML Templates" /></a>
                        <div className="ml-auto d-flex align-items-center ">
                            <div className="d-flex align-items-center d-xl-none">
                                <div className="color-modes position-relative px-4">
                                    <a className="bd-theme btn btn-link nav-link dropdown-toggle d-inline-flex align-items-center justify-content-center text-primary p-0 position-relative rounded-circle"
                                        href="#" aria-expanded="true" data-bs-toggle="dropdown"
                                        data-bs-display="static" aria-label="Toggle theme (light)">
                                        <svg className="bi my-1 theme-icon-active">
                                            <use href="#sun-fill"></use>
                                        </svg>
                                    </a>
                                    <ul className="dropdown-menu dropdown-menu-end fs-14px" data-bs-popper="static">
                                        <li>
                                            <button type="button"
                                                className="dropdown-item d-flex align-items-center active"
                                                data-bs-theme-value="light" aria-pressed="true">
                                                <svg className="bi me-4 opacity-50 theme-icon">
                                                    <use href="#sun-fill"></use>
                                                </svg>
                                                Light
                                                <svg className="bi ms-auto d-none">
                                                    <use href="#check2"></use>
                                                </svg>
                                            </button>
                                        </li>
                                        <li>
                                            <button type="button" className="dropdown-item d-flex align-items-center"
                                                data-bs-theme-value="dark" aria-pressed="false">
                                                <svg className="bi me-4 opacity-50 theme-icon">
                                                    <use href="#moon-stars-fill"></use>
                                                </svg>
                                                Dark
                                                <svg className="bi ms-auto d-none">
                                                    <use href="#check2"></use>
                                                </svg>
                                            </button>
                                        </li>
                                        <li>
                                            <button type="button" className="dropdown-item d-flex align-items-center"
                                                data-bs-theme-value="auto" aria-pressed="false">
                                                <svg className="bi me-4 opacity-50 theme-icon">
                                                    <use href="#circle-half"></use>
                                                </svg>
                                                Auto
                                                <svg className="bi ms-auto d-none">
                                                    <use href="#check2"></use>
                                                </svg>
                                            </button>
                                        </li>
                                    </ul>
                                </div>
                                <div className="dropdown no-caret py-4 px-3 d-flex align-items-center notice me-6">
                                    <a href="#"
                                        className="dropdown-toggle text-body-emphasis fs-5 fw-500 lh-1 position-relative"
                                        data-bs-toggle="dropdown">
                                        <i className="far fa-bell"></i>
                                        <span
                                            className="badge bg-primary rounded-pill position-absolute fw-bold fs-13px bottom-100 start-100 translate-middle-x">1</span>
                                    </a>
                                    <div className="dropdown-menu dropdown-menu-end">
                                        <a className="dropdown-item" href="#">Action</a>
                                        <a className="dropdown-item" href="#">Another action</a>
                                        <a className="dropdown-item" href="#">Something else here</a>
                                    </div>
                                </div>
                            </div>
                            <button className="navbar-toggler border-0 px-0" type="button" data-bs-toggle="collapse"
                                data-bs-target="#primaryMenuSidebar" aria-controls="primaryMenuSidebar"
                                aria-expanded="false" aria-label="Toggle navigation">
                                <span className="navbar-toggler-icon"></span>
                            </button>
                        </div>
                    </div>
                    <div className="collapse navbar-collapse bg-body position-relative z-index-5"
                        id="primaryMenuSidebar">
                        <form className="d-block d-xl-none pt-8 px-6">
                            <div className="input-group position-relative bg-body-tertiary">
                                <input type="text" className="form-control border-0 bg-transparent pl-4 shadow-none"
                                    placeholder="Search Item" />
                                <div className="input-group-append fs-14px px-6 border-start border-2x ">
                                    <button className="bg-transparent border-0 outline-none py-5">
                                        <i className="far fa-search"></i>
                                    </button>
                                </div>
                            </div>
                        </form>
                        <ul className="list-group list-group-flush list-group-no-border w-100 p-6">
                            <li className="list-group-item px-0 py-0 sidebar-item mb-3 border-0">
                                <a href="dashboard.html"
                                    className="text-heading text-decoration-none lh-1 sidebar-link py-5 px-6 d-flex align-items-center"
                                    title="Dashboard">
                                    <span className="sidebar-item-icon w-40px d-inline-block text-muted">
                                        <i className="fas fa-home-lg-alt"></i>
                                    </span>
                                    <span className="sidebar-item-text fs-14px fw-semibold">Dashboard</span>
                                </a>
                            </li>
                            <li className="list-group-item px-0 py-0 sidebar-item mb-3 has-children border-0">
                                <a href="#product"
                                    className="text-heading text-decoration-none lh-1 d-flex sidebar-link align-items-center py-5 px-6 position-relative"
                                    data-bs-toggle="collapse" aria-expanded="false" title="Products">
                                    <span className="sidebar-item-icon d-inline-block w-40px text-muted">
                                        <i className="fas fa-shopping-bag"></i>
                                    </span>
                                    <span className="sidebar-item-text fs-14px fw-semibold">Products</span>
                                    <span className="position-absolute top-50 end-5 translate-middle-y"><i
                                        className="far fa-angle-down"></i></span>
                                </a>
                                <div className="collapse menu-collapse" id="product">
                                    <ul className="sub-menu list-unstyled">
                                        <li className="sidebar-item">
                                            <a className="sidebar-link pe-5 ps-8 py-5 lh-1 text-decoration-none fs-14px fw-semibold"
                                                href="product-list.html" title="Product List">Product List</a>
                                        </li>
                                        <li className="sidebar-item">
                                            <a className="sidebar-link pe-5 ps-8 py-5 lh-1 text-decoration-none fs-14px fw-semibold"
                                                href="product-grid.html" title="Product Grid">Product Grid</a>
                                        </li>
                                        <li className="sidebar-item">
                                            <a className="sidebar-link pe-5 ps-8 py-5 lh-1 text-decoration-none fs-14px fw-semibold"
                                                href="product-grid-02.html" title="Product Grid 2">Product Grid
                                                2</a>
                                        </li>
                                        <li className="sidebar-item">
                                            <a className="sidebar-link pe-5 ps-8 py-5 lh-1 text-decoration-none fs-14px fw-semibold"
                                                href="product-categories.html" title="Categoried">Categoried</a>
                                        </li>
                                    </ul>
                                </div>
                            </li>
                            <li className="list-group-item px-0 py-0 sidebar-item mb-3 has-children border-0">
                                <a href="#order"
                                    className="text-heading text-decoration-none lh-1 d-flex sidebar-link align-items-center py-5 px-6 position-relative"
                                    data-bs-toggle="collapse" aria-expanded="false" title="Order">
                                    <span className="sidebar-item-icon d-inline-block w-40px text-muted">
                                        <i className="fas fa-shopping-cart"></i>
                                    </span>
                                    <span className="sidebar-item-text fs-14px fw-semibold">Order</span>
                                    <span className="position-absolute top-50 end-5 translate-middle-y"><i
                                        className="far fa-angle-down"></i></span>
                                </a>
                                <div className="collapse menu-collapse" id="order">
                                    <ul className="sub-menu list-unstyled">
                                        <li className="sidebar-item">
                                            <a className="sidebar-link pe-5 ps-8 py-5 lh-1 text-decoration-none fs-14px fw-semibold"
                                                href="order-list.html" title="Order List 1">Order List 1</a>
                                        </li>
                                        <li className="sidebar-item">
                                            <a className="sidebar-link pe-5 ps-8 py-5 lh-1 text-decoration-none fs-14px fw-semibold"
                                                href="order-list-2.html" title="Order List 2">Order List 2</a>
                                        </li>
                                        <li className="sidebar-item">
                                            <a className="sidebar-link pe-5 ps-8 py-5 lh-1 text-decoration-none fs-14px fw-semibold"
                                                href="order-detail.html" title="Order detail">Order detail</a>
                                        </li>
                                    </ul>
                                </div>
                            </li>
                            <li className="list-group-item px-0 py-0 sidebar-item mb-3 has-children border-0">
                                <a href="#sellers"
                                    className="text-heading text-decoration-none lh-1 d-flex sidebar-link align-items-center py-5 px-6 position-relative"
                                    data-bs-toggle="collapse" aria-expanded="false" title="Sellers">
                                    <span className="sidebar-item-icon d-inline-block w-40px text-muted">
                                        <i className="fas fa-users"></i>
                                    </span>
                                    <span className="sidebar-item-text fs-14px fw-semibold">Sellers</span>
                                    <span className="position-absolute top-50 end-5 translate-middle-y"><i
                                        className="far fa-angle-down"></i></span>
                                </a>
                                <div className="collapse menu-collapse" id="sellers">
                                    <ul className="sub-menu list-unstyled">
                                        <li className="sidebar-item">
                                            <a className="sidebar-link pe-5 ps-8 py-5 lh-1 text-decoration-none fs-14px fw-semibold"
                                                href="sellers-cards.html" title="Sellers Cards">Sellers Cards</a>
                                        </li>
                                        <li className="sidebar-item">
                                            <a className="sidebar-link pe-5 ps-8 py-5 lh-1 text-decoration-none fs-14px fw-semibold"
                                                href="sellers-list.html" title="Sellers List">Sellers List</a>
                                        </li>
                                        <li className="sidebar-item">
                                            <a className="sidebar-link pe-5 ps-8 py-5 lh-1 text-decoration-none fs-14px fw-semibold"
                                                href="sellers-profile.html" title="Sellers Profile">Sellers
                                                Profile</a>
                                        </li>
                                    </ul>
                                </div>
                            </li>
                            <li className="list-group-item px-0 py-0 sidebar-item mb-3 has-children border-0">
                                <a href="#add_product"
                                    className="text-heading text-decoration-none lh-1 d-flex sidebar-link align-items-center py-5 px-6 position-relative"
                                    data-bs-toggle="collapse" aria-expanded="false" title="Add Product">
                                    <span className="sidebar-item-icon d-inline-block w-40px text-muted">
                                        <i className="fas fa-plus-square"></i>
                                    </span>
                                    <span className="sidebar-item-text fs-14px fw-semibold">Add Product</span>
                                    <span className="position-absolute top-50 end-5 translate-middle-y"><i
                                        className="far fa-angle-down"></i></span>
                                </a>
                                <div className="collapse menu-collapse" id="add_product">
                                    <ul className="sub-menu list-unstyled">
                                        <li className="sidebar-item">
                                            <a className="sidebar-link pe-5 ps-8 py-5 lh-1 text-decoration-none fs-14px fw-semibold"
                                                href="add-product-1.html" title="Add Product 1">Add Product 1</a>
                                        </li>
                                        <li className="sidebar-item">
                                            <a className="sidebar-link pe-5 ps-8 py-5 lh-1 text-decoration-none fs-14px fw-semibold"
                                                href="add-product-2.html" title="Add Product 2">Add Product 2</a>
                                        </li>
                                        <li className="sidebar-item">
                                            <a className="sidebar-link pe-5 ps-8 py-5 lh-1 text-decoration-none fs-14px fw-semibold"
                                                href="add-product-3.html" title="Add Product 3">Add Product 3</a>
                                        </li>
                                        <li className="sidebar-item">
                                            <a className="sidebar-link pe-5 ps-8 py-5 lh-1 text-decoration-none fs-14px fw-semibold"
                                                href="add-product-4.html" title="Add Product 4">Add Product 4</a>
                                        </li>
                                    </ul>
                                </div>
                            </li>
                            <li className="list-group-item px-0 py-0 sidebar-item mb-3 has-children border-0">
                                <a href="#transaction"
                                    className="text-heading text-decoration-none lh-1 d-flex sidebar-link align-items-center py-5 px-6 position-relative"
                                    data-bs-toggle="collapse" aria-expanded="false" title="Transactions">
                                    <span className="sidebar-item-icon d-inline-block w-40px text-muted">
                                        <i className="fas fa-circle-dollar-to-slot"></i>
                                    </span>
                                    <span className="sidebar-item-text fs-14px fw-semibold">Transactions</span>
                                    <span className="position-absolute top-50 end-5 translate-middle-y"><i
                                        className="far fa-angle-down"></i></span>
                                </a>
                                <div className="collapse menu-collapse" id="transaction">
                                    <ul className="sub-menu list-unstyled">
                                        <li className="sidebar-item">
                                            <a className="sidebar-link pe-5 ps-8 py-5 lh-1 text-decoration-none fs-14px fw-semibold"
                                                href="transactions-1.html" title="Transactions 1">Transactions 1</a>
                                        </li>
                                        <li className="sidebar-item">
                                            <a className="sidebar-link pe-5 ps-8 py-5 lh-1 text-decoration-none fs-14px fw-semibold"
                                                href="transactions-2.html" title="Transactions 2">Transactions 2</a>
                                        </li>
                                    </ul>
                                </div>
                            </li>
                            <li className="list-group-item px-0 py-0 sidebar-item mb-3 has-children border-0">
                                <a href="#account"
                                    className="text-heading text-decoration-none lh-1 d-flex sidebar-link align-items-center py-5 px-6 position-relative"
                                    data-bs-toggle="collapse" aria-expanded="false" title="Account">
                                    <span className="sidebar-item-icon d-inline-block w-40px text-muted">
                                        <i className="fas fa-user"></i>
                                    </span>
                                    <span className="sidebar-item-text fs-14px fw-semibold">Account</span>
                                    <span className="position-absolute top-50 end-5 translate-middle-y"><i
                                        className="far fa-angle-down"></i></span>
                                </a>
                                <div className="collapse menu-collapse" id="account">
                                    <ul className="sub-menu list-unstyled">
                                        <li className="sidebar-item">
                                            <a className="sidebar-link pe-5 ps-8 py-5 lh-1 text-decoration-none fs-14px fw-semibold"
                                                href="../user-login.html" title="User login">User login</a>
                                        </li>
                                        <li className="sidebar-item">
                                            <a className="sidebar-link pe-5 ps-8 py-5 lh-1 text-decoration-none fs-14px fw-semibold"
                                                href="../user-registration.html" title="User registration">User
                                                registration</a>
                                        </li>
                                    </ul>
                                </div>
                            </li>
                            <li className="list-group-item px-0 py-0 sidebar-item mb-3 border-0">
                                <a href="reviews.html"
                                    className="text-heading text-decoration-none lh-1 sidebar-link py-5 px-6 d-flex align-items-center"
                                    title="Reivews">
                                    <span className="sidebar-item-icon w-40px d-inline-block text-muted">
                                        <i className="fas fa-comment-alt"></i>
                                    </span>
                                    <span className="sidebar-item-text fs-14px fw-semibold">Reivews</span>
                                </a>
                            </li>
                            <li className="list-group-item px-0 py-0 sidebar-item mb-3 border-0">
                                <a href="brands.html"
                                    className="text-heading text-decoration-none lh-1 sidebar-link py-5 px-6 d-flex align-items-center"
                                    title="Brand">
                                    <span className="sidebar-item-icon w-40px d-inline-block text-muted">
                                        <i className="fas fa-certificate"></i>
                                    </span>
                                    <span className="sidebar-item-text fs-14px fw-semibold">Brand</span>
                                </a>
                            </li>
                            <li className="list-group-item px-0 py-0 sidebar-item mb-3 has-children border-0">
                                <a href="#setting"
                                    className="text-heading text-decoration-none lh-1 d-flex sidebar-link align-items-center py-5 px-6 position-relative"
                                    data-bs-toggle="collapse" aria-expanded="false" title="Setting">
                                    <span className="sidebar-item-icon d-inline-block w-40px text-muted">
                                        <i className="fas fa-cog"></i>
                                    </span>
                                    <span className="sidebar-item-text fs-14px fw-semibold">Setting</span>
                                    <span className="position-absolute top-50 end-5 translate-middle-y"><i
                                        className="far fa-angle-down"></i></span>
                                </a>
                                <div className="collapse menu-collapse" id="setting">
                                    <ul className="sub-menu list-unstyled">
                                        <li className="sidebar-item">
                                            <a className="sidebar-link pe-5 ps-8 py-5 lh-1 text-decoration-none fs-14px fw-semibold"
                                                href="profile-settings.html" title="Profile settings">Profile
                                                settings</a>
                                        </li>
                                        <li className="sidebar-item">
                                            <a className="sidebar-link pe-5 ps-8 py-5 lh-1 text-decoration-none fs-14px fw-semibold"
                                                href="site-settings.html" title="Site settings">Site settings</a>
                                        </li>
                                    </ul>
                                </div>
                            </li>
                            <li className="list-group-item px-0 py-0 sidebar-item mb-3 border-0">
                                <a href="starter-page.html"
                                    className="text-heading text-decoration-none lh-1 sidebar-link py-5 px-6 d-flex align-items-center"
                                    title="Starter page">
                                    <span className="sidebar-item-icon w-40px d-inline-block text-muted">
                                        <i className="fas fa-tag"></i>
                                    </span>
                                    <span className="sidebar-item-text fs-14px fw-semibold">Starter page</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </aside>
        </div>
    )
}

export default Sidebar
