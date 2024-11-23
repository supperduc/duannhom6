import ConfigFormAdmin from '@/js/components/Admin/ConfigFormAdmin';
import { clearCart } from '@/js/redux/cart';
import { Button, Form, Input, notification, Radio, Result } from 'antd';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';

const CheckOut = () => {
  const nav = useNavigate()
  const dispatch = useDispatch()
  const location = useLocation();
  const theme = useSelector(state => state.toggleMode.theme);
  const userInfo = useSelector(state => state.user.user);
  const userCart = useSelector(state => state.cart.userCart);
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [hasCalledOrderApi, setHasCalledOrderApi] = useState(false);
  const searchParams = new URLSearchParams(location.search);
  const isSuccess = searchParams.get('isSuccess')
  const paramName = searchParams.get('name');
  const paramPhone = searchParams.get('phone');
  const paramAddress = searchParams.get('address');
  const paramOrderPrice = searchParams.get('order_price');


  useEffect(() => {
    if (isSuccess === 'done' && !hasCalledOrderApi) { // Kiểm tra biến trạng thái
      setOrderSuccess(true);
      (async () => {
        const { data } = await axios.post('/api/orders/orders', {
          name: paramName,
          phone: paramPhone,
          address: paramAddress,
          payment_method: 'online',
          user_id: userInfo.id,
          order_price: paramOrderPrice,
        });
        setOrderId(data.order);
        dispatch(clearCart());
        setHasCalledOrderApi(true); // Đánh dấu là đã gọi API
      })();
    }
  }, [isSuccess, hasCalledOrderApi]);


  useEffect(() => {
    (async () => {
      try {
        let { data } = await axios.get('/api/products');
        setProducts(data);
      } catch (error) {
        console.log(error);
      }
    })();
  }, []);

  const carts = async () => {
    try {
      let { data } = await axios.get('/api/cart/user/13');
      setCart(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    carts();
  }, []);

  const handlePayment = async (values) => {
    try {
      const orderData = {
        ...values,
        user_id: userInfo.id,
        order_price: cart?.reduce((total, e) => {
          return total + (Number(e.price) * Number(e.quantity));
        }, 0),
      };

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
      console.log(data)

      // const { data } = await axios.post('/api/orders/orders', orderData);
      // setOrderId(data.order);
      // setOrderSuccess(true);
      // dispatch(clearCart())
    } catch (error) {
      console.log(error)
      notification.error({
        message: 'Có lỗi xảy ra',
        description: 'Đã xảy ra lỗi khi gửi yêu cầu đặt hàng. Vui lòng thử lại sau.',
        placement: 'topRight',
      });
    }
  };

  return (
    <div>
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
        <section className="container pb-14 pb-lg-19">
          <div className="text-center">
            <h2 className="mb-6">Thanh toán</h2>
          </div>
          <ConfigFormAdmin>
            <Form
              name="checkout-form"
              layout="vertical"
              onFinish={handlePayment}
            >
              <div className="row">
                <div className="col-lg-4 pb-lg-0 pb-14 order-lg-last">
                  <div className="card border-0 rounded-0 shadow" style={{ width: '500px' }}>
                    <div className="card-header px-0 mx-10 bg-transparent py-8">
                      <h4 className="fs-4 mb-8">Tóm tắt đơn hàng</h4>
                      <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                        {cart?.map((e, key) => {
                          const product = products.find((x) => x.id === e.product_id);
                          return product ? (
                            <div key={key} className="d-flex w-100 mb-7">
                              <div className="me-6">
                                <img
                                  src={`/storage/${product?.image[0]}`}
                                  className="lazy-image"
                                  width="75"
                                  height="100"
                                  alt={product.name}
                                />
                              </div>
                              <div className="d-flex flex-grow-1">
                                <div className="pe-6" style={{ width: '200px' }}>
                                  <a href="#">
                                    {product.name} <span className="text-body"> x{e?.quantity}</span>
                                  </a>
                                  <p className="fs-14px text-body-emphasis mb-0 mt-1">
                                    Kích thước: <span className="text-body">{e?.size}</span>
                                  </p>
                                  {e.color && (
                                    <p className="fs-14px text-body-emphasis mb-0 mt-1">
                                      Màu sắc: <span className="text-body">{e?.color.charAt(0).toUpperCase() + e?.color.slice(1)}</span>
                                    </p>
                                  )}
                                </div>
                                <div className="ms-auto">
                                  <p className="fs-14px text-body-emphasis mb-0 fw-bold">
                                    {Number(e?.total_price).toLocaleString()} đ
                                  </p>
                                </div>
                              </div>
                            </div>
                          ) : null;
                        })}
                      </div>
                    </div>
                    <div className="card-body px-10 py-8">
                      <div className="d-flex align-items-center mb-2 gap-5">
                        <span style={{ color: theme === 'dark' ? 'white' : 'black' }}>Tạm tính: </span>
                        <span className="d-block ml-auto text-body-emphasis fw-bold">
                          {cart?.reduce((total, e) => {
                            return total + (Number(e.price) * Number(e.quantity));
                          }, 0).toLocaleString()} đ
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-8 order-lg-first pe-xl-20 pe-lg-6">
                  <div className="checkout">
                    <h4>Thông tin giao hàng</h4>
                    <div style={{ display: 'flex', gap: '16px' }}>
                      <Form.Item
                        label="Tên"
                        name="name"
                        rules={[{ required: true, message: 'Vui lòng nhập tên' }]}
                        style={{ flex: 1 }}
                      >
                        <Input placeholder="Tên" size="large" />
                      </Form.Item>

                      <Form.Item
                        label="Số điện thoại"
                        name="phone"
                        rules={[
                          { required: true, message: 'Vui lòng nhập số điện thoại' },
                          {
                            pattern: /^[0-9]{9,11}$/,
                            message: 'Số điện thoại không đúng định dạng',
                          },
                        ]}
                        style={{ flex: 1 }}
                      >
                        <Input placeholder="Số điện thoại" size="large" />
                      </Form.Item>
                    </div>

                    <Form.Item
                      label="Địa chỉ"
                      name="address"
                      rules={[{ required: true, message: 'Vui lòng nhập địa chỉ' }]}
                    >
                      <Input placeholder="Địa chỉ" size="large" />
                    </Form.Item>
                    <Form.Item label="Mã giảm giá" name="discountCode">
                      <Input placeholder="Nhập mã giảm giá (không cần xác thực)" size="large" />
                    </Form.Item>
                    <Form.Item
                      label="Phương thức thanh toán"
                      name="payment_method"
                      rules={[{ required: true, message: 'Vui lòng chọn phương thức thanh toán' }]}
                    >
                      <Radio.Group>
                        <Radio value="online" style={{ color: theme === 'dark' ? 'white' : 'black' }}>Thanh toán trực tuyến</Radio>
                        <Radio value="cod" style={{ color: theme === 'dark' ? 'white' : 'black' }}>Thanh toán khi nhận hàng</Radio>
                      </Radio.Group>
                    </Form.Item>
                    <Form.Item>
                      <Button
                        htmlType="submit"
                        type="submit"
                        style={{ backgroundColor: 'black', border: 'none', color: 'white' }}
                      >
                        Đặt hàng
                      </Button>
                    </Form.Item>
                  </div>
                </div>
              </div>
            </Form>
          </ConfigFormAdmin>
        </section>
      )}
    </div>
  );
};

export default CheckOut;
