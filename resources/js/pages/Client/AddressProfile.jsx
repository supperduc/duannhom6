import { Button, Divider, Skeleton } from 'antd';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import AddressModal from './AddressModal';
import { notification } from 'antd';

function AddressProfile() {
  const userInfo = useSelector(state => state.user.user);
  const [api, contextHolder] = notification.useNotification();
  const [addresses, setAddresses] = useState([]);
  const [openAdd, setOpenAdd] = useState(false)
  const [loading, setLoading] = useState(true)
  const [editItem, setEditItem] = useState(undefined);

  const fetchAddress = async () => {
    try {
      const { data } = await axios.get(`/api/address/${userInfo.id}`);
      if (data.length > 0) {
        const sortedAddresses = data.sort((a, b) => (a.is_default === b.is_default) ? 0 : a.is_default ? -1 : 1);
        setAddresses(sortedAddresses);
      } else setAddresses([])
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
    try {
      let { statusText } = await axios.post(`/api/address`, {
        ...newAddress,
        user_id: userInfo.id,
        city: newAddress.address[0],
        district: newAddress.address[1],
        is_default: newAddress.is_default
      })
      if (statusText === 'Created') {
        fetchAddress();
        setOpenAdd(false)
        api.success({
          message: 'Địa chỉ đã được thêm thành công!',
          placement: 'topRight'
        });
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

  const handleEditAddress = async (editAddress) => {
    try {
      let { statusText } = await axios.post(`/api/address/${editItem.id}`, {
        ...editAddress,
        user_id: userInfo.id,
        city: editAddress.address[0],
        district: editAddress.address[1],
        is_default: Number(editAddress.is_default)
      })
      if (statusText === 'OK') {
        fetchAddress();
        setOpenAdd(false);
        setEditItem(undefined)
        api.success({
          message: 'Địa chỉ đã được cập nhật thành công!',
          placement: 'topRight',
        });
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
      {contextHolder}
      <AddressModal
        open={openAdd}
        onClose={() => {
          setOpenAdd(false);
          setEditItem(undefined)
        }}
        onSave={!editItem ? handleSaveAddress : handleEditAddress}
        forceDefault={addresses.length > 0 ? false : true}
        record={editItem}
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
                    <div className='d-flex gap-5'>
                      <Button type='link' onClick={() => {
                        setEditItem({
                          id: item.id,
                          recipient_name: item.recipient_name,
                          phone_number: item.phone_number,
                          address: [item.city, item.district],
                          is_default: item.is_default,
                          street_address: item.street_address
                        })
                        setOpenAdd(true)
                      }}
                        style={{ padding: 0 }}
                      >Cập nhật</Button>
                      {!item.is_default ? <Button type='link' style={{ padding: 0 }} onClick={async () => {
                        try {
                          const { statusText } = await axios.delete(`/api/address/${item.id}`);
                          if (statusText === 'OK') fetchAddress()
                        } catch (error) {
                          console.log(error)
                        }
                      }}>Xóa</Button> : ''}
                    </div>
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
