import { setNotification } from '@/js/redux/notification';
import { logout } from '@/js/redux/user';
import { Button, Divider, Form, Input } from 'antd';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const formItemLayout = {
  labelCol: {
    xs: {
      span: 24,
    },
    sm: {
      span: 8,
    },
  },
  wrapperCol: {
    xs: {
      span: 24,
    },
    sm: {
      span: 16,
    },
  },
};
const tailFormItemLayout = {
  wrapperCol: {
    xs: {
      span: 24,
      offset: 0,
    },
    sm: {
      span: 16,
      offset: 8,
    },
  },
};

function ChangePassword() {
  const nav = useNavigate()
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const userInfo = useSelector(state => state.user.user);
  return (
    <>
      <div style={{ backgroundColor: 'white', borderRadius: 5, minHeight: '70vh', padding: 20 }}>
        <div>
          <h4 className="m-0">Đổi mật khẩu</h4>
        </div>
        <Divider />
        <div style={{
          paddingLeft: '15%',
          textAlign: 'center'
        }}>
          <Form
            {...formItemLayout}
            form={form}
            name="register"
            initialValues={{
              email: userInfo.email
            }}
            onFinish={async (values) => {
              try {
                const { statusText } = await axios.post(`/api/account/reset-password`, values);
                if (statusText === 'OK') {
                  dispatch(setNotification({
                    type: 'success',
                    message: 'Thành công',
                    description: 'Đổi mật khẩu thành công. Vui lòng đăng nhập lại.'
                  }))
                  dispatch(logout())
                  nav('/')
                }
              } catch (error) {
                console.log(error)
                dispatch(setNotification({
                  type: 'error',
                  message: 'Lỗi',
                  description: error.response?.data.message || 'Lỗi khi đổi mật khẩu'
                }))
              }
            }}
            style={{
              maxWidth: 600,
            }}
            scrollToFirstError
          >
            <Form.Item
              name="email"
              label="E-mail"
              rules={[
                {
                  type: 'email',
                  message: 'The input is not valid E-mail!',
                },
                {
                  required: true,
                  message: 'Please input your E-mail!',
                },
              ]}
            >
              <Input size='large' disabled />
            </Form.Item>

            <Form.Item
              name="old_password"
              label="Mật khẩu cũ"
              rules={[
                {
                  required: true,
                  message: 'Please input your password!',
                },
              ]}
              hasFeedback
            >
              <Input.Password size='large' />
            </Form.Item>

            <Form.Item
              name="new_password"
              label="Mật khẩu mới"
              rules={[
                {
                  required: true,
                  message: 'Please input your password!',
                },
              ]}
              hasFeedback
            >
              <Input.Password size='large' />
            </Form.Item>

            <Form.Item
              name="confirm_password"
              label="Xác nhận mật khẩu mới"
              dependencies={['new_password']}
              hasFeedback
              rules={[
                {
                  required: true,
                  message: 'Please confirm your password!',
                },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('new_password') === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error('The new password that you entered do not match!'));
                  },
                }),
              ]}
            >
              <Input.Password size='large' />
            </Form.Item>

            <Form.Item {...tailFormItemLayout}>
              <Button type="primary" htmlType="submit">
                Xác nhận
              </Button>
            </Form.Item>

          </Form>
        </div>
      </div>
    </>
  )
}

export default ChangePassword
