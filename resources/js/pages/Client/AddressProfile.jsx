import { Button, Divider, Skeleton } from 'antd';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import AddressModal from './AddressModal';

function AddressProfile() {
  const userInfo = useSelector(state => state.user.user);
  const [addresses, setAddresses] = useState([]);
  const [openAdd, setOpenAdd] = useState(false)
  const [loading, setLoading] = useState(true)

  const fetchAddress = async () => {
    try {
      const { data } = await axios.get(`/api/address/${userInfo.id}`);
      const sortedAddresses = data.sort((a, b) => (a.is_default === b.is_default) ? 0 : a.is_default ? -1 : 1);
      setAddresses(sortedAddresses);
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
  }, [userInfo]);

  const handleSaveAddress = async (newAddress) => {
    console.log(newAddress)
    try {
      let { statusText } = await axios.post(`/api/address`, {
        ...newAddress,
        user_id: userInfo.id,
        city: newAddress.address[0],
        district: newAddress.address[1],
        is_default: newAddress.is_default ? 1 : 0
      })
      if (statusText === 'Created') {
        fetchAddress();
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

  return loading ? <Skeleton active /> : (
    <>
      <AddressModal
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        onSave={handleSaveAddress}
        forceDefault={addresses.length > 0 ? false : true}
      />
      <div style={{ backgroundColor: 'white', borderRadius: 5, minHeight: '70vh', padding: 20 }}>
        <div className='d-flex justify-content-between'>
          <h4 className="m-0">Địa chỉ của tôi</h4>
          <Button size='large' onClick={() => setOpenAdd(true)}>Thêm địa chỉ</Button>
        </div>
        <Divider />
        <div>
          {addresses.map(item => {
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
