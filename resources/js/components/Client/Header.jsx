import { clearCart, setCart } from '@/js/redux/cart';
import { setNotification } from '@/js/redux/notification';
import { logout } from '@/js/redux/user';
import { Dropdown, Image, Input, InputNumber, List, Popconfirm } from 'antd';
import axios from 'axios';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import AuthModal from './AuthModal';

const Header = React.memo(() => {
    const nav = useNavigate();
    const userInfo = useSelector(state => state.user.user);
    const cart = useSelector(state => state.cart.userCart);
    const accessToken = useSelector(state => state.user.accessToken);
    const compareItems = useSelector(state => state.compare.compareProducts);
    const dispatch = useDispatch();
    const [products, setProducts] = useState();
    const [cate, setCate] = useState();
    const [brand, setBrand] = useState();
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [searchProducts, setSearchProducts] = useState([]);
    const [visible, setVisible] = useState(false);
    const listRef = useRef(null);

    const items = [
        userInfo.role === 'admin' || userInfo.role === 'employee' ? {
            key: '0',
            label: (
                <span onClick={() => nav('/admin')} style={{ cursor: 'pointer', width: '100%' }}>
                    Vào trang quản lý
                </span>
            ),
        } : null,
        {
            key: '1',
            label: (
                <span onClick={() => nav('/profile/my-account')} style={{ cursor: 'pointer', width: '100%' }}>
                    Tài khoản của tôi
                </span>
            ),
        },
        {
            key: '2',
            label: (
                <span onClick={() => nav('/profile/orders')} style={{ cursor: 'pointer', width: '100%' }}>
                    Đơn mua
                </span>
            ),
        },
        {
            key: '3',
            danger: true,
            label: (
                <Popconfirm
                    title="Xác nhận đăng xuất"
                    description="Bạn có chắc chắn muốn đăng xuất?"
                    onConfirm={async (e) => {
                        try {
                            setOpen(false);
                            e.stopPropagation()
                            await axios.post(`/api/account/logout`, {}, {
                                headers: {
                                    Authorization: `Bearer ${accessToken.split('|')[1]}`
                                }
                            })
                            dispatch(logout())
                            dispatch(clearCart())
                            nav('/')
                            dispatch(setNotification({
                                type: 'success', // Type of notification
                                message: 'Đăng xuất thành công', // Notification message
                                description: 'Bạn đã đăng xuất khỏi tài khoản của mình.', // Additional description
                            }));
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
    ];

    const handleSearch = async (value) => {
        if (!value) {
            setSearchProducts([]);
            return;
        }
        try {
            setLoading(true);
            const { data } = await axios.get(`/api/products?status=active&key=${value}`);
            setSearchProducts(data);
            setVisible(true);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const handleClickOutside = (event) => {
        if (listRef.current && !listRef.current.contains(event.target)) {
            setVisible(false); // Ẩn danh sách khi nhấp ra ngoài
        }
    };

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const fetchProducts = async () => {
        try {
            const productIds = cart?.map(item => item.product_id);
            const { data } = await axios.post('/api/products/bulk', { ids: productIds });
            setProducts(data);
        } catch (error) {
            console.log(error);
        }
    };

    const fetchCate = async () => {
        try {
            const { data } = await axios.get('/api/category');
            setCate(data)
        } catch (error) {
            console.log(error)
        }
    }

    const fetchBrand = async () => {
        try {
            const { data } = await axios.get('/api/brands');
            setBrand(data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchProducts();
        fetchCate();
        fetchBrand();
    }, [cart]);

    const totalPrice = useMemo(() => {
        return cart?.reduce((total, item) => total + Number(item?.total_price), 0).toLocaleString() || 0;
    }, [cart]);

    return (
        <>
            <header id="header" className="header header-sticky header-sticky-smart disable-transition-all z-index-5">
                <div className="sticky-area">
                    <div className="main-header nav navbar bg-body navbar-light navbar-expand-xl py-6 py-xl-0">
                        <div className="container-wide container flex-nowrap">
                            <div className="w-72px d-flex d-xl-none">
                                <button className="navbar-toggler align-self-center border-0 shadow-none px-0 canvas-toggle p-4" type="button" data-bs-toggle="offcanvas" data-bs-target="#offCanvasNavBar" aria-controls="offCanvasNavBar" aria-expanded="false" aria-label="Toggle Navigation">
                                    <span className="fs-24 toggle-icon" />
                                </button>
                            </div>
                            <span role='button' onClick={() => nav('/')} className="navbar-brand px-8 py-4">
                                <img className="light-mode-img" src="/images/logo/logo-white.png" width={150} height={100} style={{
                                    objectFit: 'cover'
                                }} />
                                <img className="dark-mode-img" src="/images/logo/logo-dark.png" width={77} height={48} style={{
                                    objectFit: 'cover'
                                }} />
                            </span>
                            <div className="d-none d-xl-flex" style={{ width: '60%', flexDirection: 'column', gap: 20 }}>
                                <div style={{ position: 'relative' }}>
                                    {/* <Select
                                        showSearch
                                        style={{ width: '80%' }}
                                        size='large'
                                        placeholder='Tìm kiếm sản phẩm'
                                        options={[...searchProducts.map(product => ({
                                            value: product.id,
                                            label: product.name
                                        }))]}
                                        optionFilterProp='label'
                                    /> */}
                                    <Input.Search
                                        onClick={() => setVisible(true)}
                                        size='large'
                                        placeholder="Tìm kiếm sản phẩm"
                                        onSearch={handleSearch}
                                        onChange={(event) => {
                                            handleSearch(event.target.value)
                                        }}
                                        style={{ width: '60%' }}
                                        loading={loading}
                                    />
                                    {visible && searchProducts.length > 0 && (
                                        <div ref={listRef} style={{
                                            position: 'absolute',
                                            top: '100%', // Đặt dưới ô tìm kiếm
                                            left: 0,
                                            right: 0,
                                            borderRadius: 10,
                                            zIndex: 1000, // Đảm bảo danh sách hiển thị trên các phần tử khác
                                            backgroundColor: 'white', // Màu nền
                                            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)', // Bóng đổ
                                            width: '60%'
                                        }}>
                                            <List
                                                bordered
                                                dataSource={searchProducts}
                                                renderItem={item => (
                                                    <List.Item
                                                        onClick={() => {
                                                            nav(`/product/${item.id}`);
                                                            setVisible(false); // Ẩn danh sách khi nhấp vào sản phẩm
                                                        }}
                                                        style={{ cursor: 'pointer', display: 'flex', gap: 20, justifyContent: 'start' }}
                                                    >
                                                        <Image
                                                            src={`/storage/${item.image[0]}`} // Đường dẫn đến ảnh của sản phẩm
                                                            alt='image' // Mô tả ảnh
                                                            width={50} // Kích thước chiều rộng
                                                            height={50} // Kích thước chiều cao
                                                            preview={false} // Tắt chế độ xem trước
                                                        />
                                                        {item.name}
                                                    </List.Item>
                                                )}
                                            />
                                        </div>
                                    )}
                                </div>
                                <ul className="navbar-nav" style={{ alignItems: 'center', gap: 20 }}>
                                    <li className="nav-item transition-all-xl-1 dropdown dropdown-hover dropdown-fullwidth">
                                        <a className="nav-link d-flex justify-content-between position-relative py-0 px-0 text-uppercase fw-semibold ls-1 fs-14px" role='button' onClick={() => nav('/')}>Trang chủ</a>
                                    </li>
                                    <li className="nav-item transition-all-xl-1 dropdown dropdown-hover dropdown-fullwidth">
                                        <a className="nav-link d-flex justify-content-between position-relative py-0 px-0 text-uppercase fw-semibold ls-1 fs-14px" role='button' onClick={() => nav('/allproduct')}>Tất cả sản phẩm</a>
                                    </li>
                                    <li className="nav-item transition-all-xl-1 dropdown dropdown-hover dropdown-fullwidth">
                                        <a className="nav-link d-flex justify-content-between position-relative py-0 px-0 text-uppercase fw-semibold ls-1 fs-14px" role='button'>Danh mục</a>
                                        <ul className="dropdown-menu py-6" aria-labelledby="menu-item-pages">
                                            {cate?.map(item => (
                                                <li key={item.id}>
                                                    <a className="dropdown-item pe-6 border-hover cursor-pointer" onClick={() => nav(`/allproduct?category=${item.id}`)}>
                                                        <span className="border-hover-target">
                                                            {item.name}
                                                        </span>
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    </li>
                                    <li className="nav-item transition-all-xl-1 dropdown dropdown-hover dropdown-fullwidth">
                                        <a className="nav-link d-flex justify-content-between position-relative py-0 px-0 text-uppercase fw-semibold ls-1 fs-14px" role='button'>Hãng</a>
                                        <ul className="dropdown-menu py-6" aria-labelledby="menu-item-pages">
                                            {brand?.map(item => (
                                                <li key={item.id}>
                                                    <a className="dropdown-item pe-6 border-hover cursor-pointer" onClick={() => nav(`/allproduct?brand=${item.id}`)}>
                                                        <span className="border-hover-target">
                                                            {item.name}
                                                        </span>
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    </li>
                                </ul>

                            </div>
                            <div className="icons-actions d-flex justify-content-end fs-28px text-body-emphasis" style={{ width: '40% !important' }}>
                                <div className="px-5 d-none d-xl-inline-block">
                                    {userInfo ? (<span style={{
                                        fontSize: 15,
                                        marginRight: 10
                                    }}>Xin chào {userInfo.name}!</span>) : ''}
                                    <Dropdown
                                        menu={{
                                            items,
                                        }}
                                        placement='bottom'
                                        arrow={{
                                            pointAtCenter: true
                                        }}
                                        disabled={!accessToken}
                                    >
                                        <span
                                            className="lh-1 color-inherit text-decoration-none"
                                            role='button'
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setOpen(true)
                                            }}
                                        >
                                            <svg className="icon icon-user-light">
                                                <use xlinkHref="#icon-user-light" />
                                            </svg>
                                        </span>
                                    </Dropdown>
                                </div>
                                <div className="px-5 d-none d-xl-inline-block">
                                    <a className="position-relative lh-1 color-inherit text-decoration-none cursor-pointer" onClick={() => nav('/compare')}>
                                        <svg className="icon icon-star-light">
                                            <use href="#icon-arrows-left-right-light" />
                                        </svg>
                                        <span
                                            className="badge bg-dark text-white position-absolute top-0 start-100 translate-middle mt-4 rounded-circle fs-13px p-0 square"
                                            style={{ width: 18, height: 18 }}>{compareItems.length}</span>
                                    </a>
                                </div>
                                <div className="px-5 d-none d-xl-inline-block">
                                    <a className="position-relative lh-1 color-inherit text-decoration-none cursor-pointer" onClick={() => nav('/wishlist')}>
                                        <svg className="icon icon-star-light">
                                            <use xlinkHref="#icon-star-light"></use>
                                        </svg>
                                        <span
                                            className="badge bg-dark text-white position-absolute top-0 start-100 translate-middle mt-4 rounded-circle fs-13px p-0 square"
                                            style={{ width: 18, height: 18 }}>3</span>
                                    </a>
                                </div>
                                <div className="px-5 d-none d-xl-inline-block">
                                    <a className="position-relative lh-1 color-inherit text-decoration-none cursor-pointer" data-bs-toggle="offcanvas" data-bs-target="#shoppingCart" aria-controls="shopping Cart" aria-expanded="false">
                                        <svg className="icon icon-star-light">
                                            <use xlinkHref="#icon-shopping-bag-open-light" />
                                        </svg>
                                        <span className="badge bg-dark text-white position-absolute top-0 start-100 translate-middle mt-4 rounded-circle fs-13px p-0 square" style={{ width: 18, height: 18 }}>{cart?.length}</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {accessToken ? (
                ''
            ) : (
                <AuthModal open={open} onClose={() => setOpen(false)} /> // render AuthModal when accessToken does not exist
            )}

            <div id="shoppingCart" data-bs-scroll="false" className="offcanvas offcanvas-end">
                <div className="offcanvas-header fs-4">
                    <h4 className="offcanvas-title fw-semibold">Giỏ hàng</h4>
                    <button id='btnCloseCart' type="button" className="btn-close btn-close-bg-none" data-bs-dismiss="offcanvas" aria-label="Close">
                        <i className="fa-solid fa-times"></i>
                    </button>
                </div>
                <div className="offcanvas-body pt-0 mb-2 mb-xl-0">
                    <form className="table-responsive-md shopping-cart pb-8 pb-lg-10">
                        <table className="table table-borderless">
                            <tbody>
                                {cart?.map(item => {
                                    let product = products?.find(e => e.id === item?.product_id);
                                    return (
                                        <tr key={item.id} className="position-relative">
                                            <td className="align-middle text-center">
                                                <span role='button' onClick={async () => {
                                                    try {
                                                        let { statusText } = await axios.delete(`/api/cart/delete/${item.id}`);
                                                        if (statusText === 'OK') dispatch(setCart([...cart.filter(e => e.id !== item.id)]));
                                                    } catch (error) {
                                                        console.log(error);
                                                    }
                                                }} className="d-block clear-product">
                                                    <i className="fa-solid fa-times"></i>
                                                </span>
                                            </td>
                                            <td className="shop-product">
                                                <div className="d-flex align-items-center">
                                                    <div className="me-6">
                                                        <img src={`/storage/${product?.image[0]}`} width="60" height="80" alt={product?.name} />
                                                    </div>
                                                    <div className='d-flex flex-column'>
                                                        <p className="card-text mb-1">
                                                            <span className="fs-12px fw-bold text-body-em phasis">{Number(item.price).toLocaleString()} đ</span>
                                                        </p>
                                                        <div className='text-truncate-2line'>
                                                            <p className="fw-500 fs-12px" style={{ maxWidth: 150, maxHeight: 60, margin: 0, color: item?.notification ? 'gray' : 'black' }}>{product?.name}</p>
                                                        </div>
                                                        <div className='fs-12px d-flex gap-3 align-items-center'>
                                                            Cỡ: {item?.size}, Màu: <span style={{
                                                                border: '1px solid black',
                                                                width: '50px',
                                                                display: 'inline-block',
                                                                height: '15px',
                                                                background: `#${item?.color}`
                                                            }}></span>
                                                        </div>
                                                        <span style={{ fontSize: 13, color: 'red' }}>{item?.notification}</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="align-middle p-0">
                                                <div className="input-group position-relative shop-quantity">
                                                    <InputNumber
                                                        disabled={item?.notification}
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
                                                                            user_id: userInfo.id,
                                                                            product_id: product.id,
                                                                            quantity: value,
                                                                            price: Number(product.price) + Number(variant.sale_price),
                                                                            variant_id: variant.id
                                                                        });
                                                                        dispatch(setCart([...data]));
                                                                    } else {
                                                                        dispatch(setNotification({
                                                                            type: 'error',
                                                                            message: 'Thông báo',
                                                                            description: `Bạn đã đạt tối đa số lượng của sản phẩm: ${variant.stock}`,
                                                                        }));
                                                                    }
                                                                } else {
                                                                    dispatch(setNotification({
                                                                        type: 'error',
                                                                        message: 'Thông báo',
                                                                        description: 'Không tìm thấy variant với màu và kích thước này.',
                                                                    }));
                                                                }
                                                            } catch (error) {
                                                                dispatch(setNotification({
                                                                    type: 'error',
                                                                    message: 'Lỗi',
                                                                    description: 'Đã xảy ra lỗi trong quá trình xử lý. Vui lòng thử lại.',
                                                                }));
                                                            }
                                                        }}
                                                    />
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </form>
                </div>
                <div className="offcanvas-footer flex-wrap">
                    <div className="d-flex align-items-center justify-content-between w-100 mb-5">
                        <span className="text-body-emphasis">Tổng tiền:</span>
                        <span className="cart-total fw-bold text-body-emphasis">{totalPrice} đ</span>
                    </div>
                    {cart?.length !== 0 ? (
                        <>
                            <span className="btn btn-dark w-100 mb-7"
                                title="Check Out" onClick={() => {
                                    if (cart.find(item => item.notification)) {
                                        // Nếu có sản phẩm deactive, hiển thị thông báo lỗi
                                        dispatch(setNotification({
                                            type: 'error',
                                            message: 'Lỗi',
                                            description: 'Có sản phẩm trong giỏ hàng đã bị ngừng bán. Vui lòng kiểm tra lại.',
                                        }));
                                    } else {
                                        // Nếu không có sản phẩm deactive, điều hướng đến trang thanh toán
                                        nav('/checkout');
                                        document.getElementById('btnCloseCart').click();
                                    }
                                }}>Thanh toán</span>
                            <span role='button' onClick={() => {
                                nav('/cart');
                                document.getElementById('btnCloseCart').click();
                            }} className="btn btn-outline-dark w-100"
                                title="View shopping cart">Xem giỏ hàng</span>
                        </>
                    ) : ''}
                </div>
            </div>
            {/* Mobile nav */}
            <div className="navbar">
                <div id="offCanvasNavBar" className="offcanvas offcanvas-start">
                    <div className="offcanvas-header bg-body-tertiary">
                        <h3 className="offcanvas-title text-uppercase">Glowing</h3>
                        <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label=" Close" />
                    </div>
                    <hr className="mt-0" />
                    <div className="offcanvas-body pt-0 mb-2">
                        <ul className="navbar-nav">
                            <li className="nav-item transition-all-xl-1 py-0 dropdown dropdown-fullwidth">
                                <span className="nav-link d-flex justify-content-between position-relative text-uppercase fw-semibold ls-1 fs-15px" role='button' onClick={() => nav('/')}>Home</span>
                            </li>
                            <li className="nav-item transition-all-xl-1 py-0 dropdown dropdown-fullwidth position-static">
                                <a className="nav-link d-flex justify-content-between position-relative text-uppercase fw-semibold ls-1 fs-15px dropdown-toggle" href="store.html" data-bs-toggle="dropdown" id="menu-item-shop-canvas" aria-haspopup="true" aria-expanded="false">Shop</a>
                                <div className="dropdown-menu mega-menu start-0 py-6 w-100" aria-labelledby="menu-item-shop-canvas">
                                    <div className="megamenu-shop container-wide py-8 px-12">
                                        <div className="row">
                                            <div className="col">
                                                <h6 className="fs-18px">Shop Pages</h6>
                                                <ul className="list-unstyled mb-0">
                                                    <li>
                                                        <a href="shop/shop-layout-v1.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Shop Layout <sup>v1</sup></span></a>
                                                    </li>
                                                    <li>
                                                        <a href="shop/shop-layout-v2.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Shop Layout <sup>v2</sup></span></a>
                                                    </li>
                                                    <li>
                                                        <a href="shop/shop-layout-v3.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Shop Layout <sup>v3</sup></span></a>
                                                    </li>
                                                    <li>
                                                        <a href="shop/shop-layout-v4.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Shop Layout <sup>v4</sup></span></a>
                                                    </li>
                                                    <li>
                                                        <a href="shop/shop-layout-v5.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Shop Layout <sup>v5</sup></span></a>
                                                    </li>
                                                </ul>
                                            </div>
                                            <div className="col">
                                                <h6 className="fs-18px">Product Pages</h6>
                                                <ul className="list-unstyled mb-0">
                                                    <li>
                                                        <a href="shop/product-details-v1.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Product Detail <sup>v1</sup></span></a>
                                                    </li>
                                                    <li>
                                                        <a href="shop/product-details-v2.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Product Detail <sup>v2</sup></span></a>
                                                    </li>
                                                    <li>
                                                        <a href="shop/product-details-v3.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Product Detail <sup>v3</sup></span></a>
                                                    </li>
                                                    <li>
                                                        <a href="shop/product-details-v4.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Product Detail <sup>v4</sup></span></a>
                                                    </li>
                                                    <li>
                                                        <a href="shop/product-details-v5.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Product Detail <sup>v5</sup></span></a>
                                                    </li>
                                                    <li>
                                                        <a href="shop/product-details-v6.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Product Detail <sup>v6</sup></span></a>
                                                    </li>
                                                    <li>
                                                        <a href="shop/product-details-v7.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Product Detail <sup>v7</sup></span></a>
                                                    </li>
                                                    <li>
                                                        <a href="shop/product-details-v8.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Product Detail <sup>v8</sup></span></a>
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
                                                        <a href="shop/product-time-limit.html" className="border-hover text-decoration-none py-3 d-block"><span className="border-hover-target">Product Time Limit</span></a>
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
                                                    <img src="assets/images/background/bg-mega-menu-shop.jpg" alt="bg mega menu" className="card-img" />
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
                            <li className="nav-item transition-all-xl-1 py-0 dropdown">
                                <a className="nav-link d-flex justify-content-between position-relative text-uppercase fw-semibold
                                    ls-1 fs-15px dropdown-toggle" href="#" data-bs-toggle="dropdown" id="menu-item-pages-canvas" aria-haspopup="true" aria-expanded="false">Pages</a>
                                <ul className="dropdown-menu py-6" aria-labelledby="menu-item-pages-canvas">
                                    <li className="dropend" aria-haspopup="true" aria-expanded="false">
                                        <a className="dropdown-item pe-6 dropdown-toggle d-flex justify-content-between border-hover" href="#" data-bs-toggle="dropdown" id="menu-item-blog-canvas">
                                            <span className="border-hover-target">Blog</span>
                                        </a>
                                        <ul className="dropdown-menu py-6" aria-labelledby="menu-item-blog-canvas" data-bs-popper="none">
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
                                    <li className="dropend" aria-haspopup="true" aria-expanded="false">
                                        <a className="dropdown-item pe-6 dropdown-toggle d-flex justify-content-between border-hover" href="#" data-bs-toggle="dropdown" id="menu-item-about-us-canvas">
                                            <span className="border-hover-target">About Us</span>
                                        </a>
                                        <ul className="dropdown-menu py-6" aria-labelledby="menu-item-about-us-canvas" data-bs-popper="none">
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
                                    <li className="dropend" aria-haspopup="true" aria-expanded="false">
                                        <a className="dropdown-item pe-6 dropdown-toggle d-flex justify-content-between border-hover" href="#" data-bs-toggle="dropdown" id="menu-item-contact-us-canvas">
                                            <span className="border-hover-target">Contact us</span>
                                        </a>
                                        <ul className="dropdown-menu py-6" aria-labelledby="menu-item-contact-us-canvas" data-bs-popper="none">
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
                                    <li className="dropend" aria-haspopup="true" aria-expanded="false">
                                        <a className="dropdown-item pe-6 dropdown-toggle d-flex justify-content-between border-hover" href="dashboard/dashboard.html" data-bs-toggle="dropdown" id="menu-item-dashboard-canvas">
                                            <span className="border-hover-target">Dashboard</span>
                                        </a>
                                        <ul className="dropdown-menu py-6" aria-labelledby="menu-item-dashboard-canvas" data-bs-popper="none">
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
                                            <span className="border-hover-target">FAQs</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a className="dropdown-item pe-6 border-hover" href="find-a-store.html">
                                            <span className="border-hover-target">Store</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a className="dropdown-item pe-6 border-hover" href="404.html">
                                            <span className="border-hover-target">404</span>
                                        </a>
                                    </li>
                                </ul>
                            </li>
                        </ul>
                    </div>
                    <hr className="mb-0" />
                    <div className="offcanvas-footer bg-body-tertiary">
                        © 2023 Glowing. <br />
                        All rights reserved.
                    </div>
                </div>
            </div>
            {/* Mobile nav */}
        </>
    );
});

export default Header; 