import AddressListModal from '@/js/components/Client/AddressListModal';
import { clearCart } from '@/js/redux/cart';
import { setNotification } from '@/js/redux/notification';
import { LoadingOutlined } from '@ant-design/icons';
import { Button, Form, Radio, Result, Select, Skeleton, Spin } from 'antd';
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
  const token = useSelector(state => state.user.accessToken);
  const userCart = useSelector(state => state.cart.userCart);
  const searchParams = new URLSearchParams(location.search);
  const [form] = Form.useForm();
  const isSuccess = searchParams.get('isSuccess');
  const [paymentMethod, setPaymentMethod] = useState('');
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
  const [shipping, setShipping] = useState(0);

  useEffect(() => {
    if (!userInfo) {
      dispatch(setNotification({
        type: 'error',
        message: 'Lỗi',
        description: 'Bạn cần phải đăng nhập để thanh toán!'
      }))
      nav('/')
    }
  }, [location])

  useEffect(() => {
    if (userCart.find(item => item.notification)) {
      dispatch(setNotification({
        type: 'error',
        message: 'Có sản phẩm không hoạt động trong giỏ hàng',
        description: 'Vui lòng kiểm tra lại giỏ hàng của bạn.',
      }));
      nav('/'); // Điều hướng về trang chủ
    }
  }, [userCart, dispatch, nav]);

  const fetchVoucher = async (price) => {
    try {
      const { data } = await axios.get(`/api/vouchers?user_ids=${userInfo.id}`, {
        headers: {
          Authorization: `Bearer ${token.split('|')[1]}`
        }
      });
      if (data.data.length > 0) {
        const eligibleVouchers = data.data.filter(voucher => {
          return voucher.condition <= price;
        });

        if (eligibleVouchers.length > 0) {
          setVouchers(eligibleVouchers);
        }
      }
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
        }
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchShip = async (address_id, total_price, total_quantity) => {
    setOpen(false);
    setSpinning(true);
    try {
      const { data } = await axios.post(`/api/calculate-shipping-fee`, {
        address_id: address_id,
        order_price: total_price,
        quantity: total_quantity
      });
      setShipping(data.shipping_fee);
    } catch (error) {
      console.log(error);
    } finally {
      setSpinning(false);
    }
  };

  // useEffect(() => {
  //   if (selectedAddress) {
  //     fetchShip(selectedAddress.id);
  //   }
  // }, [selectedAddress]);

  useEffect(() => {
    if (userInfo) {
      fetchAddress(false);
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
        if (isSuccess === 'true' && !hasCalledOrderApi) {
          const storedOrderData = JSON.parse(localStorage.getItem('orderData'));

          setSpinning(true);
          const { data } = await axios.post('/api/orders/orders', {
            user_id: userInfo.id,
            ...storedOrderData
          });
          setOrderId(data.order);
          if (storedOrderData.discount != 0) {
            await axios.post('/api/vouchers/apply-voucher', {
              discount_code: storedOrderData.discount_code,
              order_price: storedOrderData.order_price,
              user_id: userInfo.id,
              is_order: true
            });
          }
          dispatch(clearCart());
          setHasCalledOrderApi(true);
          setSpinning(false)
        }
      }
    })();
  }, [userInfo]);

  const vnpayment = async (orderData) => {
    setSpinning(true)
    try {
      let { data } = await axios.post('/api/vnpay_payment', { ...orderData, discountCode: voucherCode, user_id: userInfo.id });
      if (data && data.data) {
        window.location.href = data.data;
      }
    } catch (error) {
      dispatch(setNotification({
        type: 'error',
        message: 'Có lỗi xảy ra',
        description: error.response.data.error || 'Đã xảy ra lỗi khi gửi yêu cầu thanh toán. Vui lòng thử lại sau.',
      }));
    } finally {
      setSpinning(false)
    }
  }

  const handlePayment = async () => {
    try {
      const orderData = {
        payment_method: paymentMethod,
        address_id: selectedAddress.id,
        user_id: userInfo.id,
        order_price: totalPrice + shipping - voucherSale,
        shipping: shipping,
        discount: voucherSale
      };
      if (paymentMethod === 'vnpay') {
        localStorage.setItem('orderData', JSON.stringify({ ...orderData, discount_code: voucherCode }));
        vnpayment(orderData)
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
        setTimeout(() => {
          window.scrollTo(0, 0);
        }, 0);
        nav('/checkout?isSuccess=true')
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

  useEffect(() => {
    if (userCart) {
      const totalPriceValue = Math.max(0, Number(userCart.reduce((total, item) => total + Number(item.total_price), 0)) + shipping);
      setTotalPrice(totalPriceValue);
      fetchVoucher(totalPriceValue);
      setVoucherCode('');
      setVoucherSale(0);
      form.resetFields();
    }
  }, [userCart, shipping]);

  useEffect(() => {
    if (selectedAddress && userCart.length > 0) {
      const totalPriceValue = Number(userCart.reduce((total, item) => total + Number(item.total_price), 0)) + shipping;
      const totalQuantityValue = userCart.reduce((total, item) => total + item.quantity, 0);
      fetchShip(selectedAddress.id, totalPriceValue, totalQuantityValue);
    }
  }, [userCart, selectedAddress]); // Chỉ gọi fetchShip khi userCart hoặc selectedAddress thay đổi

  return loading ? (<Skeleton active />) : (
    <div>
      {isSuccess === 'true' ? (
        <Result
          status="success"
          title="Đặt hàng thành công!"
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
              onClick={() => nav(`/order/detail/${orderId.id} `)}
            >
              Xem chi tiết đơn hàng
            </Button>,
          ]}
        />
      ) : isSuccess === 'false' ? (
        <Result
          status="error"
          title="Lỗi thanh toán"
          subTitle="Thanh toán không thành công. Vui lòng kiểm tra lại thông tin và thử lại."
          extra={[
            <Button
              key="home"
              onClick={() => nav('/')}
              style={{ backgroundColor: 'black', color: 'white' }}
            >
              Về trang chủ
            </Button>,
          ]}
        />
      ) : (
        <>
          <Spin indicator={<LoadingOutlined style={{ fontSize: 50 }} />} spinning={spinning} fullscreen />
          <div style={{ backgroundColor: '#f5f5f5' }}>
            <AddressListModal
              open={open} // Prop open để kiểm soát trạng thái hiển thị modal
              onClose={() => setOpen(false)}
              addresses={addresses}
              onAdd={() => setOpenAdd(true)} // Hàm xử lý thêm địa chỉ
              selectedAddress={selectedAddress}
              setSelectedAddress={setSelectedAddress}
            />
            <section className="z-index-2 position-relative pb-2 mb-12">
              <div className="bg-body-secondary mb-3">
                <div className="container">
                  <nav className="py-4 lh-30px" aria-label="breadcrumb">
                    <ol className="breadcrumb justify-content-center py-1 mb-0">
                      <li className="breadcrumb-item"><span title="Home" role='button' onClick={() => nav('/')}>Trang chủ</span></li>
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
                                  color: 'green',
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
                            <h2 style={{ color: 'green', fontSize: '21px', margin: 0 }}>Địa chỉ nhận hàng</h2>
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
                                {`${selectedAddress?.recipient_name} (+84) ${selectedAddress?.phone_number} `}
                              </div>
                              {/* Name + Phone */}
                              {/* Address */}
                              <div style={{
                                marginLeft: '20px',
                                wordBreak: 'break-word',
                                color: 'rgba(0,0,0,.8)'
                              }}>
                                {`${selectedAddress?.street_address}, ${selectedAddress?.district}, ${selectedAddress?.city} `}
                              </div>
                              {/* Address */}
                              {selectedAddress.is_default === 1 ? (
                                <div style={{
                                  border: '.5px solid',
                                  borderRadius: '1px',
                                  color: '#1677ff',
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
                                    <img width={70} height={70} loading="lazy" style={{ border: 0 }} src={`/storage/${cart?.product.image[0]} `} alt="product image" />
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
                                      whiteSpace: 'nowrap',
                                      display: 'flex',
                                      gap: 5,
                                      alignItems: 'center'
                                    }}>Màu: <span style={{
                                      border: '1px solid black',
                                      width: '50px',
                                      display: 'inline-block',
                                      height: '15px',
                                      background: `#${cart.color} `
                                    }}></span>, Cỡ: {cart.size}</span>
                                  </div>
                                  <div style={{
                                    alignItems: 'center',
                                    display: 'flex',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    justifyContent: 'flex-end',
                                    flex: 2
                                  }}>₫ {Number(cart.price).toLocaleString()}</div>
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
                                  }}>₫ {Number(cart.total_price).toLocaleString()}</div>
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
                              color: 'black',
                              fontSize: '20px !important',
                              height: 40,
                              minWidth: 100,
                              padding: '0 25px 0 10px',
                              justifyContent: 'flex-end',
                              display: 'flex',
                              alignItems: 'center',
                            }}>₫ {Number(userCart.reduce((total, item) => total + Number(item.total_price), 0)).toLocaleString()}</div>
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
                          position: 'relative',
                          gap: '20px'
                        }}>
                          <div className="d-flex" style={{
                            color: '#222',
                            fontSize: '1.125rem',
                            width: '12.5rem',
                            flex: '0 0 12.5rem'
                          }}>Phương thức thanh toán</div>
                          <Radio.Group optionType='button' defaultValue={'cod'}>
                            <Radio.Button value="vnpay" onClick={() => setPaymentMethod('vnpay')}>Ví VNPAY</Radio.Button>
                            <Radio.Button value="cod" onClick={() => setPaymentMethod('cod')}>Thanh toán khi nhận hàng</Radio.Button>
                          </Radio.Group>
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
                        <div className='d-flex align-items-center gap-5' style={{ paddingLeft: 10 }}>
                          {vouchers ? (
                            <>
                              <div style={{ color: 'black' }}>Chọn mã voucher giảm giá:</div>
                              <Form
                                style={{
                                  width: '50%',
                                }}
                                form={form}
                                name='form'
                              >
                                <Form.Item
                                  style={{ margin: 0 }}
                                  name='voucher'
                                >
                                  <Select
                                    showSearch
                                    allowClear
                                    optionFilterProp='label'
                                    options={[...vouchers?.map(item => ({
                                      value: item.discount_code,
                                      label: `${item.is_special ? 'Mã đặc biệt - ' : ''} ${item.discount_code} - Giảm ${item.type === 'percent' ? `${Number(item.value).toFixed(0)}%` : `₫ ${Number(item.value).toLocaleString()}`} ${item.fixed > 0 ? `- Giảm tối đa ₫${Number(item.fixed).toLocaleString()}` : ''} `,
                                    }))]}
                                    onChange={async (value) => {
                                      const basePrice = Number(userCart.reduce((total, item) => total + Number(item.total_price), 0)) + shipping;
                                      if (value) {
                                        setVoucherCode(value)
                                        setSpinning(true)
                                        try {
                                          const { data } = await axios.post(`/api/vouchers/apply-voucher`, {
                                            discount_code: value,
                                            order_price: basePrice,
                                            user_id: userInfo.id,
                                            is_order: false
                                          })
                                          setVoucherSale(Number(data.discount))
                                          if (basePrice - Number(data.discount) < 0) {
                                            setTotalPrice(0)
                                          } else {
                                            setTotalPrice(basePrice - Number(data.discount))
                                          }
                                        } catch (error) {
                                          console.log(error)
                                        } finally {
                                          setSpinning(false)
                                        }
                                      } else {
                                        setVoucherSale(0)
                                        setTotalPrice(basePrice)
                                      }
                                    }}

                                  />
                                </Form.Item>
                              </Form>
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
                            }}>₫ {Number(userCart.reduce((total, item) => total + Number(item.total_price), 0)).toLocaleString()}</div>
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
                            }}>₫ {shipping.toLocaleString()}</div>
                          </div>
                          {voucherSale !== 0 ? (
                            <div className='d-flex align-items-center justify-content-between'>
                              <h3 style={{
                                color: 'rgba(0,0,0,.54)',
                                fontSize: 13,
                                display: 'flex',
                                alignItems: 'center',
                                margin: 0
                              }}>Tổng tiền giảm từ voucher:</h3>
                              <div style={{
                                color: 'rgba(0,0,0,.54)',
                                fontSize: 14,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'flex-end',
                                height: 40,
                                minWidth: 100,
                                padding: '0 25px 0 10px'
                              }}>- ₫ {voucherSale.toLocaleString()}</div>
                            </div>
                          ) : ''}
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
                            }}>₫ {totalPrice.toLocaleString()}</div>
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
                          <Button
                            size='large'
                            type='primary'
                            style={{
                              width: 210
                            }}
                            onClick={handlePayment}
                            disabled={userCart.length <= 0} // Thêm điều kiện này
                          >
                            Đặt hàng
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </>
      )
      }
    </div >
  );
};

export default CheckOut;