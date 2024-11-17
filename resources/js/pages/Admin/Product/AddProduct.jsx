import ConfigFormAdmin from "@/js/components/Admin/ConfigFormAdmin";
import { UploadOutlined } from "@ant-design/icons";
import { Button, Col, Form, Input, InputNumber, Row, Select, Upload } from "antd";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AddProduct() {
    const [form] = Form.useForm();
    const nav = useNavigate();
    const [cate, setCate] = useState([]);
    const [brand, setBrand] = useState([]);

    const fetchCate = async () => {
        try {
            let { data } = await axios.get('/api/category')
            setCate(data)
        } catch (error) {
            console.log(error)
        }
    }

    const fetchBrand = async () => {
        try {
            let { data } = await axios.get('/api/brands');
            setBrand(data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchCate();
        fetchBrand();
    }, [])

    return (
        <div>
            <div className="dashboard-page-content">
                <div className="row mb-9 align-items-center">
                    <div className="row">
                        <div className="col-sm-6 mb-8 mb-sm-0">
                            <h2 className="fs-4 mb-0">Add new product</h2>
                        </div>
                        <div className="col-sm-6 d-flex flex-wrap justify-content-sm-end" style={{ paddingRight: 0 }}>
                            <Button
                                size="large"
                                style={
                                    {
                                        background: '#4e7661',
                                        border: 'none',
                                        color: 'white'
                                    }
                                }
                                onClick={() => form.submit()}
                            >
                                Submit
                            </Button>
                        </div>
                    </div>
                </div>
                <div className="card mb-8 rounded-4" style={{ transform: 'none' }}>
                    <div className="card-body p-7">
                        <ConfigFormAdmin>
                            <Form form={form} onFinish={async (value) => {
                                const formData = new FormData();
                                Object.keys(value).forEach((key) => {
                                    if (key === 'image') {
                                        value[key].forEach(file => {
                                            formData.append('image[]', file.originFileObj); // Đảm bảo tên là 'image[]'
                                        });
                                    } else {
                                        formData.append(key, value[key]);
                                    }
                                });

                                try {
                                    let { statusText } = await axios.post('/api/products/add', formData, {
                                        headers: {
                                            'Content-Type': 'multipart/form-data'
                                        }
                                    });
                                    if (statusText === 'OK') nav('/admin/product');
                                } catch (error) {
                                    console.log(error);
                                }
                            }} layout="vertical">
                                <Row gutter={[24, 24]}>
                                    <Col md={8}>
                                        <Form.Item
                                            name="name"
                                            label="Product Name"
                                            rules={[{ required: true, message: 'Please input the product name!' }]}
                                            size="large"
                                        >
                                            <Input placeholder="Type here" size="large" />
                                        </Form.Item>
                                    </Col>
                                    <Col md={8}>
                                        <Form.Item
                                            name="price"
                                            label="Price"
                                            rules={[{ required: true, message: 'Please input the product price!' }]}
                                            size="large"
                                        >
                                            <InputNumber
                                                style={{ width: '100%' }}
                                                placeholder="Enter price"
                                                min={0}
                                                size="large"
                                            />
                                        </Form.Item>
                                    </Col>
                                    <Col md={8}>
                                        <Form.Item
                                            name="short_description"
                                            label="Short Description"
                                            rules={[{ required: true, message: 'Please input the product short description!' }]}
                                            size="large"
                                        >
                                            <Input
                                                style={{ width: '100%' }}
                                                placeholder="Type here"
                                                size="large"
                                            />
                                        </Form.Item>
                                    </Col>
                                </Row>
                                <Row gutter={[24, 24]}>
                                    <Col md={8}>
                                        <Form.Item
                                            name="status"
                                            label="Status"
                                            rules={[{ required: true, message: 'Please select the product status!' }]}
                                            size="large"
                                        >
                                            <Select placeholder="Select status" options={[
                                                { value: 'active', label: 'Active' },
                                                { value: 'deactive', label: 'Deactive' },
                                            ]} size="large" />
                                        </Form.Item>
                                    </Col>
                                    <Col md={8}>
                                        <Form.Item
                                            name="category_id"
                                            label="Category"
                                            rules={[{ required: true, message: 'Please select the product category!' }]}
                                            size="large"
                                        >
                                            <Select placeholder="Select category" options={[
                                                ...cate.map(item => ({
                                                    label: item.name,
                                                    value: item.id,
                                                }))
                                            ]} size="large" />
                                        </Form.Item>
                                    </Col>
                                    <Col md={8}>
                                        <Form.Item
                                            name="brand_id"
                                            label="Brand"
                                            rules={[{ required: true, message: 'Please select the product brand!' }]}
                                            size="large"
                                        >
                                            <Select placeholder="Select brand" options={[
                                                ...brand.map(item => ({
                                                    label: item.name,
                                                    value: item.id,
                                                }))
                                            ]} size="large" />
                                        </Form.Item>
                                    </Col>
                                </Row>
                                <Form.Item
                                    name="description"
                                    label="Descriptuon"
                                    rules={[{ required: true, message: 'Please input the product description!' }]}
                                    size="large"
                                >
                                    <Input.TextArea rows={3} placeholder="Description" style={{ resize: 'none' }} />
                                </Form.Item>
                                <Form.Item
                                    rules={[{ required: true, message: 'Please upload at least one image!' }]}
                                    name="image"
                                    label="Upload Image"
                                    valuePropName="fileList"
                                    getValueFromEvent={e => Array.isArray(e) ? e : e && e.fileList}
                                    size="large"
                                >
                                    <Upload
                                        multiple
                                        name="image" // Đặt tên cho field là 'image'
                                        listType="picture"
                                        customRequest={async ({ file, onSuccess, onError }) => {
                                            // Giả lập upload thành công
                                            onSuccess(file);
                                        }}
                                    >
                                        <Button icon={<UploadOutlined />} size="large">Click to upload</Button>
                                    </Upload>
                                </Form.Item>
                            </Form>
                        </ConfigFormAdmin>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AddProduct;