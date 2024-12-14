import provincesData from '@/js/provinces.json';
import { Button, Cascader, Col, ConfigProvider, Form, Input, Modal, Row, Switch } from 'antd';
import { useEffect, useState } from 'react';

const AddressModal = ({ open, onClose, onSave, forceDefault, record = undefined }) => {
    const [form] = Form.useForm();
    const [options, setOptions] = useState([]);

    useEffect(() => {
        form.setFieldValue('is_default', forceDefault)
    }, [forceDefault])

    useEffect(() => {
        if (record) {
            form.resetFields();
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
        form.resetFields();
    };

    return (
        <>
            <Modal
                title="Thay đổi địa chỉ nhận hàng"
                open={open}
                onCancel={() => {
                    onClose();
                    if (record) {
                        form.resetFields();
                    }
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
                            <Cascader
                                showSearch={(inputValue, path) => path.some((option) => option.label.toLowerCase().indexOf(inputValue.toLowerCase()) > -1)}
                                options={options} placeholder="Chọn địa chỉ" size='large' />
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
                        <Form.Item name='is_default' layout='horizontal' label="Đặt làm địa chỉ mặc định"
                            valuePropName="checked">
                            <Switch disabled={forceDefault || (record && record.is_default === 1)} />
                        </Form.Item>
                        <Form.Item>
                            <Button type="primary" htmlType="submit">
                                Lưu
                            </Button>
                        </Form.Item>
                    </div>

                </Form>
            </Modal>
        </>
    );
};

export default AddressModal;
