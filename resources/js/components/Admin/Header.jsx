import { clearCart } from "@/js/redux/cart";
import { toggleMode } from "@/js/redux/toggleTheme";
import { logout } from "@/js/redux/user";
import { notification } from "antd";
import { Dropdown, Popconfirm } from "antd";
import axios from "axios";
import { useMemo } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

function Header() {
    const nav = useNavigate();
    const dispatch = useDispatch();
    const userInfo = useSelector((state) => state.user.user);
    const token = useSelector((state) => state.user.accessToken);

    const items = useMemo(() => [
        {
            key: '0',
            label: (
                <span onClick={() => nav('/')} style={{ cursor: 'pointer', width: '100%' }}>
                    Về trang người dùng
                </span>
            ),
        },
        {
            key: '1',
            label: (
                <span onClick={() => nav('/my-account')} style={{ cursor: 'pointer', width: '100%' }}>
                    Tài khoản của tôi
                </span>
            ),
        },
        {
            key: '2',
            danger: true,
            label: (
                <Popconfirm
                    title="Xác nhận đăng xuất"
                    description="Bạn có chắc chắn muốn đăng xuất?"
                    onConfirm={async (e) => {
                        e.stopPropagation()
                        try {
                            let { data } = await axios.post(`/api/account/logout`, {}, {
                                headers: {
                                    Authorization: `Bearer ${token.split('|')[1]}`
                                }
                            })
                            console.log(data)
                            dispatch(logout())
                            dispatch(clearCart())
                            localStorage.removeItem('accessToken');
                            localStorage.removeItem('user');
                            notification.success({ message: 'Đăng xuất thành công' }); // Thêm thông báo ở đây
                            nav('/')
                        } catch (error) {
                            console.log(error)
                        }
                    }}
                    onCancel={() => {
                        // Không làm gì khi người dùng chọn hủy
                    }}
                    okText="Đồng ý"
                    cancelText="Hủy"
                >
                    <span style={{ cursor: 'pointer', width: '100%' }}>
                        Đăng xuất
                    </span>
                </Popconfirm>
            ),
        },
    ], [nav]);

    return (
        <header className="main-header bg-body position-relative d-none d-xl-block px-10 py-6 border-bottom" style={{ height: '85.6px' }}>
            <div className="container-fluid">
                <nav className="navbar navbar-light py-0 row no-gutters px-3 px-lg-0 justify-content-end">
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
                                    <button onClick={() => dispatch(toggleMode('light'))} type="button" className="dropdown-item d-flex align-items-center"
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
                                    <button onClick={() => dispatch(toggleMode('dark'))} type="button" className="dropdown-item d-flex align-items-center"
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
                            </ul>
                        </div>
                        <div className="pe-4">
                            Hello {userInfo.name}!
                        </div>
                        <div className="dropdown pl-2 py-2 cursor-pointer">
                            <Dropdown
                                menu={{
                                    items,
                                }}
                                placement='bottom'
                                arrow={{
                                    pointAtCenter: true
                                }}
                            >
                                <img src='https://templates.g5plus.net/glowing-bootstrap-5/assets/images/dashboard/avatar-2.png' alt="Ronald Hunter"
                                    className="rounded-circle" width="40" />
                            </Dropdown>
                            {/* <a href="#"
                                className="dropdown-toggle text-heading pr-3 pr-sm-6 d-flex align-items-center justify-content-end"
                                data-bs-toggle="dropdown">

                            </a>
                            <div className="dropdown-menu dropdown-menu-end w-100">
                                <a className="dropdown-item" href="#">My Profile</a>
                                <a className="dropdown-item" href="#">Logout</a>
                            </div> */}
                        </div>
                    </div>
                </nav>
            </div>
        </header>
    )
}

export default Header
