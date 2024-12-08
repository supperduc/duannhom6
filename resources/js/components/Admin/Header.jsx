import { clearCart } from "@/js/redux/cart";
import { setNotification } from "@/js/redux/notification";
import { logout } from "@/js/redux/user";
import { Dropdown, Popconfirm } from "antd";
import axios from "axios";
import { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function Header() {
    const nav = useNavigate();
    const dispatch = useDispatch();
    const userInfo = useSelector((state) => state.user.user);
    const token = localStorage.getItem('accessToken');

    const items = useMemo(() => [
        {
            key: '0',
            label: (
                <span onClick={() => nav('/')} style={{ cursor: 'pointer', width: '100%' }}>
                    Trang chính
                </span>
            ),
        },
        {
            key: '1',
            label: (
                <span onClick={() => nav('/my-account')} style={{ cursor: 'pointer', width: '100%' }}>
                    Tài khoản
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
                        try {
                            e.stopPropagation()
                            await axios.post(`/api/account/logout`, {}, {
                                headers: {
                                    Authorization: `Bearer ${token.split('|')[1]}`
                                }
                            })
                            dispatch(logout())
                            dispatch(clearCart())
                            dispatch(setNotification({
                                type: 'success', // Type of notification
                                message: 'Đăng xuất thành công', // Notification message
                                description: 'Bạn đã đăng xuất khỏi tài khoản của mình.', // Additional description
                            }));
                            nav('/')
                        } catch (error) {
                            dispatch(setNotification({
                                type: 'error',
                                message: 'Đăng xuất thất bại',
                                description: 'Đã xảy ra lỗi khi cố gắng đăng xuất. Vui lòng thử lại.',
                            }));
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
