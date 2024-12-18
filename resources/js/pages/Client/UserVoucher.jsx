import { setNotification } from '@/js/redux/notification';
import { Divider, Input, Table } from 'antd';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

function UserVoucher() {
  const dispatch = useDispatch();
  const userInfo = useSelector(state => state.user.user)
  const [vouchers, setVouchers] = useState();
  const [voucherCode, setVoucherCode] = useState('');

  const columns = [
    {
      title: 'Mã Giảm Giá',
      dataIndex: 'discount_code',
      key: 'discount_code',
      align: 'center',
      fixed: 'left'
    },
    {
      title: 'Loại',
      dataIndex: 'type',
      key: 'type',
      align: 'center',
      render: (type) => {
        if (!type) return '';
        return type.charAt(0).toUpperCase() + type.slice(1);
      },
    },
    {
      title: 'Giá Trị',
      dataIndex: 'value',
      key: 'value',
      align: 'center',
      render: (value, record) => {
        if (record.type === 'percent') {
          return `${value} %`; // Thêm % nếu loại là phần trăm
        } else if (record.type === 'fixed') {
          return `₫ ${Number(value).toLocaleString()}`; // Thêm đ nếu loại là cố định
        }
        return value; // Trả về giá trị gốc nếu không thuộc hai loại trên
      },
    },
    {
      title: 'Cố Định',
      dataIndex: 'fixed',
      key: 'fixed',
      align: 'center',
      render: (value) => `₫ ${Number(value).toLocaleString()}`
    },
    {
      title: 'Điều Kiện',
      dataIndex: 'condition',
      key: 'condition',
      align: 'center',
      render: (value) => `₫ ${Number(value).toLocaleString()}`
    },
    {
      title: 'Ngày Bắt Đầu',
      dataIndex: 'start_date',
      key: 'start_date',
      align: 'center',
    },
    {
      title: 'Ngày Kết Thúc',
      dataIndex: 'end_date',
      key: 'end_date',
      align: 'center',
    },
    {
      title: 'Số lần dùng',
      dataIndex: 'limit',
      key: 'limit',
      align: 'center',
    },
    {
      title: 'Trạng Thái',
      dataIndex: 'status',
      key: 'status',
      align: 'center',
      render: (status) => (
        <span
          className={`badge rounded-lg rounded-pill alert py-3 px-4 mb-0 ${status === 'active' ? 'alert-success' : 'alert-danger'} border-0 text-capitalize fs-12`}>
          {status === 'active' ? 'Còn hoạt động' : 'Đã ngừng hoạt động'}
        </span>
      ),
    },
  ];

  const fetchVouchers = async () => {
    try {
      const { data } = await axios.get(`/api/vouchers?user_ids=${userInfo.id}`)
      setVouchers(data.data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchVouchers();
  }, [])

  return (
    <>
      <div style={{ backgroundColor: 'white', borderRadius: 5, minHeight: '70vh', padding: 20 }}>
        <div>
          <h4 className="m-0">Mã giảm giá của tôi</h4>
          <p>Quản lý các mã giảm giá của bạn</p>
        </div>
        <Divider />
        <div>
          <h5>Thêm mã giảm giá</h5>
          <div style={{ padding: 30, border: '1px solid #e9e7f7', background: '#fcfdfd', borderRadius: 10 }}>
            <Input.Search
              size='large'
              enterButton='Thêm'
              placeholder='Nhập mã tại đây'
              value={voucherCode}
              onChange={(e) => setVoucherCode(e.target.value)}
              onSearch={async (value) => {
                if (value !== '') {
                  try {
                    const { statusText } = await axios.post('/api/vouchers/addUser', {
                      user_ids: [userInfo.id],
                      voucher_code: value
                    })
                    if (statusText === 'OK') {
                      fetchVouchers();
                      setVoucherCode('');
                      dispatch(setNotification({
                        type: 'success',
                        message: 'Thành công',
                        description: "Mã giảm giá đã được thêm vào kho của bạn!"
                      }))
                    }
                  } catch (error) {
                    dispatch(setNotification({
                      type: 'error',
                      message: 'Lỗi thêm mã giảm giá',
                      description: error?.response.data.error || error?.response.data.message || 'Có lỗi đã xảy ra!'
                    }))
                  }
                }
              }} />
          </div>
        </div>
        <Divider />
        <div>
          <h5>Danh sách các giảm giá</h5>
          <Table
            bordered
            dataSource={vouchers}
            // loading={loading}
            columns={columns}
            rowKey="id"
            pagination={{ pageSize: 5, showSizeChanger: false }}
            scroll={{
              x: 'max-content',
            }}
          />
        </div>
      </div>
    </>
  )
}

export default UserVoucher
