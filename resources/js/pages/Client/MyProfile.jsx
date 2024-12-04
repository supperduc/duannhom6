import { Input } from "antd";
import { Button, Divider, Form, Modal, Splitter, Upload } from "antd";
import dayjs from 'dayjs';
import 'dayjs/locale/vi'; // Import locale for Vietnamese
import { useState } from "react";
import { useSelector } from "react-redux";

function MyProfile() {
  const [form] = Form.useForm();
  const userInfo = useSelector(state => state.user.user);
  const [open, setOpen] = useState(false)

  // Set locale to Vietnamese
  dayjs.locale('vi');

  // Format created_at
  const formattedDate = userInfo?.created_at ? dayjs(userInfo.created_at).format('dddd, D [tháng] M [năm] YYYY') : '';

  // Chuyển chữ "Thứ" thành chữ hoa và thay thế "tháng" và "năm" thành chữ hoa
  const formattedDateWithUppercase = formattedDate
    .replace(/^thứ/i, 'Thứ')
    .replace(/tháng/i, 'Tháng')
    .replace(/năm/i, 'Năm');

  return (
    <>
      <Modal
        forceRender
        title="Thông tin người dùng"
        open={open}
        onOk={() => form.submit(0)}
        onCancel={() => setOpen(false)}
      >
        <Form form={form} layout="vertical" onFinish={(values) => console.log(values)}>
          <Form.Item
            name="name"
            label="Tên"
            rules={[{ required: true, message: 'Vui lòng nhập tên!' }]}
          >
            <Input size="large" />
          </Form.Item>
          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true, message: 'Vui lòng nhập email!' }, { type: 'email', message: 'Email không hợp lệ!' }]}
          >
            <Input size="large" />
          </Form.Item>
          <Form.Item
            name="phone"
            label="Số Điện Thoại"
            rules={[{ required: true, message: 'Vui lòng nhập số điện thoại!' }]}
          >
            <Input size="large" />
          </Form.Item>
        </Form>
      </Modal>
      <div style={{ backgroundColor: 'white', borderRadius: 5, minHeight: '70vh', padding: 20 }}>
        <div>
          <h4 className="m-0">Hồ sơ của tôi</h4>
          <p>Quản lý thông tin hồ sơ để bảo mật tài khoản</p>
        </div>
        <Divider />
        <Splitter
          resi
          style={{
            height: 'auto',
          }}>
          <Splitter.Panel size={'60%'} resizable={false}>
            <div className="d-flex flex-column gap-10" style={{
              color: 'black',
              paddingLeft: 100,
              paddingBottom: 20
            }}>
              <div>Mã Người Dùng: <span style={{ fontWeight: 'bold' }}>{userInfo?.user_code}</span></div>
              <div>Tên Người Dùng: <span style={{ fontWeight: 'bold' }}>{userInfo?.name}</span></div>
              <div>Email: <span style={{ fontWeight: 'bold' }}>{userInfo?.email}</span></div>
              <div>Số Điện Thoại: <span style={{ fontWeight: 'bold' }}>{userInfo?.phone}</span></div>
              <div>Ngày Tạo: <span style={{ fontWeight: 'bold' }}>{formattedDateWithUppercase}</span></div>
              <Button size="large" style={{ width: '50%' }} onClick={() => {
                form.setFieldsValue(userInfo)
                setOpen(true)
              }}>Sửa thông tin</Button>
            </div>
          </Splitter.Panel>
          <Splitter.Panel size={'30%'} resizable={false}>
            <div className="d-flex flex-column align-items-center gap-10" style={{
              color: 'black',
            }}>
              <Upload
                name="avatar"
                listType="picture-circle"
                className="avatar-uploader"
                showUploadList={false}
                // beforeUpload={beforeUpload}
                onChange={(file) => {
                  console.log(file)

                }}
                customRequest={(options) => {
                  // Gọi onSuccess ngay lập tức
                  options.onSuccess(null, options.file);
                }}
              >
                <img
                  src={userInfo?.image === null ? '/images/blank-avatar-photo-place-holder-600nw-1114445501.webp' : ''}
                  alt="avatar"
                  style={{
                    width: '100%',
                    borderRadius: 9999
                  }}
                />
              </Upload>
              <Button size="large">Chọn ảnh</Button>
            </div>
          </Splitter.Panel>

        </Splitter>
      </div>
    </>
  )
}

export default MyProfile