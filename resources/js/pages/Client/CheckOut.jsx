import { notification } from 'antd';
import { Form, Input, Button, Radio } from 'antd';
import axios from 'axios';
import { useEffect, useState } from 'react';

const CheckOut = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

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
      let { data } = await axios.get('api/cart/user/13');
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
        user_id: 13,
        order_price: 1950400,
      };
      const { data } = await axios.post('/api/orders/orders', orderData);
      console.log("Đặt hàng thành công:", data);
      notification.success({
        message: 'Đặt hàng thành công!',
        description: 'Cảm ơn bạn đã đặt hàng, chúng tôi sẽ xử lý đơn hàng của bạn.',
        placement: 'topRight',
      });
    } catch (error) {
      console.log("Lỗi khi gửi yêu cầu:", error);
      notification.error({
        message: 'Có lỗi xảy ra',
        description: 'Đã xảy ra lỗi khi gửi yêu cầu đặt hàng. Vui lòng thử lại sau.',
        placement: 'topRight',
      });
    }
  };

  return (
    <div>
      <section className="z-index-2 position-relative pb-2 mb-12">
        <div className="bg-body-secondary mb-3">
          <div className="container">
            <nav className="py-4 lh-30px" aria-label="breadcrumb">
              <ol className="breadcrumb justify-content-center py-1 mb-0">
                <li className="breadcrumb-item">
                  <a title="Trang chủ" href="../index.html">Trang chủ</a>
                </li>
                <li className="breadcrumb-item">
                  <a title="Cửa hàng" href="shop-layout-v2.html">Cửa hàng</a>
                </li>
                <li className="breadcrumb-item active" aria-current="page">
                  Thanh toán
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      <section className="container pb-14 pb-lg-19">
        <div className="text-center">
          <h2 className="mb-6">Thanh toán</h2>
        </div>
        <Form
          name="checkout-form"
          layout="vertical"
          onFinish={handlePayment}
        >
          <div className="row">
            <div className="col-lg-4 pb-lg-0 pb-14 order-lg-last">
              <div className="card border-0 rounded-0 shadow">
                <div className="card-header px-0 mx-10 bg-transparent py-8">
                  <h4 className="fs-4 mb-8">Tóm tắt đơn hàng</h4>
                  <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                    {cart?.map((e, key) => {
                      const product = products.find((x) => x.id === e.product_id);
                      return product ? (
                        <div key={key} className="d-flex w-100 mb-7">
                          <div className="me-6">
                            <img
                              src={`/storage/${product?.image}`}
                              className="lazy-image"
                              width="75"
                              height="100"
                              alt="Dầu tẩy trang tự nhiên"
                            />
                          </div>
                          <div className="d-flex flex-grow-1">
                            <div className="pe-6">
                              <a href="#">
                                {product.name} <span className="text-body"> x1</span>
                              </a>
                              <p className="fs-14px text-body-emphasis mb-0 mt-1">
                                Kích thước: <span className="text-body">{e.size}</span>
                              </p>
                              {e.color && (
                                <p className="fs-14px text-body-emphasis mb-0 mt-1">
                                  Màu sắc: <span className="text-body">{product.color}</span>
                                </p>
                              )}
                            </div>
                            <div className="ms-auto">
                              <p className="fs-14px text-body-emphasis mb-0 fw-bold">
                                {Number(product?.price).toLocaleString()} đ
                              </p>
                            </div>
                          </div>
                        </div>
                      ) : null;
                    })}
                  </div>
                </div>
                <div className="card-body px-10 py-8">
                  <div className="d-flex align-items-center mb-2">
                    <span>Tạm tính: </span>
                    <span className="d-block ml-auto text-body-emphasis fw-bold">
                      {cart?.reduce((total, e) => {
                        const product = products.find((x) => x.id === e.product_id);
                        return total + (product ? Number(product?.price) : 0);
                      }, 0).toLocaleString()} đ
                    </span>
                  </div>
                  <div className="d-flex align-items-center">
                    <span>Vận chuyển:</span>
                    <span className="d-block ms-auto text-body-emphasis fw-bold">$0</span>
                  </div>
                </div>
                <div className="card-footer bg-transparent py-5 px-0 mx-10">
                  <div className="d-flex align-items-center fw-bold mb-6">
                    <span className="text-body-emphasis p-0">Tổng giá:</span>
                    <span className="d-block ml-auto text-body-emphasis fs-4 fw-bold">
                      {cart?.reduce((total, e) => {
                        const product = products.find((x) => x.id === e.product_id);
                        return total + (product ? Number(product?.price) : 0);
                      }, 0).toLocaleString()} đ
                    </span>
                  </div>
                </div>
              </div>
            </div>


            <div className="col-lg-8 order-lg-first pe-xl-20 pe-lg-6">
              <div className="checkout">
                <h4>Thông tin giao hàng</h4>

                <div className="row">
                  <div className="col-lg-6">
                    <Form.Item
                      label="Tên"
                      name="name"
                      rules={[{ required: true, message: 'Vui lòng nhập tên' }]}
                      style={{ marginBottom: '16px' }}
                    >
                      <Input placeholder="Tên" size="large" />
                    </Form.Item>
                  </div>

                  <div className="col-lg-6">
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
                      style={{ marginBottom: '16px' }}
                    >
                      <Input
                        placeholder="Số điện thoại"
                        size="large"
                        onInput={(e) => {
                          e.target.value = e.target.value.replace(/[^0-9]/g, '');
                        }}
                      />
                    </Form.Item>
                  </div>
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

                <h4>Phương thức thanh toán</h4>
                <Form.Item
                  name="payment_method"
                  rules={[{ required: true, message: 'Vui lòng chọn phương thức thanh toán' }]}
                >
                  <Radio.Group>
                    <Radio value="online">Thanh toán trực tuyến</Radio>
                    <Radio value="cod">Thanh toán khi nhận hàng</Radio>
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
      </section>
    </div>
  );
};

export default CheckOut;
