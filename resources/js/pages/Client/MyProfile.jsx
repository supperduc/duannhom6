import { setNotification } from "@/js/redux/notification";
import { login, logout } from "@/js/redux/user";
import { LoadingOutlined } from "@ant-design/icons";
import { Button, Divider, Form, Input, Modal, Spin, Splitter, Upload } from "antd";
import axios from "axios";
import dayjs from 'dayjs';
import 'dayjs/locale/vi'; // Import locale for Vietnamese
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const getBase64 = async (img, callback) => {
  const reader = new FileReader();
  reader.addEventListener('load', () => callback(reader.result));

  if (typeof img !== 'string') {
    reader.readAsDataURL(img);
  } else {
    const res = await fetch(`/storage/${img}`);
    const blob = await res.blob();
    reader.readAsDataURL(blob);
  }
};

const dataURLtoFile = (dataurl, filename) => {
  const arr = dataurl.split(',');
  const mime = arr[0].match(/:(.*?);/)[1];
  const bstr = atob(arr[1]);
  let n = bstr.length; // Change const to let
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new File([u8arr], filename, { type: mime });
};

function MyProfile() {
  const nav = useNavigate();
  const dispatch = useDispatch();
  const userInfo = useSelector(state => state.user.user);
  const token = useSelector(state => state.user.accessToken);
  const [form] = Form.useForm();
  const [open, setOpen] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [imageUrl, setImageUrl] = useState(undefined);
  const [originFile, setOriginFile] = useState(undefined);
  const [isChangeImg, setIsChangeImg] = useState(false);

  useEffect(() => {
    (async () => {
      if (userInfo.image) {
        await getBase64(userInfo.image, (dataUrl) => {
          const fileData = dataURLtoFile(dataUrl, "imageName.jpg");
          setOriginFile(fileData);
        });
        setImageUrl(`/storage/${userInfo.image}`);
      }
    })()
  }, [])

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
        title="Thông tin người dùng"
        open={open}
        onOk={() => form.submit()}
        onCancel={() => setOpen(false)}
      >
        <Form form={form} layout="vertical" onFinish={async (values) => {
          setSpinning(true);
          const formData = new FormData;
          Object.keys(values).forEach(key => {
            formData.append(key, values[key]);
          });
          formData.append('image', originFile);
          try {
            const { statusText } = await axios.post(`/api/users/update/${userInfo.id}`, formData, {
              headers: {
                Authorization: `Bearer ${token.split('|')[1]}`,
              }
            });
            if (statusText === 'OK') {
              if (values.email !== userInfo.email) {
                dispatch(logout()); // Gọi action logout
                // Điều hướng về trang chính
                nav('/');
                // Hiển thị thông báo và logout
                dispatch(setNotification({
                  type: 'success',
                  message: 'Thành công',
                  description: 'Thay đổi thông tin thành công, vui lòng đăng nhập lại'
                }));
              } else {
                const updatedUserInfo = { ...userInfo, ...values };
                dispatch(login({ accessToken: token, user: updatedUserInfo }));
                // Hiển thị thông báo thay đổi thành công
                dispatch(setNotification({
                  type: 'success',
                  message: 'Thành công',
                  description: 'Thay đổi thành công'
                })); // Dispatch thông báo
              }
            }
          } catch (error) {
            // Hiển thị thông báo lỗi
            dispatch(setNotification({
              type: 'error',
              message: 'Có lỗi xảy ra',
              description: error.response?.data?.message || 'Vui lòng thử lại sau.'
            })); // Dispatch thông báo lỗi
          } finally {
            // Đảm bảo modal luôn đóng lại
            setOpen(false);
            setSpinning(false);
          }
        }}>
          <Form.Item
            name="name"
            label="Tên"
            rules={[{ required: true, message: 'Vui lòng nhập tên!' }, { max: 50, message: 'Tên không quá 50 ký tự' }]}
          >
            <Input size="large" maxLength={50} />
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
            rules={[
              { required: true, message: '' },
              {
                validator: (_, value) => {
                  if (!value) {
                    return Promise.reject(new Error('Vui lòng nhập số điện thoại!'));
                  }
                  if (!value.startsWith('0')) {
                    return Promise.reject(new Error('Số điện thoại phải bắt đầu bằng 0!'));
                  }
                  if (!/^\d+$/.test(value)) {
                    return Promise.reject(new Error('Số điện thoại chỉ chứa các số!'));
                  }
                  if (value.length !== 10) {
                    return Promise.reject(new Error('Số điện thoại phải có đúng 10 chữ số!'));
                  }
                  return Promise.resolve();
                },
              },
            ]}
          >
            <Input
              size="large"
              maxLength={10}
              onKeyDown={(event) => {
                const isNumber = /[0-9]/.test(event.key);
                const isControlKey = event.ctrlKey || event.key === 'Backspace' || event.key === 'Delete';
                if (!isNumber && !isControlKey) {
                  event.preventDefault();
                }
              }}
            />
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
                id="avatar"
                name="avatar"
                listType="picture-circle"
                className="avatar-uploader"
                showUploadList={false}
                // beforeUpload={beforeUpload}
                onChange={(info) => {
                  setOriginFile(info.file.originFileObj);
                  getBase64(info.file.originFileObj, (url) => {
                    setImageUrl(url);
                    setIsChangeImg(true)
                  });
                }}
                customRequest={(options) => {
                  // Gọi onSuccess ngay lập tức
                  options.onSuccess(null, options.file);
                }}
              >
                <img
                  src={imageUrl ? imageUrl : (userInfo?.image ? `/storage/${userInfo.image}` : '/images/blank-avatar-photo-place-holder-600nw-1114445501.webp')}
                  style={{ width: '100%', borderRadius: 9999, height: '100%' }}
                />
              </Upload>
              {isChangeImg ? (
                <div className="d-flex gap-5">
                  <Button size="large" type="primary"
                    onClick={async () => {
                      try {
                        const formData = new FormData;
                        formData.append('image', originFile);
                        const { data, statusText } = await axios.post(`/api/users/update/${userInfo.id}`, formData, {
                          headers: {
                            Authorization: `Bearer ${token.split('|')[1]}`,
                          }
                        })
                        if (statusText === 'OK') {
                          setImageUrl(undefined);
                          setOriginFile(undefined);
                          setIsChangeImg(false)
                          dispatch(setNotification({
                            type: 'success',
                            message: 'Thành công',
                            description: 'Cập nhật ảnh đại diện thành công'
                          }));
                          dispatch(login({ accessToken: token, user: data }))
                        }
                      } catch (error) {
                        // Hiển thị thông báo lỗi
                        dispatch(setNotification({
                          type: 'error',
                          message: 'Có lỗi xảy ra',
                          description: error.response?.data?.message || 'Vui lòng thử lại sau.'
                        })); // Dispatch thông báo lỗi
                      }
                    }}
                  >Xác nhận</Button>
                  <Button size="large" danger onClick={() => {
                    setOriginFile(undefined)
                    setImageUrl(undefined)
                    setIsChangeImg(false)
                  }}>Hủy</Button>
                </div>
              ) : <Button size="large" onClick={() => document.getElementById('avatar').click()}>Chọn ảnh</Button>}
            </div>
          </Splitter.Panel>
        </Splitter>
      </div>
    </>
  )
}

export default MyProfile