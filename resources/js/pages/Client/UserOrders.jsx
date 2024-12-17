import { setNotification } from '@/js/redux/notification';
import { FrownOutlined, LoadingOutlined, MehOutlined, SmileOutlined } from '@ant-design/icons';
import { Button, Card, Col, Form, Image, Input, Menu, Modal, Rate, Result, Row, Select, Skeleton, Spin } from 'antd';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const items = [
  {
    label: 'Tất cả',
    key: '',
  },
  {
    label: 'Chờ xác nhận thông tin',
    key: 'donhangdadat',
  },
  {
    label: 'Đang giao',
    key: 'danggiaohang',
  },
  {
    label: 'Đã nhận',
    key: 'danhan',
  },
  {
    label: 'Đã hủy',
    key: 'dahuy',
  },
  {
    label: 'Đang trả',
    key: 'dangtrahang',
  },
  {
    label: 'Đã trả thành công',
    key: 'trahangthanhcong',
  },
];

const customIcons = {
  1: <FrownOutlined />,
  2: <FrownOutlined />,
  3: <MehOutlined />,
  4: <SmileOutlined />,
  5: <SmileOutlined />,
};

function UserOrders() {
  const dispatch = useDispatch();
  const nav = useNavigate();
  const userInfo = useSelector(state => state.user.user);
  const token = useSelector(state => state.user.accessToken);
  const [form] = Form.useForm();
  const [isProductSelected, setIsProductSelected] = useState(false);
  const [selectedKey, setSelectedKey] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(undefined)
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [spinning, setSpinning] = useState(false);
  const [open, setOpen] = useState(false);

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get(`/api/orders?user_id=${userInfo.id}&status=${selectedKey}`)
      setOrders(data)
      console.log(data)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false);
      setSpinning(false)
    }
  }

  useEffect(() => {
    if (userInfo) {
      fetchOrders()
    }
  }, [userInfo, selectedKey])

  const getStatusLabel = (status) => {
    switch (status) {
      case 'donhangdadat':
        return 'Chờ xác nhận thông tin';
      case 'daxacnhanthongtintt':
        return 'Đã xác nhận thông tin';
      case 'danggiaohang':
        return 'Đang giao';
      case 'dagiaohang':
        return 'Đã giao hàng';
      case 'danhan':
        return 'Đã nhận';
      case 'dahuy':
        return 'Đã hủy';
      case 'dangtrahang':
        return 'Đang trả hàng';
      case 'trahangthanhcong':
        return 'Trả hàng thành công';
      default:
        return 'Trạng thái không xác định';
    }
  };

  return loading ? <Skeleton active /> : (
    <>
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
      <Modal
        forceRender
        title="Gửi phản hồi"
        open={open}
        onCancel={() => {
          setOpen(false);
          setIsProductSelected(false);
          form.resetFields();
        }}
        onOk={() => form.submit()}
      >
        {selectedOrder ? (
          <Form form={form} layout='vertical' onFinish={async (values) => {
            const { order_id, ...rest } = values;
            try {
              const { statusText } = await axios.post(`/api/reviews/order_item/${order_id}`, rest, {
                headers: {
                  Authorization: `Bearer ${token.split('|')[1]}`
                }
              });
              if (statusText === 'Created') {
                dispatch(setNotification({
                  type: 'success',
                  message: 'Thành công',
                  description: 'Phản hồi của bạn đã được gửi thành công!'
                }));
                setSpinning(true);
                fetchOrders()
                setOpen(false); // Đóng modal sau khi gửi thành công
                form.resetFields(); // Reset form
                setIsProductSelected(false); // Reset trạng thái sản phẩm được chọn
              }
            } catch (error) {
              // Hiển thị thông báo lỗi
              dispatch(setNotification({
                type: 'error',
                message: 'Lỗi',
                description: 'Đã xảy ra lỗi khi gửi phản hồi. Vui lòng thử lại sau.'
              }));
            }
          }}>
            <Row gutter={[24, 24]}>
              <Col md={12} sm={24}>
                <Form.Item
                  label="Sản phẩm"
                  name='order_id'
                  rules={[{ required: true, message: 'Vui lòng chọn sản phẩm!' }]} // Thêm rule required
                >
                  <Select
                    placeholder="Chọn một sản phẩm"
                    style={{ width: '100%', marginBottom: '16px' }}
                    options={[...selectedOrder?.order_items.filter(item => item.is_reviews === 0).map(item => ({
                      value: item.id,
                      label: item.product.name
                    }))]}
                    onChange={(value) => {
                      setIsProductSelected(!!value); // Cập nhật trạng thái khi có sản phẩm được chọn
                    }}
                  >
                  </Select>
                </Form.Item>
              </Col>
              <Col md={12} sm={24}>
                <Form.Item
                  label="Đánh giá"
                  name="star"
                  rules={[{ required: true, message: 'Vui lòng đánh giá sản phẩm!' }]} // Thêm rule required
                >
                  <Rate
                    character={({ index = 0 }) => customIcons[index + 1]}
                    disabled={!isProductSelected} // Disable nếu không có sản phẩm được chọn
                  />
                </Form.Item>
              </Col>
            </Row>
            <Form.Item
              label="Nội dung"
              name="content"
              rules={[{ required: true, message: 'Vui lòng nhập phản hồi của bạn!' }]} // Thêm rule required
            >
              <Input.TextArea
                rows={4}
                placeholder="Nhập phản hồi của bạn"
                style={{ marginBottom: '16px', resize: 'none' }}
                disabled={!isProductSelected} // Disable nếu không có sản phẩm được chọn
              />
            </Form.Item>
          </Form>
        ) : ''}
      </Modal>
      <div style={{ backgroundColor: 'white', borderRadius: 5, minHeight: '70vh', padding: 20 }}>
        <div>
          <Menu
            onClick={(value) => { setSelectedKey(value.key) }}
            selectedKeys={[selectedKey]}
            mode="horizontal"
            items={items.map(item => ({
              ...item,
              label: <span style={{ fontSize: '16px' }}>{item.label}</span> // Chỉnh kích thước font ở đây
            }))}
            style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {orders.length === 0 ? (
            <Result
              style={{
                width: '100%'
              }}
              status="info"
              title="Không có đơn hàng nào"
              subTitle="Hãy đặt hàng để xem danh sách đơn hàng của bạn."
            />
          ) : (
            orders.map(order => {
              return (
                <Card
                  key={order.id}
                  style={{ margin: '10px 0' }}
                  title={`Mã đơn hàng: ${order.order_code}`}
                  extra={<span style={{ fontSize: 16 }}>Trạng thái: {getStatusLabel(order.status)}</span>}
                >
                  <h4>Sản phẩm mua:</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 10 }}>
                    {order?.order_items?.map(item => (
                      <div key={item?.id} className='d-flex justify-content-between align-items-center'>
                        <div className='d-flex gap-4'>
                          <Image width={80} src={`/storage/${item?.product?.image[0]}`} />
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                            <span style={{ fontSize: '16px', fontWeight: 600, cursor: 'pointer' }} onClick={() => nav(`/product/${item?.product?.id}`)}>{item?.product?.name}</span>
                            <div className='d-flex align-items-center gap-4'>Màu: <span style={{
                              border: '1px solid black',
                              width: '50px',
                              display: 'inline-block',
                              height: '15px',
                              background: `#${item?.color}`
                            }}></span> - Kích cỡ: {item?.size}</div>
                            <span>Số lượng: {item?.quantity}</span>
                          </div>
                        </div>
                        <span style={{ color: 'red', fontSize: 18 }}>Giá: ₫ {item?.price.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                  <div className='d-flex justify-content-between align-items-center mt-10'>
                    <div style={{ fontSize: 18 }}>
                      <p>Phương thức thanh toán: {order.payment_method === 'cod' ? 'Thanh toán khi nhận hàng' : 'Ví VNPAY'}</p>
                      <p>Phí giao hàng: ₫ {order?.shipping.toLocaleString()}</p>
                      {order?.discount !== 0 && order?.discount ? (
                        <p>Giảm từ voucher: ₫ {order?.discount.toLocaleString()}</p>
                      ) : ''}
                      <p>Tổng giá: ₫ {(order?.order_price + order?.shipping - order?.discount).toLocaleString()}</p>
                    </div>
                    <div className='d-flex gap-5'>
                      {order?.status === 'danhan' && order?.order_items?.filter(item => item.is_reviews === 0).length > 0 ? (
                        <Button size='large' onClick={() => {
                          setSelectedOrder(order);
                          setOpen(true)
                        }}>Đánh giá</Button>
                      ) : ''}
                      <Button size='large' onClick={() => nav(`/order/detail/${order.id}`)}>Xem chi tiết</Button>
                    </div>
                  </div>
                </Card>
              )
            })
          )}
        </div>
      </div>
    </>
  );
}

export default UserOrders;