import { setCart } from '@/js/redux/cart';
import { setNotification } from '@/js/redux/notification';
import { InputNumber, Select, Skeleton } from 'antd';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

function Cart() {
    const nav = useNavigate()
    const dispatch = useDispatch()
    const cart = useSelector(state => state.cart.userCart);
    const userInfo = useSelector(state => state.user.user);
    const [products, setProducts] = useState(undefined);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(false)

    const fetchProduct = async () => {
        try {
            const productIds = cart?.map(item => item.product_id);
            let { data } = await axios.post('/api/products/bulk', { ids: productIds });
            setProducts(data)
            setLoading(false)
        } catch (error) {
            console.log(error)
        }
    };

    useEffect(() => {
        window.scrollTo(0, 0);
        setLoading(true)
    }, [])

    useEffect(() => {
        if (cart.length != 0) {
            fetchProduct();
        }
    }, [cart])

    useEffect(() => {
        setTotal(cart?.reduce((total, item) => {
            return total += Number(item?.total_price)
        }, 0));
    }, [cart])

    return (
        <>
            <section className="z-index-2 position-relative pb-2 mb-12">
                <div className="bg-body-secondary mb-3">
                    <div className="container">
                        <nav className="py-4 lh-30px" aria-label="breadcrumb">
                            <ol className="breadcrumb justify-content-center py-1 mb-0">
                                <li className="breadcrumb-item"><span title="Home" role='button'
                                    onClick={() => nav('/')}>Trang chủ</span></li>
                                <li className="breadcrumb-item active" aria-current="page">Giỏ hàng</li>
                            </ol>
                        </nav>
                    </div>
                </div>
            </section>
            {loading ? <Skeleton active /> : (
                <section className='container'>
                    <div className='shopping-cart'>
                        <h2 className='text-center fs-2 mt-12 mb-13'>Giỏ Hàng</h2>
                        <form className='table-responsive-md pb-8 pb-lg-10'>
                            <table className='table border'>
                                <thead className='bg-body-secondary'>
                                    <tr className='fs-15px letter-spacing-01 fw-semibold text-uppercase text-body-emphasis'>
                                        <th scope='col' className='fw-semibold border-1 ps-11'>
                                            Sản phẩm
                                        </th>
                                        <th scope='col' className='fw-semibold border-1 text-center'>
                                            Màu sắc
                                        </th>
                                        <th scope='col' className='fw-semibold border-1 text-center'>
                                            Kích cỡ
                                        </th>
                                        <th scope='col' className='fw-semibold border-1 text-center'>
                                            Số lượng
                                        </th>
                                        <th scope='col' className='fw-semibold border-1 text-center'>
                                            Trạng thái
                                        </th>
                                        <th scope='col' className='fw-semibold border-1 text-center'>
                                            Giá
                                        </th>
                                        <th scope='col' className='fw-semibold border-1'>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cart?.map(item => {
                                        const product = products?.find(product => product.id == item.product_id)
                                        const uniqueColors = [...new Set(product?.variants?.flatMap(variant => variant.color))];
                                        const availableSizes = product?.variants?.filter(variant => variant.color.includes(item.color)).map(variant => variant.size);
                                        const uniqueSizes = [...new Set(availableSizes)];
                                        const variantStock = product?.variants.find(variant =>
                                            variant.color === item.color && variant.size === item.size
                                        )?.stock;
                                        return (
                                            <tr key={item.id} className="position-relative">
                                                <th scope="row" className="pe-5 ps-8 py-7 shop-product"
                                                    style={{ width: 550 }}>
                                                    <div className="d-flex align-items-center">
                                                        <div className="ms-6 me-7">
                                                            <img src={`/storage/${product?.image[0]}`}
                                                                className="lazy-image" width="75" height="100"
                                                                alt="Natural Coconut Cleansing Oil" />
                                                        </div>
                                                        <div>
                                                            <p className="fw-500 mb-1" style={{ color: product?.status === 'deactive' ? 'gray' : 'black', cursor: product?.status === 'deactive' ? 'not-allowed' : 'pointer' }}
                                                                onClick={() => {
                                                                    if (product?.status === 'active') {
                                                                        nav(`/product/${product.id}`)
                                                                    }
                                                                }}>{product?.name}</p>
                                                            <p className="card-text">
                                                                <span
                                                                    className="fs-15px fw-bold" style={{ color: product?.status === 'deactive' ? 'gray' : 'black' }}>{Number(item?.price).toLocaleString()} đ</span>
                                                            </p>
                                                        </div>
                                                    </div>
                                                </th>
                                                <td className='align-middle text-center'>
                                                    <Select
                                                        disabled={product?.status === 'deactive'}
                                                        onChange={async (value) => {
                                                            try {
                                                                let { data } = await axios.put(`/api/cart/edit/${item.id}`, {
                                                                    user_id: userInfo.id,
                                                                    product_id: product?.id,
                                                                    quantity: 1,
                                                                    price: Number(product?.price) + Number(product?.variants?.find(variant =>
                                                                        variant.color === item.color &&
                                                                        variant.size === item.size
                                                                    )?.sale_price || 0),
                                                                    size: Math.min(...product?.variants
                                                                        .filter(variant => variant.color === value)
                                                                        .map(variant => Number(variant.size))
                                                                        .filter(size => !isNaN(size))
                                                                    ),
                                                                    color: value
                                                                })
                                                                dispatch(setCart(data))
                                                            } catch (error) {
                                                                console.log(error)
                                                            }
                                                        }}
                                                        size='large'
                                                        style={{ width: 100 }}
                                                        value={item.color}
                                                        options={uniqueColors.map(color => ({
                                                            value: color,
                                                            label: <span style={{
                                                                border: '1px solid black',
                                                                width: '50px',
                                                                display: 'inline-block',
                                                                height: '15px',
                                                                background: `#${color}`
                                                            }}></span>
                                                        }))}
                                                    />
                                                </td>
                                                <td className='align-middle text-center'>
                                                    <Select
                                                        disabled={product?.status === 'deactive'}
                                                        onChange={async (value) => {
                                                            try {
                                                                let { data } = await axios.put(`/api/cart/edit/${item.id}`, {
                                                                    user_id: userInfo.id,
                                                                    product_id: product?.id,
                                                                    quantity: 1,
                                                                    price: Number(product?.price) + Number(product?.variants?.find(variant =>
                                                                        variant.color === item.color &&
                                                                        variant.size === item.size
                                                                    )?.sale_price || 0),
                                                                    size: value,
                                                                    color: item?.color
                                                                })
                                                                dispatch(setCart(data))
                                                            } catch (error) {
                                                                console.log(error)
                                                            }
                                                        }}
                                                        size='large'
                                                        style={{ width: 100 }}
                                                        value={item.size}
                                                        options={uniqueSizes.map(size => ({
                                                            value: size,
                                                            label: size
                                                        }))} />
                                                </td>
                                                <td className="align-middle text-center">
                                                    <InputNumber
                                                        disabled={product?.status === 'deactive'}
                                                        onChange={async (value) => {
                                                            if (value > variantStock) {
                                                                alert(`Số lượng không được vượt quá tồn kho (${product?.stock})`);
                                                                return; // Ngừng xử lý nếu số lượng lớn hơn tồn kho
                                                            }
                                                            try {
                                                                let { data } = await axios.put(`/api/cart/edit/${item.id}`, {
                                                                    user_id: userInfo.id,
                                                                    product_id: product?.id,
                                                                    quantity: value,
                                                                    price: item?.price,
                                                                    size: item?.size,
                                                                    color: item?.color
                                                                });
                                                                dispatch(setCart(data));
                                                            } catch (error) {
                                                                console.log(error);
                                                            }
                                                        }}
                                                        value={item?.quantity}
                                                        size='large'
                                                        min={1}
                                                        max={variantStock} />
                                                </td>
                                                <td className="align-middle text-center">
                                                    <p className="mb-0 fw-bold mr-xl-11" style={{ color: item?.notification ? 'red' : 'black' }}>{item?.notification ?? 'Còn hàng.'}</p>
                                                </td>
                                                <td className="align-middle text-center">
                                                    <p className="mb-0 fw-bold mr-xl-11" style={{ color: product?.status === 'deactive' ? 'gray' : 'black' }}>{Number(item?.price * item?.quantity).toLocaleString()} đ</p>
                                                </td>
                                                <td className="align-middle text-end pe-8">
                                                    <span role='button' onClick={async () => {
                                                        try {
                                                            let { statusText } = await axios.delete(`/api/cart/delete/${item.id}`);
                                                            if (statusText === 'OK') dispatch(setCart([...cart.filter(e => e.id != item.id)]))
                                                        } catch (error) {
                                                            console.log(error)
                                                        }
                                                    }} className="d-block text-secondary">
                                                        <i className="fa fa-times"></i>
                                                    </span>
                                                </td>
                                            </tr>
                                        )
                                    })}
                                    <tr>
                                        <td className='pt-5 pb-10 position-relative bg-body ps-0 left'>
                                            <span
                                                role='button'
                                                onClick={() => nav('/')}
                                                title='Countinue Shopping'
                                                className='btn btn-outline-dark me-8 text-nowrap my-5'
                                            >
                                                Quay về trang chủ
                                            </span>
                                            <button
                                                onClick={async () => {
                                                    try {
                                                        await axios.delete(`/api/cart/deleteuser/13`);
                                                        dispatch(setCart([...[]]))
                                                        nav('/')
                                                    } catch (error) {
                                                        console.log(error)
                                                    }
                                                }}
                                                type='button'
                                                value='Clear Shopping Cart'
                                                className='btn btn-link p-0 border-0 border-bottom border-secondary text-decoration-none rounded-0 my-5 fw-semibold '
                                            >
                                                <i className='fa fa-times me-3'></i>
                                                Xóa tất cả giỏ hàng hiện tại
                                            </button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </form>
                        <div className='row pt-8 pt-lg-11 pb-16 pb-lg-18'>
                            <div className='col-lg-4 pt-2'>
                            </div>
                            <div className='col-lg-4 pt-lg-2 pt-10'>
                            </div>
                            <div className='col-lg-4 pt-lg-0 pt-11'>
                                <div className='card border-0' style={{ boxShadow: '0 0 10px 0 rgba(0,0,0,0.1)' }}>
                                    <div className='card-body bg-transparent px-0 pt-5 pb-7 mx-9'>
                                        <div className='d-flex align-items-center justify-content-between fw-bold mb-7'>
                                            <span
                                                className='text-secondary text-body-emphasis'>Tổng tất cả sản phẩm:</span>
                                            <span
                                                className='d-block ml-auto text-body-emphasis fs-4 fw-bold'>{total.toLocaleString()} đ</span>
                                        </div>
                                        <span
                                            onClick={() => {
                                                const hasDeactiveProduct = cart.some(item => {
                                                    const product = products?.find(p => p.id === item.product_id);
                                                    return product?.status === 'deactive';
                                                });
                                                if (hasDeactiveProduct) {
                                                    // Nếu có sản phẩm deactive, hiển thị thông báo lỗi
                                                    dispatch(setNotification({
                                                        type: 'error',
                                                        message: 'Lỗi',
                                                        description: 'Có sản phẩm trong giỏ hàng đã bị ngừng bán. Vui lòng kiểm tra lại.',
                                                    }));
                                                } else {
                                                    // Nếu không có sản phẩm deactive, điều hướng đến trang thanh toán
                                                    nav('/checkout');
                                                }
                                            }}
                                            role='button'
                                            className='btn w-100 btn-dark btn-hover-bg-primary btn-hover-border-primary'
                                            title='Check Out'
                                        >
                                            Thanh toán
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}
        </>
    )
}

export default Cart
