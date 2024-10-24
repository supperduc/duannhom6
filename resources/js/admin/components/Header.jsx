import React from 'react'
import avatar2 from '@/images/dashboard/avatar-2.png'
import flagUS from '@/images/dashboard/flag-us.png'
import flagCN from '@/images/dashboard/flag-cn.png'
import flagJP from '@/images/dashboard/flag-jp.png'
import flagFR from '@/images/dashboard/flag-fr.png'

function Header() {
    return (
        <header className="main-header bg-body position-relative d-none d-xl-block px-10 py-6">
            <div className="container-fluid">
                <nav className="navbar navbar-light py-0 row no-gutters px-3 px-lg-0">
                    <div className="col-md-4 px-0 px-md-6 order-1 order-md-0">
                        <form>
                            <div className="input-group position-relative bg-input rounded">
                                <input type="text" className="form-control border-1 pl-4 shadow-none" placeholder="Search Item" />
                                <div className="input-group-append fs-14">
                                    <button
                                        className="btn btn-hover-bg-primary btn-hover-border-primary rounded-0 rounded-end border-start border-0 h-100 px-8 py-5">
                                        <i className="fa-solid fa-magnifying-glass"></i>
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                    <div
                        className="col-md-6 d-flex flex-wrap justify-content-md-end align-items-center order-0 order-md-1">
                        <div className="color-modes position-relative pe-4">
                            <a className="bd-theme btn btn-link nav-link dropdown-toggle d-inline-flex align-items-center justify-content-center text-primary p-0 position-relative rounded-circle"
                                href="#" aria-expanded="true" data-bs-toggle="dropdown" data-bs-display="static"
                                aria-label="Toggle theme (light)">
                                <svg className="bi my-1 theme-icon-active">
                                    <use href="#sun-fill"></use>
                                </svg>
                            </a>
                            <ul className="dropdown-menu dropdown-menu-end fs-14px" data-bs-popper="static">
                                <li>
                                    <button type="button" className="dropdown-item d-flex align-items-center active"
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
                        <div className="dropdown no-caret px-4 mx-3 py-2">
                            <a href="#"
                                className="dropdown-toggle fs-5 text-decoration-none fw-500 lh-1 animation-shake position-relative"
                                data-bs-toggle="dropdown">
                                <i className="fa-solid fa-bell"></i>
                                <span className="badge text-bg-dark rounded-circle">4</span>
                            </a>
                            <div className="dropdown-menu dropdown-menu-end">
                                <a className="dropdown-item" href="#">Action</a>
                                <a className="dropdown-item" href="#">Another action</a>
                                <a className="dropdown-item" href="#">Something else here</a>
                            </div>
                        </div>
                        <a href="#" className="request-full-screen d-block px-4 mx-3 fs-5" title="Full screen">
                            <i className="fa-solid fa-square-rss"></i>
                        </a>
                        <div className="dropdown px-4 mx-3 py-2 dropdown-language">
                            <a href="#" className="dropdown-toggle fs-5" data-bs-toggle="dropdown">
                                <i className="fa-solid fa-earth-americas"></i>
                            </a>
                            <div className="dropdown-menu dropdown-menu-end">
                                <a className="dropdown-item text-brand" href="#">
                                    <img src={flagUS} alt="English" />English</a>
                                <a className="dropdown-item" href="#">
                                    <img src={flagFR} alt="Français" />Français</a>
                                <a className="dropdown-item" href="#">
                                    <img src={flagJP} alt="Français" />Français</a>
                                <a className="dropdown-item" href="#">
                                    <img src={flagCN} alt="Français" />Français</a>
                            </div>
                        </div>
                        <div className="dropdown pl-2 py-2">
                            <a href="#"
                                className="dropdown-toggle text-heading pr-3 pr-sm-6 d-flex align-items-center justify-content-end"
                                data-bs-toggle="dropdown">
                                <img src={avatar2} alt="Ronald Hunter"
                                    className="rounded-circle" width="40" />
                            </a>
                            <div className="dropdown-menu dropdown-menu-end w-100">
                                <a className="dropdown-item" href="#">My Profile</a>
                                <a className="dropdown-item" href="#">Logout</a>
                            </div>
                        </div>
                    </div>
                </nav>
            </div>
        </header>
    )
}

export default Header
