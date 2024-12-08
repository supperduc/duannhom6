import AddressListModal from '@/js/components/Client/AddressListModal';
import { clearCart } from '@/js/redux/cart';
import { setNotification } from '@/js/redux/notification'; // Đường dẫn chính xác
import { LoadingOutlined } from '@ant-design/icons';
import { Button, Radio, Result, Skeleton, Spin } from 'antd';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import AddressModal from './AddressModal';

const CheckOut = () => {
  const nav = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const userInfo = useSelector(state => state.user.user);
  const userCart = useSelector(state => state.cart.userCart);
  const searchParams = new URLSearchParams(location.search);
  const isSuccess = searchParams.get('isSuccess');
  const paramMethod = searchParams.get('payment_method');
  const paramAddress = searchParams.get('address_id');
  const paramOrderPrice = searchParams.get('order_price');
  const paramOrderCode = searchParams.get('vnp_TxnRef');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [hasCalledOrderApi, setHasCalledOrderApi] = useState(false);
  const [open, setOpen] = useState(false);
  const [openAdd, setOpenAdd] = useState(false);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(undefined);
  const [loading, setLoading] = useState(true);
  const [spinning, setSpinning] = useState(false);
  const [vouchers, setVouchers] = useState();
  const [totalPrice, setTotalPrice] = useState();
  const [voucherSale, setVoucherSale] = useState(0);
  const [voucherCode, setVoucherCode] = useState('');
  const [shipping, setShipping] = useState(20000);

  useEffect(() => {
    setTotalPrice(Number(userCart.reduce((total, item) => total + Number(item.total_price), 0)) + shipping);
  }, [userCart, shipping]);

  const fetchVoucher = async () => {
    try {
      const { data } = await axios.get(`/api/vouchers?user_ids=${userInfo.id}`);
      if (data.length > 0) setVouchers(data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchAddress = async (isNew) => {
    try {
      const { data } = await axios.get(`/api/address/${userInfo.id}`);
      if (data.message === "Không tìm thấy địa chỉ cho người dùng này") {
        setOpenAdd(true);
      } else {
        setAddresses(data);
        if (!isNew) {
          const newDefaultAddress = data.find(address => address.is_default === 1);
          setSelectedAddress(newDefaultAddress);
          const res = await axios.post(`/api/calculate-shipping-fee`, {
            address_id: newDefaultAddress.id
          });
          setShipping(Math.floor(res.data.shipping_fee));
        }
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchShip = async (address_id) => {
    setOpen(false);
    setLoading(true);
    try {
      const { data } = await axios.post(`/api/calculate-shipping-fee`, {
        address_id: address_id
      });
      setShipping(Math.floor(data.shipping_fee));
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (selectedAddress) {
      fetchShip(selectedAddress.id);
    }
  }, [selectedAddress]);

  useEffect(() => {
    if (userInfo) {
      fetchAddress(false);
      fetchVoucher();
      setPaymentMethod('cod');
    }
  }, [userInfo]);

  const handleOpenModal = () => {
    setOpen(true);
  };

  const handleCloseModal = () => {
    if (!selectedAddress) {
      dispatch(setNotification({
        type: 'error',
        message: 'Vui lòng chọn địa chỉ nhận hàng',
        description: 'Bạn chưa chọn địa chỉ nhận hàng. Vui lòng chọn một địa chỉ trước khi đóng modal.',
      }));
      return;
    }
    setOpenAdd(false);
  };

  const handleSaveAddress = async (newAddress) => {
    try {
      let { data, statusText } = await axios.post(`/api/address`, {
        ...newAddress,
        user_id: userInfo.id,
        city: newAddress.address[0],
        district: newAddress.address[1],
        is_default: newAddress.is_default ? 1 : 0
      });
      if (statusText === 'Created') {
        setSelectedAddress(data);
        fetchAddress(true);
        setOpenAdd(false);
      }
    } catch (error) {
      dispatch(setNotification({
        type: 'error',
        message: 'Có lỗi xảy ra',
        description: 'Đã xảy ra lỗi khi thêm địa chỉ. Vui lòng thử lại.',
      }));
    }
  };

  useEffect(() => {
    (async () => {
      if (userInfo) {
        if (isSuccess === 'done' && !hasCalledOrderApi) {
          setOrderSuccess(true);
          const { data } = await axios.post('/api/orders/orders', {
            user_id: userInfo.id,
            address_id: paramAddress,
            payment_method: paramMethod,
            order_price: paramOrderPrice,
            order_code: paramOrderCode
          });
          setOrderId(data.order);
          dispatch(clearCart());
          setHasCalledOrderApi(true);
        }
      }
    })();
  }, [userInfo]);

  const handlePayment = async () => {
    try {
      const orderData = {
        payment_method: paymentMethod,
        address_id: selectedAddress.id,
        user_id: userInfo.id,
        order_price: totalPrice,
      };
      if (paymentMethod === 'vnpay') {
        let { data } = await axios.post('/api/vnpay_payment', orderData);
        if (data && data.data) {
          window.location.href = data.data;
        } else {
          dispatch(setNotification({
            type: 'error',
            message: 'Có lỗi xảy ra',
            description: 'Đã xảy ra lỗi khi gửi yêu cầu thanh toán. Vui lòng thử lại sau.',
          }));
        }
      } else if (paymentMethod === 'cod') {
        setSpinning(true);
        const { data } = await axios.post('/api/orders/orders', orderData);
        if (voucherSale !== 0) {
          await axios.post('/api/vouchers/apply-voucher', {
            discount_code: voucherCode,
            order_price: totalPrice,
            user_id: userInfo.id,
            is_order: true
          });
        }
        setOrderId(data.order);
        setOrderSuccess(true);
        setTimeout(() => {
          window.scrollTo(0, 0);
        }, 0);
        dispatch(clearCart());
      }
    } catch (error) {
      dispatch(setNotification({
        type: 'error',
        message: 'Có lỗi xảy ra',
        description: error.response.data.error,
      }));
    } finally {
      setSpinning(false);
    }
  };

  return loading ? (
    <Skeleton active />
  ) : (
    <div>
      <Spin
        spinning={spinning}
        fullscreen
        indicator={
          <LoadingOutlined
            style={{
              fontSize: 48,
            }}
            spin
          />
        }
      />
      {orderSuccess ? (
        <Result
          status="success"
          title="Đặt hàng thành công!"
          extra={[
            <Button
              key="home"
              onClick={() => nav('/')}
              className="btn btn-dark"
            >
              Về trang chủ
            </Button>,
            <Button
              key="details"
              onClick={() => nav(`/order/detail/${orderId.id}`)}
              className="btn btn-primary"
            >
              Xem chi tiết đơn hàng
            </Button>,
          ]}
        />
      ) : (
        <>
          <div className="bg-light">
            <AddressListModal
              open={open}
              onClose={() => setOpen(false)}
              addresses={addresses}
              onAdd={() => setOpenAdd(true)}
              selectedAddress={selectedAddress}
              setSelectedAddress={setSelectedAddress}
            />
            <section className="position-relative pb-2 mb-12">
              <div className="bg-secondary mb-3">
                <div className="container">
                  <nav className="py-4" aria-label="breadcrumb">
                    <ol className="breadcrumb justify-content-center py-1 mb-0">
                      <li className="breadcrumb-item">
                        <span title="Home" role='button' onClick={() => nav('/')}>Trang chủ</span>
                      </li>
                      <li className="breadcrumb-item active" aria-current="page">Thanh toán</li>
                    </ol>
                  </nav>
                </div>
              </div>
            </section>
            <section className="container pb-14 pb-lg-19 mt-5">
              <div className="text-center">
                <h2 className="mb-6">Thanh toán</h2>
              </div>
              <div className="container">
                <div className="row">
                  <div className="col-12">
                    <div className="bg-white shadow-sm">
                      <div className="border-top border-3" style={{ background: '#f8f9fa' }}></div>
                      <div className="p-4">
                        <div className='d-flex justify-content-between align-items-center'>
                          <div className='d-flex align-items-center text-danger flex-grow-1 mb-3'>
                            <h2 className="text-success">Địa chỉ nhận hàng</h2>
                          </div>
                        </div>
                        <div className="d-flex align-items-center">
                          {selectedAddress ? (
                            <div className="d-flex align-items-center" style={{ fontSize: '1rem' }}>
                              <div className="fw-bold text-dark">
                                {`${selectedAddress?.recipient_name} (+84) ${selectedAddress?.phone_number}`}
                              </div>
                              <div className="ms-3 text-muted">
                                {`${selectedAddress?.street_address}, ${selectedAddress?.district}, ${selectedAddress?.city}`}
                              </div>
                              {selectedAddress.is_default === 1 && (
                                <div className="border border-1 rounded text-primary ms-3" style={{ fontSize: '10px' }}>
                                  Mặc định
                                </div>
                              )}
                            </div>
                          ) : ''}
                          <button
                            onClick={handleOpenModal}
                            className="btn btn-link text-primary ms-3"
                          >
                            Thay đổi
                          </button>
                          <AddressModal
                            open={openAdd}
                            onClose={handleCloseModal}
                            onSave={handleSaveAddress}
                            forceDefault={addresses.length > 0 ? false : true}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="mb-3 shadow-sm">
                      <div className="mt-4 bg-white">
                        <div className="d-flex align-items-center border-bottom p-3">
                          <div className="text-dark fw-bold" style={{ flex: '0 0 12.5rem' }}>Sản phẩm</div>
                          <div className="text-center" style={{ flex: 2 }}>Đơn giá</div>
                          <div className="text-center" style={{ flex: 2 }}>Số lượng</div>
                          <div className="text-center" style={{ flex: 2 }}>Thành tiền</div>
                        </div>
                        <div className="bg-white">
                          {userCart?.map(cart => (
                            <div key={cart.id} className="d-flex align-items-center border-bottom p-2">
                              <div className="d-flex align-items-center flex-grow-1">
                                <img width={70} height={70} loading="lazy" className="border-0" src={`/storage/${cart?.product.image[0]}`} alt="product" />
                                <span className="ms-3 d-flex flex-column justify-content-center">
                                  <span className="text-truncate">{cart.product.name}</span>
                                </span>
                              </div>
                              <div className="text-center">{`₫${Number(cart.price).toLocaleString()}`}</div>
                              <div className="text-center">{cart.quantity}</div>
                              <div className="text-center fw-bold">{`₫${Number(cart.total_price).toLocaleString()}`}</div>
                            </div>
                          ))}
                        </div>
                        <div className="d-flex justify-content-between p-3">
                          <h3 className="text-muted">Tổng số tiền ({userCart?.length} sản phẩm):</h3>
                          <div className="fw-bold">{`₫${Number(userCart.reduce((total, item) => total + Number(item.total_price), 0)).toLocaleString()}`}</div>
                        </div>
                      </div>
                    </div>
                    <div className="mb-3 shadow-sm">
                      <div className="mt-4 bg-white">
                        ```javascript
                        <div className="d-flex align-items-center border-bottom p-3">
                          <div className="text-dark fw-bold" style={{ flex: '0 0 12.5rem' }}>Phương thức thanh toán</div>
                          <div className="text-center" style={{ flex: 2 }}>
                            <Radio.Group onChange={(e) => setPaymentMethod(e.target.value)} value={paymentMethod}>
                              <Radio value="cod">Thanh toán khi nhận hàng</Radio>
                              <Radio value="vnpay">Thanh toán qua VNPAY</Radio>
                            </Radio.Group>
                          </div>
                        </div>
                        <div className="d-flex justify-content-between p-3">
                          <h3 className="text-muted">Tổng tiền hàng:</h3>
                          <div className="fw-bold">{`₫${Number(userCart.reduce((total, item) => total + Number(item.total_price), 0)).toLocaleString()}`}</div>
                        </div>
                        <div className="d-flex justify-content-between p-3">
                          <h3 className="text-muted">Phí vận chuyển:</h3>
                          <div className="fw-bold">{`₫${Number(shipping).toLocaleString()}`}</div>
                        </div>
                        <div className="d-flex justify-content-between p-3">
                          <h3 className="text-muted">Tổng tiền thanh toán:</h3>
                          <div className="fw-bold">{`₫${Number(totalPrice).toLocaleString()}`}</div>
                        </div>
                      </div>
                    </div>
                    <div className="d-flex justify-content-end">
                      <Button
                        type="primary"
                        onClick={handlePayment}
                        className="btn btn-primary"
                      >
                        Thanh toán
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </>
      )}
    </div>
  );
};

export default CheckOut;