import { setNotification } from '@/js/redux/notification';
import { AppstoreFilled, UnorderedListOutlined } from '@ant-design/icons';
import { Popconfirm } from 'antd';
import { Dropdown } from 'antd';
import axios from 'axios';
import { useEffect, useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Link, useLocation } from 'react-router-dom';

function Sidebar() {
    const nav = useNavigate()
    const dispatch = useDispatch()
    const location = useLocation();
    const [active, setActive] = useState(location.pathname.split('/')[2])
    const userInfo = useSelector(state => state.user.user)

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
                <span onClick={() => nav('/profile/my-account')} style={{ cursor: 'pointer', width: '100%' }}>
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

    useEffect(() => {
        if (userInfo) {
            for (const element of document.getElementsByClassName('list-group-item')) {
                element.classList.remove('active')
            };

            if (active == undefined) {
                document.getElementById('dashboard').classList.add('active');
            } else {
                document.getElementById(active).classList.add('active');
                if (document.documentElement.scrollWidth < 1200) {
                    document.getElementById('mobile-nav').click();
                }
            };
        }
    }, [active, userInfo])

    return (
        <div className="db-sidebar bg-body">
            <aside className="  navbar-expand-xl navbar-light d-block px-0 dashboard-nav py-0">
                <div className="sticky-area border-right">
                    <div className="mobile-only px-6 px-xl-10 w-100 border-bottom py-7 justify-content-between">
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
                        <div className="ml-auto d-flex align-items-center justify-content-between" style={{ width: 100 }}>
                            <div className="d-flex align-items-center d-xl-none">
                                <div className="color-modes position-relative px-4 cursor-pointer">
                                    <Dropdown
                                        menu={{
                                            items,
                                        }}
                                        placement='bottom'
                                        arrow={{
                                            pointAtCenter: true
                                        }}
                                    >
                                        <img src={`/storage/${userInfo.image}`} alt="Ronald Hunter"
                                            className="rounded-circle" width={40} height={40} />
                                    </Dropdown>
                                </div>
                            </div>
                            {/* <div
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
                                        <img src={`/storage/${userInfo.image}`} alt="Ronald Hunter"
                                            className="rounded-circle" width={40} height={40} />
                                    </Dropdown>
                                </div>
                            </div> */}
                            <UnorderedListOutlined id='mobile-nav' style={{ fontSize: 28 }} className="navbar-toggler border-0 px-0 py-0 shadow-none" type="button" data-bs-toggle="collapse"
                                data-bs-target="#primaryMenuSidebar" aria-controls="primaryMenuSidebar"
                                aria-expanded="false" aria-label="Toggle navigation">
                                <span className="navbar-toggler-icon"></span>
                            </UnorderedListOutlined>
                        </div>
                    </div>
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
