import { clearCart } from '@/js/redux/cart';
import { Button, notification, Result, Skeleton } from 'antd';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import AddressModal from './AddressModal';
import AddressListModal from '@/js/components/Client/AddressListModal';
import { Spin } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';
import { Select } from 'antd';

const CheckOut = () => {
  const nav = useNavigate()
  const dispatch = useDispatch()
  const location = useLocation();
  const theme = useSelector(state => state.toggleMode.theme);
  const userInfo = useSelector(state => state.user.user);
  const userCart = useSelector(state => state.cart.userCart);
  const searchParams = new URLSearchParams(location.search);
  const isSuccess = searchParams.get('isSuccess')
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
  const [api, contextHolder] = notification.useNotification({ maxCount: 1 });
  const [selectedAddress, setSelectedAddress] = useState(undefined);
  const [loading, setLoading] = useState(true);
  const [spinning, setSpinning] = useState(false);
  const [vouchers, setVouchers] = useState();
  const [totalPrice, setTotalPrice] = useState()

  useEffect(() => {
    if (localStorage.getItem('cartHaveItem') <= 0 && !paymentMethod && !paramMethod) {
      nav('/')
    }
  }, [localStorage.getItem('cartHaveItem')])

  useEffect(() => {
    setTotalPrice(Number(userCart.reduce((total, item) => total + Number(item.total_price), 0)) + 50000)
  }, [userCart])

  const fetchVoucher = async () => {
    try {
      const { data } = await axios.get(`/api/vouchers?user_ids=${userInfo.id}`)
      if (data.length > 0) setVouchers(data)
    } catch (error) {
      console.log(error)
    }
  }

  const fetchAddress = async (isNew) => {
    try {
      const { data } = await axios.get(`/api/address/${userInfo.id}`);
      setAddresses(data);
      setLoading(false);
      if (data.message === "Không tìm thấy địa chỉ cho người dùng này") {
        setOpenAdd(true);
      } else {
        if (!isNew) {
          const newDefaultAddress = data.find(address => address.is_default === 1);
          setSelectedAddress(newDefaultAddress);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (userInfo) {
      fetchAddress(false);
      fetchVoucher();
      setPaymentMethod('cod');
    }
  }, [userInfo])

  const handleOpenModal = () => {
    setOpen(true);
  };

  const handleCloseModal = () => {
    if (!selectedAddress) {
      api.error({
        message: 'Vui lòng chọn địa chỉ nhận hàng',
        description: 'Bạn chưa chọn địa chỉ nhận hàng. Vui lòng chọn một địa chỉ trước khi đóng modal.',
        placement: 'topRight',
        duration: 1
      });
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
      })
      if (statusText === 'Created') {
        setSelectedAddress(data)
        fetchAddress(true);
        setOpenAdd(false)
      }
    } catch (error) {
      api.error({
        message: 'Có lỗi xảy ra',
        description: 'Đã xảy ra lỗi khi thêm địa chỉ. Vui lòng thử lại.',
        placement: 'topRight',
      });
    }
    // Bạn có thể cập nhật state hoặc gửi yêu cầu API tại đây
  };

  useEffect(() => {
    (async () => {
      if (userInfo) {
        if (isSuccess === 'done' && !hasCalledOrderApi) { // Kiểm tra biến trạng thái
          setOrderSuccess(true);
          const { data } = await axios.post('/api/orders/orders', {
            user_id: userInfo.id,
            address_id: paramAddress,
            payment_method: paramMethod,
            order_price: paramOrderPrice,
            order_code: paramOrderCode
          });
          setOrderId(data.order);
          dispatch(clearCart())
          setHasCalledOrderApi(true)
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
        order_price: userCart?.reduce((total, e) => {
          return total + (Number(e.price) * Number(e.quantity));
        }, 50000),
      };
      if (paymentMethod === 'vnpay') {
        let { data } = await axios.post('/api/vnpay_payment', orderData)
        if (data && data.data) {
          window.location.href = data.data;
        } else {
          notification.error({
            message: 'Có lỗi xảy ra',
            description: 'Đã xảy ra lỗi khi gửi yêu cầu thanh toán. Vui lòng thử lại sau.',
            placement: 'topRight',
          });
        }
      } else if (paymentMethod === 'cod') {
        setSpinning(true)
        const { data } = await axios.post('/api/orders/orders', orderData);
        setOrderId(data.order);
        setSpinning(false);
        setOrderSuccess(true);
        dispatch(clearCart());
        window.scrollTo(0, 0);
      }


    } catch (error) {
      console.log(error)
      notification.error({
        message: 'Có lỗi xảy ra',
        description: 'Đã xảy ra lỗi khi gửi yêu cầu đặt hàng. Vui lòng thử lại sau.',
        placement: 'topRight',
      });
    }
  };

  return loading ? (<Skeleton active />) : (
    <div>
      <Spin indicator={<LoadingOutlined style={{ fontSize: 50 }} />} spinning={spinning} fullscreen />
      {contextHolder}
      {orderSuccess ? (
        <Result
          status="success"
          title="Đặt hàng thành công!"
          // subTitle={`Cảm ơn bạn đã đặt hàng. Mã đơn hàng của bạn là: ${orderId.order_code}`}
          extra={[
            <Button
              key="home"
              onClick={() => nav('/')}
              style={{ backgroundColor: 'black', color: 'white' }}
            >
              Về trang chủ
            </Button>,
            <Button
              key="details"
              onClick={() => nav(`/order/detail/${orderId.id}`)}
            >
              Xem chi tiết đơn hàng
            </Button>,
          ]}
        />
      ) : (
        <div style={{ backgroundColor: theme === 'dark' ? '' : '#f5f5f5' }}>
          <AddressListModal
            open={open} // Prop open để kiểm soát trạng thái hiển thị modal
            onClose={() => setOpen(false)}
            addresses={addresses}
            onAdd={() => setOpenAdd(true)} // Hàm xử lý thêm địa chỉ
            selectedAddress={selectedAddress}
            setSelectedAddress={setSelectedAddress}
          />
          <section className="container pb-14 pb-lg-19 mt-5">
            <div className="text-center">
              <h2 className="mb-6">Thanh toán</h2>
            </div>
            <div className="container">
              <div className="row">
                <div className="col-12">
                  <div
                    style={{
                      background: 'white',
                      boxShadow: '0 1px 1px 0 rgba(0,0,0,.05)'
                    }}
                  >
                    <div style={{
                      width: '100%',
                      height: '3px',
                      backgroundSize: '116px 3px',
                      backgroundPositionX: '-30px',
                      backgroundImage: 'repeating-linear-gradient(45deg,#6fa6d6,#6fa6d6 33px,transparent 0,transparent 41px,#f18d9b 0,#f18d9b 74px,transparent 0,transparent 82px)'
                    }}></div>
                    <div style={{
                      padding: '28px 30px 24px',
                    }}>
                      <div className='d-flex justify-content-between align-items-center'>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          color: '#ee4d2d',
                          flex: '1 1 auto',
                          fontSize: '1.125rem',
                          marginBottom: '20px',
                          textTransform: 'capitalize'
                        }}>
                          <div className='d-flex align-items-center' style={{ marginRight: '9px' }}>
                            <svg
                              height="16"
                              viewBox="0 0 12 16"
                              width="12"
                              style={{
                                width: '12px',
                                height: '16px',
                                overflow: 'hidden',
                                color: '#ee4d2d',
                                fill: 'currentcolor',
                                display: 'inline-block',
                                position: 'relative'
                              }}>
                              <path
                                d="M6 3.2c1.506 0 2.727 1.195 2.727 2.667 0 1.473-1.22 2.666-2.727 2.666S3.273 7.34 3.273 5.867C3.273 4.395 4.493 3.2 6 3.2zM0 6c0-3.315 2.686-6 6-6s6 2.685 6 6c0 2.498-1.964 5.742-6 9.933C1.613 11.743 0 8.498 0 6z"
                                fillRule="evenodd">
                              </path>
                            </svg>
                          </div>
                          <h2 style={{ color: '#ee4d2d', fontSize: '21px', margin: 0 }}>Địa chỉ nhận hàng</h2>
                        </div>
                      </div>
                      <div className="d-flex align-items-center">
                        {selectedAddress ? (
                          <div className="d-flex align-items-center" style={{
                            fontSize: '1rem',
                            wordBreak: 'break-word'
                          }}>
                            {/* Name + Phone */}
                            <div style={{
                              fontWeight: 700,
                              color: '#222'
                            }}>
                              {`${selectedAddress?.recipient_name} (+84) ${selectedAddress?.phone_number}`}
                            </div>
                            {/* Name + Phone */}
                            {/* Address */}
                            <div style={{
                              marginLeft: '20px',
                              wordBreak: 'break-word',
                              color: 'rgba(0,0,0,.8)'
                            }}>
                              {`${selectedAddress?.street_address}, ${selectedAddress?.district}, ${selectedAddress?.city}`}
                            </div>
                            {/* Address */}
                            {selectedAddress.is_default === 1 ? (
                              <div style={{
                                border: '.5px solid',
                                borderRadius: '1px',
                                color: '#ee4d2d',
                                flexShrink: 0,
                                fontSize: '10px',
                                marginLeft: '1.5em',
                                padding: '2px 5px',
                                textTransform: 'capitalize'
                              }}>
                                Mặc định
                              </div>
                            ) : ''}
                          </div>
                        ) : ''}
                        <button
                          onClick={handleOpenModal}
                          style={{
                            color: '#4080ee',
                            cursor: 'pointer',
                            textTransform: 'capitalize',
                            background: 'none',
                            border: 'none',
                            display: 'block',
                            margin: '0 0 0 2.5rem',
                            padding: 0,
                            textAlign: 'center'
                          }}>Thay đổi</button>
                        <AddressModal
                          open={openAdd}
                          onClose={handleCloseModal}
                          onSave={handleSaveAddress}
                          forceDefault={addresses.length > 0 ? false : true}
                        />
                      </div>
                    </div>
                  </div>
                  <div style={{
                    boxShadow: '0 1px 1px 0 rgba(0,0,0,.05)',
                    marginTop: '12px'
                  }}>
                    <div className="d-flex align-items-center" style={{
                      background: 'white',
                      boxShadow: '0 1px 1px 0 rgba(0,0,0,.09)',
                      height: '50px',
                      padding: '24px 30px 0'
                    }}>
                      <div style={{
                        color: 'rgba(0,0,0,.54)',
                        fontSize: '14px',
                        height: '30px',
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                      }}>
                        <div style={{
                          flex: 4,
                          textAlign: 'left'
                        }}>
                          <h2 style={{
                            display: 'flex',
                            color: '#222',
                            alignItems: 'center',
                            fontSize: '25px'
                          }}>Sản phẩm</h2>
                        </div>
                        <div style={{
                          textAlign: 'center',
                          flex: 2
                        }} />
                        <div style={{
                          textAlign: 'right',
                          flex: 2
                        }}>Đơn giá</div>
                        <div style={{
                          textAlign: 'right',
                          flex: 2
                        }}>Số lượng</div>
                        <div style={{
                          textAlign: 'right',
                          flex: 2
                        }}>Thành tiền</div>
                      </div>
                    </div>
                    <div style={{
                      background: 'white',
                      borderRadius: '3px',
                      boxShadow: '0 1px 1px 0 rgba(0,0,0, .09)'
                    }}>
                      <div style={{
                        background: 'white',
                        borderRadius: '3px',
                        position: 'relative',
                      }}>
                        <div style={{
                          borderBottom: '.5px solid rgba(0,0,0,.09)',
                          paddingBottom: '20px'
                        }}>
                          {/* Map Product Here */}
                          {userCart?.map(cart => {
                            return (
                              <div key={cart.id} style={{
                                color: '#222',
                                display: 'flex',
                                fontSize: '14px',
                                margin: '0 30px',
                                minHeight: '55px',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                marginBottom: '10px'
                              }}>
                                <div style={{
                                  justifyContent: 'flex-start',
                                  flex: 4,
                                  alignItems: 'center',
                                  display: 'flex',
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis'
                                }}>
                                  <picture className="UkIsx8">
                                    <img width={70} height={70} loading="lazy" style={{ border: 0 }} src={`/storage/${cart?.product.image}`} alt="product image" />
                                  </picture>
                                  <span style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'center',
                                    margin: '0 15px',
                                    overflow: 'hidden'
                                  }}>
                                    {/* Name here */}
                                    <span style={{
                                      overflow: 'hidden',
                                      textOverflow: 'ellipsis',
                                      whiteSpace: 'nowrap'
                                    }}>{cart.product.name}</span>
                                    {/* Name here */}
                                  </span>
                                </div>
                                <div style={{
                                  alignItems: 'center',
                                  display: 'flex',
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                  color: '#929292',
                                  flex: 2,
                                  justifyContent: 'flex-start'
                                }}>
                                  <span style={{
                                    overflow: 'hidden',
                                    paddingLeft: '13px',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap'
                                  }}>Màu: {cart.color.charAt(0).toUpperCase() + cart.color.slice(1)}, Cỡ: {cart.size}</span>
                                </div>
                                <div style={{
                                  alignItems: 'center',
                                  display: 'flex',
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                  justifyContent: 'flex-end',
                                  flex: 2
                                }}>₫{Number(cart.price).toLocaleString()}</div>
                                <div style={{
                                  alignItems: 'center',
                                  display: 'flex',
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                  flex: 2,
                                  justifyContent: 'flex-end'
                                }}>{cart.quantity}</div>
                                <div style={{
                                  alignItems: 'center',
                                  display: 'flex',
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                  flex: 2,
                                  justifyContent: 'flex-end',
                                  fontWeight: 500
                                }}>₫{Number(cart.total_price).toLocaleString()}</div>
                              </div>
                            )
                          })}
                          {/* Map Product Here */}
                        </div>
                      </div>
                      <div style={{
                        backgroundColor: 'white',
                        display: 'flex',
                        flexDirection: 'column',
                        padding: '15px 0',
                      }}>
                        <div style={{
                          display: 'flex',
                          justifyContent: 'flex-end',
                          alignItems: 'center',
                        }}>
                          <h3 style={{ color: 'rgba(0,0,0,.54)', fontSize: '13px', margin: 0 }}>
                            <div>Tổng số tiền ({userCart?.length} sản phẩm):</div>
                          </h3>
                          <div style={{
                            fontWeight: 500,
                            color: '#ee4d2d',
                            fontSize: '20px !important',
                            height: 40,
                            minWidth: 100,
                            padding: '0 25px 0 10px',
                            justifyContent: 'flex-end',
                            display: 'flex',
                            alignItems: 'center',
                          }}>₫{Number(userCart.reduce((total, item) => total + Number(item.total_price), 0)).toLocaleString()}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mb-3" style={{ borderRadius: '3px', boxShadow: '0 1px 0 0 rgba(0,0,0,.05)' }}>
                    <div className="mt-4" style={{ background: '#fff', marginTop: '20px' }}>
                      <div className="d-flex align-items-center" style={{
                        boxSizing: 'border-box',
                        minHeight: '5.625rem',
                        paddingLeft: '1.875rem',
                        paddingRight: '1.875rem',
                        borderBottom: '.0625rem solid rgba(0,0,0,.05)',
                        paddingTop: '.625rem',
                        paddingBottom: '1.25rem',
                        position: 'relative'
                      }}>
                        <div className="d-flex" style={{
                          color: '#222',
                          fontSize: '1.125rem',
                          width: '12.5rem',
                          flex: '0 0 12.5rem'
                        }}>Phương thức thanh toán</div>
                        <div className="d-flex align-items-center" role="radiogroup">
                          <span>
                            <button
                              onClick={() => setPaymentMethod('vnpay')}
                              style={{
                                alignItems: 'center',
                                background: '#fff',
                                border: `1px solid ${paymentMethod !== 'vnpay' ? 'rgba(0,0,0,.09)' : '#ee4d2d'}`,
                                borderRadius: '2px',
                                boxSizing: 'border-box',
                                color: `${paymentMethod !== 'vnpay' ? 'rgba(0,0,0,.8)' : '#ee4d2d'}`,
                                cursor: 'pointer',
                                display: 'inline-flex',
                                justifyContent: 'center',
                                marginRight: 8,
                                minHeight: '2.125rem',
                                minWidth: '5rem',
                                outline: 0,
                                overflow: 'visible',
                                padding: '.25rem .75rem',
                                position: 'relative',
                                textAlign: 'left',
                                wordBreak: 'break-word',
                                height: `${paymentMethod !== 'vnpay' ? '' : '2.5rem'}`,
                                fontWeight: `${paymentMethod !== 'vnpay' ? 'normal' : 500}`
                              }}
                              tabIndex="0"
                              role="radio"
                              aria-label="Ví ShopeePay"
                              aria-disabled="false"
                              aria-checked="false"
                            >
                              Ví VNPAY
                              {paymentMethod != 'vnpay' ? '' : (
                                <div className='shopee-tick' style={{
                                  bottom: 0,
                                  height: '.9375rem',
                                  overflow: 'hidden',
                                  position: 'absolute',
                                  right: 0,
                                  width: '.9375rem'
                                }}>
                                  <svg
                                    enableBackground="new 0 0 12 12"
                                    viewBox="0 0 12 12" x="0" y="0"
                                    style={{
                                      bottom: 0,
                                      color: '#fff',
                                      fontSize: 8,
                                      position: 'absolute',
                                      right: 0,
                                      overflow: 'hidden',
                                      display: 'inline-block',
                                      height: '1em',
                                      width: '1em',
                                      fill: 'currentcolor'
                                    }}
                                  >
                                    <g>
                                      <path d="m5.2 10.9c-.2 0-.5-.1-.7-.2l-4.2-3.7c-.4-.4-.5-1-.1-1.4s1-.5 1.4-.1l3.4 3 5.1-7c .3-.4 1-.5 1.4-.2s.5 1 .2 1.4l-5.7 7.9c-.2.2-.4.4-.7.4 0-.1 0-.1-.1-.1z"></path>
                                    </g>
                                  </svg>
                                </div>
                              )}
                            </button>
                          </span>
                          <span>
                            <button
                              onClick={() => setPaymentMethod('cod')}
                              style={{
                                alignItems: 'center',
                                background: '#fff',
                                border: `1px solid ${paymentMethod !== 'cod' ? 'rgba(0,0,0,.09)' : '#ee4d2d'}`,
                                borderRadius: '2px',
                                boxSizing: 'border-box',
                                color: `${paymentMethod !== 'cod' ? 'rgba(0,0,0,.8)' : '#ee4d2d'}`,
                                cursor: 'pointer',
                                display: 'inline-flex',
                                justifyContent: 'center',
                                marginRight: 8,
                                minHeight: '2.125rem',
                                minWidth: '5rem',
                                outline: 0,
                                overflow: 'visible',
                                padding: '.25rem .75rem',
                                position: 'relative',
                                textAlign: 'left',
                                wordBreak: 'break-word',
                                height: `${paymentMethod !== 'cod' ? '' : '2.5rem'}`,
                                fontWeight: `${paymentMethod !== 'cod' ? 'normal' : 500}`
                              }}
                              tabIndex="0"
                              role="radio"
                              aria-label="Thanh toán khi nhận hàng"
                              aria-disabled="false"
                              aria-checked="true"
                            >
                              Thanh toán khi nhận hàng
                              {paymentMethod != 'cod' ? '' : (
                                <div className='shopee-tick' style={{
                                  bottom: 0,
                                  height: '.9375rem',
                                  overflow: 'hidden',
                                  position: 'absolute',
                                  right: 0,
                                  width: '.9375rem'
                                }}>
                                  <svg
                                    enableBackground="new 0 0 12 12"
                                    viewBox="0 0 12 12" x="0" y="0"
                                    style={{
                                      bottom: 0,
                                      color: '#fff',
                                      fontSize: 8,
                                      position: 'absolute',
                                      right: 0,
                                      overflow: 'hidden',
                                      display: 'inline-block',
                                      height: '1em',
                                      width: '1em',
                                      fill: 'currentcolor'
                                    }}
                                  >
                                    <g>
                                      <path d="m5.2 10.9c-.2 0-.5-.1-.7-.2l-4.2-3.7c-.4-.4-.5-1-.1-1.4s1-.5 1.4-.1l3.4 3 5.1-7c .3-.4 1-.5 1.4-.2s.5 1 .2 1.4l-5.7 7.9c-.2.2-.4.4-.7.4 0-.1 0-.1-.1-.1z"></path>
                                    </g>
                                  </svg>
                                </div>
                              )}
                            </button>
                          </span>
                        </div>
                      </div>
                    </div>
                    <div style={{
                      background: '#fffefb',
                      borderTop: '1px solid #f1f0ed',
                      boxShadow: '0 1px 1px 0 rgba(0, 0, 0, .05)',
                      display: 'grid',
                      gridTemplateColumns: '1fr max-content max-content',
                      gridTemplateRows: 'auto',
                      paddingTop: '15px',
                      gridColumnGap: '10px'
                    }}
                      className="container" aria-live="polite">
                      <div className='d-flex align-items-center gap-5'>
                        {vouchers ? (
                          <>
                            <div style={{ color: 'black' }}>Chọn mã voucher giảm giá:</div>
                            <Select
                              showSearch
                              allowClear
                              optionFilterProp='label'
                              options={[...vouchers?.map(item => ({
                                value: item.discount_code,
                                label: `${item.is_special ? 'Mã đặc biệt - ' : ''} ${item.discount_code} - Giảm ${item.type === 'percent' ? `${Number(item.value).toFixed(0)}%` : `₫${Number(item.value).toLocaleString()}`} ${item.fixed > 0 ? `- Giảm tối đa ₫${Number(item.fixed).toLocaleString()}` : ''}`,
                              }))]}
                              onChange={async (value) => {
                                const basePrice = Number(userCart.reduce((total, item) => total + Number(item.total_price), 0)) + 50000;
                                setTotalPrice(basePrice);
                                if (value) {
                                  try {
                                    const { data } = await axios.post(`/api/vouchers/apply-voucher`, {
                                      discount_code: value,
                                      order_price: basePrice,
                                      user_id: userInfo.id,
                                      is_order: false
                                    })
                                    setTotalPrice(prev => prev - data.discount)
                                  } catch (error) {
                                    console.log(error)
                                  }
                                }
                              }}
                              style={{
                                width: '50%',
                              }}
                            />
                          </>
                        ) : ''}
                      </div>
                      <div className='d-flex flex-column'>
                        <div className='d-flex align-items-center justify-content-between'>
                          <h3 style={{
                            color: 'rgba(0,0,0,.54)',
                            fontSize: 13,
                            display: 'flex',
                            alignItems: 'center',
                            margin: 0
                          }}>Tổng tiền hàng:</h3>
                          <div style={{
                            color: 'rgba(0,0,0,.54)',
                            fontSize: 14,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'flex-end',
                            height: 40,
                            minWidth: 100,
                            padding: '0 25px 0 10px'
                          }}>₫{Number(userCart.reduce((total, item) => total + Number(item.total_price), 0)).toLocaleString()}</div>
                        </div>
                        <div className='d-flex align-items-center justify-content-between'>
                          <h3 style={{
                            color: 'rgba(0,0,0,.54)',
                            fontSize: 13,
                            display: 'flex',
                            alignItems: 'center',
                            margin: 0
                          }}>Tổng tiền phí vận chuyển:</h3>
                          <div style={{
                            color: 'rgba(0,0,0,.54)',
                            fontSize: 14,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'flex-end',
                            height: 40,
                            minWidth: 100,
                            padding: '0 25px 0 10px'
                          }}>₫50,000</div>
                        </div>
                        <div className='d-flex align-items-center justify-content-between gap-5'>
                          <h3 style={{
                            color: 'rgba(0,0,0,.54)',
                            fontSize: 13,
                            display: 'flex',
                            alignItems: 'center',
                            margin: 0
                          }}>Tổng thanh toán:</h3>
                          <div style={{
                            color: 'black',
                            fontSize: 28,
                            fontWeight: 500,
                            height: 50,
                            minWidth: 100,
                            padding: '0 25px 0 10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'flex-end'
                          }}>₫{totalPrice.toLocaleString()}</div>
                        </div>
                      </div>
                      <div
                        style={{
                          gridColumnEnd: 4,
                          gridColumnStart: 1,
                          msGridColumnSpan: 3,
                          gridRowEnd: 33,
                          gridRowStart: 32,
                          msGridRowSpan: 1,
                          alignItems: 'center',
                          borderTop: '1px dashed rgba(0,0,0,.09)',
                          display: 'flex',
                          justifyContent: 'flex-end',
                          margin: '10px 0 0',
                          minHeight: '95px',
                          padding: '0 30px',
                        }}
                        className="d-flex justify-content-end" // Bootstrap classes for flex and justify-content
                      >
                        <div style={{ flex: 1, padding: '40px 25px 32px 0' }}>
                          <div style={{
                            padding: '0 15px',
                            color: 'rgba(0,0,0,.54)',
                            fontSize: 14,
                            backgroundColor: '#fffdf8'
                          }}>
                            Nhấn "Đặt hàng" đồng nghĩa với việc bạn đồng ý tuân theo <a style={{ color: '#4080ee', cursor: 'pointer', backgroundColor: 'initial' }}>Điều khoản của chúng tôi</a>
                          </div>
                        </div>
                        <button style={{
                          background: '#ee4d2d',
                          color: '#fff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: '1px solid rgba(0,0,0,.09)',
                          borderRadius: '2px !important',
                          boxShadow: '0 1px 1px 0 rgba(0,0,0,.03)',
                          outline: 'none',
                          fontWeight: 400,
                          fontSize: 16,
                          padding: '12px 14px',
                          alignSelf: 'center !important',
                          height: 40,
                          width: 210,
                          textTransform: 'none !important',
                          margin: 0
                        }}
                          onClick={handlePayment}>Đặt hàng</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

      )
      }
    </div >
  );
};

export default CheckOut;
