import { Button, Image } from 'antd';
import { Card } from 'antd';
import { Menu, Result, Skeleton } from 'antd';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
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

function UserOrders() {
  const userInfo = useSelector(state => state.user.user);
  const nav = useNavigate();
  const [selectedKey, setSelectedKey] = useState('');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get(`/api/orders?user_id=${userInfo.id}&status=${selectedKey}`)
      setOrders(data)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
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
                    {order.order_items.map(item => (
                      <div key={item.id} className='d-flex justify-content-between align-items-center'>
                        <div className='d-flex gap-4'>
                          <Image width={80} src={`/storage/${item.product.image[0]}`} />
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                            <span style={{ fontSize: '16px', fontWeight: 600 }}>{item.product.name}</span>
                            <div className='d-flex align-items-center gap-4'>Màu: <span style={{
                              border: '1px solid black',
                              width: '50px',
                              display: 'inline-block',
                              height: '15px',
                              background: `#${item?.color}`
                            }}></span> - Kích cỡ: {item.size}</div>
                            <span>Số lượng: {item.quantity}</span>
                          </div>
                        </div>

                        <span style={{ color: 'red', fontSize: 18 }}>Giá: ₫{item.price.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                  <div className='d-flex justify-content-between align-items-center mt-10'>
                    <div style={{ fontSize: 18 }}>
                      <p>Phương thức thanh toán: {order.payment_method === 'cod' ? 'Thanh toán khi nhận hàng' : 'Ví VNPAY'}</p>
                      <p>Tổng giá: ₫{order.order_price.toLocaleString()}</p>
                    </div>
                    <Button size='large' onClick={() => nav(`/order/detail/${order.id}`)}>Xem chi tiết</Button>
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