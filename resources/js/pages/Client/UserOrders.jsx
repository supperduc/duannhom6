import { Menu, Skeleton } from 'antd';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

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
];

function UserOrders() {
  const userInfo = useSelector(state => state.user.user)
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
        <div style={{
          paddingLeft: '15%',
          textAlign: 'center'
        }}>
          {orders.map(item => {
            return (
              <div key={item.id} style={{ backgroundColor: 'white', padding: 10 }}>

              </div>
            )
          })}
        </div>
      </div>
    </>
  );
}

export default UserOrders;