import { AppstoreFilled } from '@ant-design/icons';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';

function Sidebar() {
    const location = useLocation();
    const [active, setActive] = useState(location.pathname.split('/')[2])
    const userInfo = useSelector(state => state.user.user)

    useEffect(() => {
        if (userInfo) {
            for (const element of document.getElementsByClassName('list-group-item')) {
                element.classList.remove('active')
            };

            if (active == undefined) {
                document.getElementById('dashboard').classList.add('active');
            } else document.getElementById(active).classList.add('active');
        }
    }, [active, userInfo])

    return (
        <div className="db-sidebar bg-body">
            <aside className="navbar navbar-expand-xl navbar-light d-block px-0 dashboard-nav py-0">
                <div className="sticky-area border-right">
                    {/* <div className="d-flex px-6 px-xl-10 w-100 border-bottom py-7 justify-content-between">
                        <span role='button' onClick={() => window.location.href = '/'} className="navbar-brand py-4">
                            <img
                                className="light-mode-img"
                                src='/images/logo/logo-light.png'
                                width={200}
                                height={50}
                                style={{
                                    objectFit: 'cover'
                                }}
                            />
                        </span>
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
                            </div>
                            <button className="navbar-toggler border-0 px-0 py-0 shadow-none" type="button" data-bs-toggle="collapse"
                                data-bs-target="#primaryMenuSidebar" aria-controls="primaryMenuSidebar"
                                aria-expanded="false" aria-label="Toggle navigation">
                                <span className="navbar-toggler-icon"></span>
                            </button>
                        </div>
                    </div> */}
                    <div className="collapse navbar-collapse bg-body position-relative z-index-5"
                        id="primaryMenuSidebar">
                        <ul className="list-group list-group-flush list-group-no-border w-100 p-6">
                            <li id='dashboard' className="list-group-item px-0 py-0 sidebar-item mb-3 border-0">
                                <Link to="/admin" onClick={() => setActive('dashboard')} role='button'
                                    className="text-heading text-decoration-none lh-1 sidebar-link py-5 px-6 d-flex align-items-center"
                                >
                                    <span className="sidebar-item-icon w-40px d-inline-block text-muted">
                                        <i className="fa-solid fa-home-lg-alt"></i>
                                    </span>
                                    <span className="sidebar-item-text fs-14px fw-semibold">Thống kê</span>
                                </Link>
                            </li>
                            <li id='product' className="list-group-item px-0 py-0 sidebar-item mb-3 has-children border-0">
                                <Link to="/admin/product" onClick={() => setActive('product')} role='button'
                                    className="text-heading text-decoration-none lh-1 d-flex sidebar-link align-items-center py-5 px-6 position-relative"
                                >
                                    <span className="sidebar-item-icon d-inline-block w-40px text-muted">
                                        <i className="fa-solid fa-shopping-bag"></i>
                                    </span>
                                    <span className="sidebar-item-text fs-14px fw-semibold">Quản lý sản phẩm</span>
                                </Link>
                            </li>
                            <li id='category' className="list-group-item px-0 py-0 sidebar-item mb-3 has-children border-0">
                                <Link to="/admin/category" onClick={() => setActive('category')} role='button'
                                    className="text-heading text-decoration-none lh-1 d-flex sidebar-link align-items-center py-5 px-6 position-relative"
                                >
                                    <span className="sidebar-item-icon d-inline-block w-40px text-muted">
                                        <AppstoreFilled />
                                    </span>
                                    <span className="sidebar-item-text fs-14px fw-semibold">Quản lý danh mục</span>
                                </Link>
                            </li>
                            <li id='voucher' className="list-group-item px-0 py-0 sidebar-item mb-3 has-children border-0">
                                <Link to="/admin/voucher" onClick={() => setActive('voucher')} role='button'
                                    className="text-heading text-decoration-none lh-1 d-flex sidebar-link align-items-center py-5 px-6 position-relative"
                                >
                                    <span className="sidebar-item-icon d-inline-block w-40px text-muted">
                                        <i className="bi bi-ticket-detailed-fill"></i>
                                    </span>
                                    <span className="sidebar-item-text fs-14px fw-semibold">Quản lý mã giảm giá</span>
                                </Link>
                            </li>
                            <li id='reviews' className="list-group-item px-0 py-0 sidebar-item mb-3 has-children border-0">
                                <Link to="/admin/reviews" onClick={() => setActive('reviews')} role='button'
                                    className="text-heading text-decoration-none lh-1 d-flex sidebar-link align-items-center py-5 px-6 position-relative"
                                >
                                    <span className="sidebar-item-icon d-inline-block w-40px text-muted">
                                        <i className="fa-solid fa-comment-alt"></i>
                                    </span>
                                    <span className="sidebar-item-text fs-14px fw-semibold">Quản lý bình luận</span>
                                </Link>
                            </li>
                            <li id='order' className="list-group-item px-0 py-0 sidebar-item mb-3 has-children border-0">
                                <Link to="/admin/order" onClick={() => setActive('order')} role='button'
                                    className="text-heading text-decoration-none lh-1 d-flex sidebar-link align-items-center py-5 px-6 position-relative"
                                >
                                    <span className="sidebar-item-icon d-inline-block w-40px text-muted">
                                        <i className="fa-solid fa-print"></i>
                                    </span>
                                    <span className="sidebar-item-text fs-14px fw-semibold">Quản lý đơn hàng</span>
                                </Link>
                            </li>

                            <li id='brands' className="list-group-item px-0 py-0 sidebar-item mb-3 has-children border-0">
                                <Link to="/admin/brands" onClick={() => setActive('brands')} role='button'
                                    className="text-heading text-decoration-none lh-1 d-flex sidebar-link align-items-center py-5 px-6 position-relative"
                                >
                                    <span className="sidebar-item-icon d-inline-block w-40px text-muted">
                                        <i className="fa-solid fa-copyright"></i>
                                    </span>
                                    <span className="sidebar-item-text fs-14px fw-semibold">Quản lý hãng</span>
                                </Link>
                            </li>
                            {userInfo?.role === 'admin' ? (
                                <li id='user' className="list-group-item px-0 py-0 sidebar-item mb-3 has-children border-0">
                                    <Link to="/admin/user" onClick={() => setActive('user')} role='button'
                                        className="text-heading text-decoration-none lh-1 d-flex sidebar-link align-items-center py-5 px-6 position-relative"
                                    >
                                        <span className="sidebar-item-icon d-inline-block w-40px text-muted">
                                            <i className="fa-solid fa-users"></i>
                                        </span>
                                        <span className="sidebar-item-text fs-14px fw-semibold">Quản lý người dùng</span>
                                    </Link>
                                </li>
                            ) : ''}
                        </ul>
                    </div>
                </div>
            </aside>
        </div>
    )
}

export default Sidebar
