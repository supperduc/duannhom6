import React, { useEffect, useState } from 'react';
import { Modal, Form, Input, Button, notification, Row, Col, Switch, Cascader } from 'antd';
import provincesData from '@/js/provinces.json';
import { ConfigProvider } from 'antd';
import ConfigFormAdmin from '@/js/components/Admin/ConfigFormAdmin';

const AddressModal = ({ open, onClose, onSave, forceDefault, record = undefined }) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const [options, setOptions] = useState([]);

  useEffect(() => {
    form.setFieldValue('is_default', forceDefault)
  }, [forceDefault])

  useEffect(() => {
    if (record) {
      form.setFieldsValue(record)
    }
  }, [record])

  useEffect(() => {
    const formattedOptions = provincesData.options.map(province => ({
      value: province.value,
      label: province.label,
      children: province.children || [],
    }));

    setOptions(formattedOptions);
  }, []);

  const handleFinish = (values) => {
    onSave(values);
    api.success({
      message: 'Thêm địa chỉ thành công!',
    });
    form.resetFields();
  };

  return (
    <>
      {contextHolder}
      <ConfigFormAdmin>
        <Modal
          title="Thay đổi địa chỉ nhận hàng"
          open={open}
          onCancel={() => {
            form.resetFields();
            onClose();
          }}
          footer={null}
          forceRender
        >
          <Form form={form} layout="vertical" onFinish={handleFinish}>
            <Row gutter={[24, 24]}>
              <Col md={12}>
                <Form.Item
                  name="recipient_name"
                  label="Tên người nhận"
                  rules={[{ required: true, message: 'Vui lòng nhập họ và tên!' }]}
                >
                  <Input size='large' />
                </Form.Item>
              </Col>
              <Col md={12}>
                <Form.Item
                  name="phone_number"
                  label="Số điện thoại"
                  rules={[{ required: true, message: 'Vui lòng nhập số điện thoại!' }]}
                >
                  <Input size='large' />
                </Form.Item>
              </Col>
            </Row>
            <ConfigProvider
              theme={{
                components: {
                  Cascader: {
                    controlItemWidth: 236
                  }
                }
              }}
            >
              <Form.Item
                name="address"
                label="Chọn địa chỉ"
                rules={[{ required: true, message: 'Vui lòng chọn địa chỉ!' }]}
              >
                <Cascader showSearch={(inputValue, path) => path.some((option) => option.label.toLowerCase().indexOf(inputValue.toLowerCase()) > -1)} options={options} placeholder="Chọn địa chỉ" size='large' />
              </Form.Item>
            </ConfigProvider>

            <Form.Item
              name="street_address"
              label="Địa chỉ cụ thể"
              className="custom-cascader"
              rules={[{ required: true, message: 'Vui lòng nhập địa chỉ!' }]}
            >
              <Input size='large' />
            </Form.Item>

            <div className='d-flex justify-content-between align-items-center'>
              <Form.Item name='is_default' layout='horizontal' label="Đặt làm địa chỉ mặc định" valuePropName="checked">
                <Switch disabled={forceDefault} />
              </Form.Item>
              <Form.Item>
                <Button type="primary" htmlType="submit" >
                  Lưu
                </Button>
              </Form.Item>
            </div>

          </Form>
        </Modal>
      </ConfigFormAdmin>
    </>
  );
};

export default AddressModal;