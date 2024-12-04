import { Button, Divider, Skeleton } from 'antd';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

function AddressProfile() {
  const userInfo = useSelector(state => state.user.user);
  const [addresses, setAddresses] = useState([]);
  const [openAdd, setOpenAdd] = useState(false)
  const [loading, setLoading] = useState(true)

  const fetchAddress = async () => {
    try {
      const { data } = await axios.get(`/api/address/${userInfo.id}`);
      setAddresses(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userInfo) {
      fetchAddress();
    }
  }, [userInfo])

  return loading ? <Skeleton active /> : (
    <>
      <div style={{ backgroundColor: 'white', borderRadius: 5, minHeight: '70vh', padding: 20 }}>
        <div className='d-flex justify-content-between'>
          <h4 className="m-0">Địa chỉ của tôi</h4>
          <Button size='large'>Thêm địa chỉ</Button>
        </div>
        <Divider />
        <div>
          {addresses.map(item => {
            console.log(item)
            return (
              <div key={item.id}>
                <div className='d-flex flex-column gap-2' style={{ marginBottom: 10 }}>
                  <div className='d-flex justify-content-between align-items-center'>
                    <span>
                      <h6 style={{ display: 'inline-block', margin: 0 }}>{item.recipient_name}</h6> | {`(+84)`} {item.phone_number}
                    </span>
                    <Button type='link'>Cập nhật</Button>
                  </div>
                  <div className='d-flex justify-content-between align-items-center'>
                    <span>{item.street_address}, {item.district}, {item.city}</span>
                    {!item.is_default && <Button onClick={async () => {
                      try {
                        const { statusText } = await axios.post(`/api/address/${item.id}`, { is_default: 1 });
                        if (statusText === 'OK') fetchAddress()
                      } catch (error) {
                        console.log(error)
                      }
                    }}>Đặt làm địa chỉ mặc định</Button>}
                  </div>
                  {item.is_default ? (
                    <div style={{
                      border: '1px solid #1677ff',
                      width: '6%',
                      textAlign: 'center',
                      color: '#1677ff',
                      fontSize: 10
                    }}>Mặc định</div>
                  ) : ''}
                </div>
                <Divider />
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}

export default AddressProfile
