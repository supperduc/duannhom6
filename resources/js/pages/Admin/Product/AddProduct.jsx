import ConfigFormAdmin from "@/js/components/Admin/ConfigFormAdmin";
import { UploadOutlined } from "@ant-design/icons";
import { Button, Col, Form, Input, InputNumber, Row, Select, Upload } from "antd";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AddProduct() {
    const [form] = Form.useForm();
    const [formVariant] = Form.useForm();
    const nav = useNavigate();
    const [cate, setCate] = useState([]);
    const [variants, setVariants] = useState([{ id: 0, newColor: false }]);
    const [brand, setBrand] = useState([]);
    const colorOption = [
        'red', 'orange', 'yellow', 'green', 'blue', 'purple',
        'pink', 'brown', 'gray', 'black', 'white', 'cyan',
        'magenta', 'lime', 'maroon', 'navy', 'olive', 'silver',
        'teal', 'indigo'
    ];
    const sizeOption = [36, 37, 38, 39, 40, 41, 42, 43, 44, 45];
    const [selectedVariants, setSelectedVariants] = useState([]);

    const VariantForm = ({ index, onRemove }) => {
        const handleSizeChange = (value) => {
            setSelectedVariants(prev => {
                const newVariants = [...prev];
                if (!newVariants[index]) {
                    newVariants[index] = { color: currentVariant.color, size: value };
                } else {
                    newVariants[index].size = value;
                }
                return newVariants;
            });
        };

        const handleRemove = () => {
            onRemove(index);
            setSelectedVariants(prev => {
                const newVariants = [...prev];
                newVariants.splice(index, 1);
                return newVariants;
            });
        };

        const currentVariant = variants[index];
        const availableSizes = sizeOption.filter(size =>
            !selectedVariants.some(variant =>
                variant.color === currentVariant.color && variant.size === size
            ) || (currentVariant.size === size)
        );

        return (
            <>
                <Row gutter={[24, 24]}>
                    <Col sm={12}>
                        <Form.Item
                            name={`variant[${index}].sale_price`}
                            label='Sale Price'
                            rules={[{ required: true }]}
                        >
                            <InputNumber size="large" min={1} className='w-100' />
                        </Form.Item>
                    </Col>
                    <Col sm={12}>
                        <Form.Item
                            name={`variant[${index}].stock`}
                            label='Stock'
                            rules={[{ required: true }]}
                        >
                            <InputNumber size="large" min={1} className='w-100' />
                        </Form.Item>
                    </Col>
                </Row>
                <Row gutter={[24, 24]}>
                    <Col sm={currentVariant.newColor ? 8 : 12}>
                        <Form.Item
                            name={`variant[${index}].color`}
                            label='Color'
                            rules={[{ required: true }]}
                        >
                            <Select size="large" options={[
                                { label: 'Add New Color', value: 'new' },
                                ...colorOption.map(item => ({
                                    value: item,
                                    label: <span>{item.charAt(0).toUpperCase() + item.slice(1)}</span>
                                }))]} onChange={(value) => {
                                    currentVariant.color = value;

                                    if (value === 'new') {
                                        setVariants(prev => {
                                            const newVariants = [...prev];
                                            newVariants[index].newColor = true; // Reset input khi chọn "Add New Color"
                                            return newVariants;
                                        });
                                    } else {
                                        setVariants(prev => {
                                            const newVariants = [...prev];
                                            newVariants[index].newColor = false; // Ẩn input màu mới khi chọn màu khác
                                            return newVariants;
                                        });
                                    }

                                    setSelectedVariants(prev => {
                                        const newVariants = [...prev];
                                        if (!newVariants[index]) {
                                            newVariants[index] = { color: value, size: currentVariant.size };
                                        } else {
                                            newVariants[index].color = value;
                                        }
                                        return newVariants;
                                    });
                                }} />
                        </Form.Item>
                    </Col>
                    {currentVariant.newColor ? (
                        <Col sm={8}>
                            <Form.Item
                                name={`variant[${index}].new_color`}
                                label='New Color'
                                rules={[{ required: true }]}
                            >
                                <Input
                                    placeholder="Enter new color"
                                    size="large"
                                    onChange={(e) => {
                                        currentVariant.newColorValue = e.target.value;
                                    }}
                                />
                            </Form.Item>
                        </Col>
                    ) : null}
                    <Col sm={currentVariant.newColor ? 8 : 12}>
                        <Form.Item
                            name={`variant[${index}].sizes`}
                            label='Sizes'
                            rules={[{ required: true }]}
                        >
                            <Select
                                size="large"
                                options={availableSizes.map(item => ({
                                    value: item,
                                    label: item
                                }))}
                                onChange={handleSizeChange}
                                disabled={!currentVariant.color} // Disable if no color is selected
                            />
                        </Form.Item>
                    </Col>
                </Row>
                <Form.Item
                    name={`variant[${index}].image_variant`}
                    label="Upload Image"
                    valuePropName="fileList"
                    getValueFromEvent={e => Array.isArray(e) ? e : e && e.fileList}
                    size="large"
                >
                    <Upload
                        name={`image_variant[${index}]`}
                        maxCount={1}
                        listType="picture"
                        customRequest={async ({ file, onSuccess }) => {
                            onSuccess(file);
                        }}
                    >
                        <Button icon={<UploadOutlined />} size="large">Click to upload</Button>
                    </Upload>
                </Form.Item >
                <Button type="link" onClick={handleRemove}>Remove Variant</Button>
            </>
        );
    };

    const addVariant = () => {
        setVariants([...variants, { id: variants.length, newColor: false }]);
    };

    const removeVariant = (index) => {
        const newVariants = variants.filter((_, i) => i !== index);
        setVariants(newVariants);
    };

    const fetchCate = async () => {
        try {
            let { data } = await axios.get('/api/category');
            setCate(data);
        } catch (error) {
            console.log(error);
        }
    };

    const fetchBrand = async () => {
        try {
            let { data } = await axios.get('/api/brands');
            setBrand(data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchCate();
        fetchBrand();
    }, []);

    const handleProductSubmit = async (value) => {
        const formData = new FormData();
        Object.keys(value).forEach((key) => {
            if (key === 'image') {
                value[key].forEach(file => {
                    formData.append('image[]', file.originFileObj);
                });
            } else {
                formData.append(key, value[key]);
            }
        });

        try {
            let { data, statusText } = await axios.post('/api/products/add', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            if (statusText === 'OK') {
                const productId = data.id;
                const variantsData = formVariant.getFieldsValue();
                const variantArray = [];

                // Lặp qua các variant và lấy dữ liệu chính xác
                const variantCount = variants.length; // Sử dụng số lượng variant hiện tại
                for (let i = 0; i < variantCount; i++) {
                    const color = variantsData[`variant[${i}].new_color`] && variantsData[`variant[${i}].new_color`] !== ''
                        ? variantsData[`variant[${i}].new_color`]
                        : variantsData[`variant[${i}].color`];

                    variantArray.push({
                        color: color,
                        image_variant: variantsData[`variant[${i}].image_variant`],
                        sale_price: variantsData[`variant[${i}].sale_price`],
                        size: variantsData[`variant[${i}].sizes`],
                        stock: variantsData[`variant[${i}].stock`],
                    });
                }

                for (const variant of variantArray) {
                    const variantFormData = new FormData();
                    variantFormData.append('product_id', productId);
                    variantFormData.append('sale_price', variant.sale_price);
                    variantFormData.append('stock', variant.stock);
                    variantFormData.append('color', variant.color);
                    variantFormData.append('size', variant.size);
                    if (variant.image_variant && variant.image_variant.length > 0) {
                        variantFormData.append('image', variant.image_variant[0].originFileObj);
                    }
                    await axios.post('/api/variants', variantFormData, {
                        headers: {
                            'Content-Type': 'multipart/form-data'
                        }
                    });
                }

                nav('/admin/product');
            }
        } catch (error) {
            console.log(error);
        }
    };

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
                                style={{
                                    background: '#4e7661',
                                    border: 'none',
                                    color: 'white'
                                }}
                                onClick={() => {
                                    form.submit();
                                    formVariant.submit();
                                }}
                            >
                                Submit
                            </Button>
                        </div>
                    </div>
                </div>
                <Row gutter={[24, 24]}>
                    <Col md={14}>
                        <div className="card mb-8 rounded-4" style={{ transform: 'none' }}>
                            <div className="card-body p-7">
                                <ConfigFormAdmin>
                                    <Form name="product" form={form} onFinish={handleProductSubmit} layout="vertical">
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
                                            label="Description"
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
                                                name="image"
                                                listType="picture"
                                                customRequest={async ({ file, onSuccess }) => {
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
                    </Col>
                    <Col md={10}>
                        <div className="card mb- 8 rounded-4" style={{ transform: 'none' }}>
                            <div className="card-body p-7 d-flex flex-column gap-5">
                                <h5>Variant Forms</h5>
                                <ConfigFormAdmin>
                                    <Form name="variant" form={formVariant} layout="vertical">
                                        {variants.map((_, index) => (
                                            <VariantForm key={index} index={index} onRemove={removeVariant} />
                                        ))}
                                        <Button type="dashed" onClick={addVariant} style={{ width: '100%' }}>
                                            Thêm Variant
                                        </Button>
                                    </Form>
                                </ConfigFormAdmin>
                            </div>
                        </div>
                    </Col>
                </Row>
            </div>
        </div>
    );
}

export default AddProduct;