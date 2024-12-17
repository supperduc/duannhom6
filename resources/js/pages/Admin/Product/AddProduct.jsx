import { setNotification } from "@/js/redux/notification";
import { LoadingOutlined, UploadOutlined } from "@ant-design/icons";
import { message } from "antd";
import { Button, Col, ColorPicker, Form, Input, InputNumber, Row, Select, Spin, Upload } from "antd";
import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

function AddProduct() {
    const nav = useNavigate();
    const dispatch = useDispatch();
    const [form] = Form.useForm();
    const [formVariant] = Form.useForm();
    const [cate, setCate] = useState([]);
    const [variants, setVariants] = useState([{ id: 0, newColor: false }]);
    const [brand, setBrand] = useState([]);
    const [selectedVariants, setSelectedVariants] = useState([]);
    const [spinning, setSpinning] = useState(false);
    const [uploadErrorProduct, setUploadErrorProduct] = useState(false); // Upload error for product
    const [uploadErrorsVariant, setUploadErrorsVariant] = useState([]); // Array to hold upload errors for each variant
    const sizeOption = [36, 37, 38, 39, 40, 41, 42, 43, 44, 45];

    const VariantForm = ({ index, onRemove }) => {
        const [color, setColor] = useState(null);
        const handleSizeChange = (value) => {
            setSelectedVariants(prev => {
                const newVariants = [...prev];
                newVariants[index] = { size: value, color: currentVariant.color }; // Cập nhật màu sắc cho biến thể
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

        const currentVariant = variants[index] || { color: null, size: null, sale_price: null, stock: null, image_variant: [] };
        const availableSizes = sizeOption.filter(size => {
            // Kiểm tra xem có biến thể nào đã chọn cùng màu với biến thể hiện tại
            const hasSameColor = selectedVariants.some(variant =>
                variant.color === currentVariant.color && variant.size === size
            );

            // Nếu không có biến thể nào đã chọn cùng màu với kích thước này, cho phép chọn
            return !hasSameColor || (currentVariant.size === size);
        });

        const handleUploadChange = (info) => {
            const fileList = info.fileList;
            let hasInvalidFile = false; // Biến cờ để theo dõi lỗi

            // Kiểm tra từng file trong fileList
            fileList.forEach(file => {
                if (!(file.originFileObj instanceof Blob)) {
                    hasInvalidFile = true; // Đánh dấu là có file không hợp lệ
                }
            });

            if (hasInvalidFile) {
                setUploadErrorsVariant(prev => {
                    const newErrors = [...prev];
                    newErrors[index] = true; // Set error for this variant
                    return newErrors;
                });
            } else {
                // Nếu tất cả file hợp lệ, kiểm tra từng file
                fileList.forEach(file => {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                        const base64data = reader.result;
                        const base64Index = base64data.indexOf(',');
                        const hasNoExtraData = base64data.length !== base64Index + 1;

                        if (base64data.startsWith('data:image/') && hasNoExtraData) {
                            setUploadErrorsVariant(prev => {
                                const newErrors = [...prev];
                                newErrors[index] = false; // Clear error for this variant
                                return newErrors;
                            });
                        } else {
                            if (!hasInvalidFile) { // Chỉ hiển thị thông báo nếu chưa có thông báo nào
                                // message.error('Có file không hợp lệ!'); // Chỉ hiển thị thông báo một lần
                                hasInvalidFile = true; // Đánh dấu là có file không hợp lệ
                            }
                            setUploadErrorsVariant(prev => {
                                const newErrors = [...prev];
                                newErrors[index] = true; // Set error for this variant
                                return newErrors;
                            });
                        }
                    };
                    reader.readAsDataURL(file.originFileObj); // Đảm bảo sử dụng originFileObj
                });
            }
        };

        return (
            <>
                <Row gutter={[24, 24]}>
                    <Col sm={12}>
                        <Form.Item
                            name={`variant[${index}].sale_price`}
                            label='Giá Bán'
                            initialValue={currentVariant.sale_price} // Sử dụng giá trị hiện tại
                            rules={[{ required: true }]}
                        >
                            <InputNumber size="large" min={1} className='w-100' />
                        </Form.Item>
                    </Col>
                    <Col sm={12}>
                        <Form.Item
                            name={`variant[${index}].stock`}
                            label='Tồn Kho'
                            initialValue={currentVariant.stock} // Sử dụng giá trị hiện tại
                            rules={[{ required: true }]}
                        >
                            <InputNumber size="large" min={1} className='w-100' />
                        </Form.Item>
                    </Col>
                </Row>
                <Row gutter={[24, 24]}>
                    <Col sm={12}>
                        <Form.Item
                            name={`variant[${index}].color`}
                            label='Màu Sắc'
                            initialValue={currentVariant.color} // Sử dụng giá trị hiện tại
                            rules={[{ required: true }]}
                        >
                            <ColorPicker
                                style={{ width: '100%' }}
                                showText
                                size="large"
                                onChange={(value) => {
                                    currentVariant.color = value.toHex();
                                    setColor(value.toHex(0));
                                }}
                            />
                        </Form.Item>
                    </Col>
                    <Col sm={12}>
                        <Form.Item
                            name={`variant[${index}].sizes`}
                            label='Kích Thước'
                            initialValue={currentVariant.size} // Sử dụng giá trị hiện tại
                            rules={[{ required: true }]}
                        >
                            <Select
                                size="large"
                                options={availableSizes.map(item => ({
                                    value: item,
                                    label: item
                                }))}
                                onChange={handleSizeChange}
                                disabled={!color && !currentVariant.color} // Disable if no color is selected
                            />
                        </Form.Item>
                    </Col>
                </Row>
                <Form.Item
                    name={`variant[${index}].image_variant`}
                    label="Tải Lên Hình Ảnh"
                    valuePropName="fileList"
                    getValueFromEvent={e => Array.isArray(e) ? e : e && e.fileList}
                    size="large"
                    rules={[{ required: true, message: 'Vui lòng tải lên hình ảnh cho biến thể!' }]} // Thêm quy tắc required
                >
                    <Upload
                        name={`image_variant[${index}]`}
                        maxCount={1}
                        listType="picture"
                        customRequest={async ({ file, onSuccess, onError }) => {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                                const base64data = reader.result;

                                // Tìm vị trí dấu phẩy
                                const base64Index = base64data.indexOf(',');
                                // Kiểm tra xem có dữ liệu nào sau "base64,"
                                const hasNoExtraData = base64data.length !== base64Index + 1;

                                if (base64data.startsWith('data:image/') && hasNoExtraData) {
                                    onSuccess(file); // Gọi onSuccess nếu là hình ảnh hợp lệ và không có thêm dữ liệu
                                    // setUploadErrorProduct(false);
                                } else {
                                    message.error('Có file không hợp lệ!');
                                    // setUploadErrorProduct(true);
                                    onError(new Error('File không hợp lệ'));
                                }
                            };
                            reader.readAsDataURL(file); // Đọc file dưới dạng Base64
                        }}
                        onChange={handleUploadChange}
                    >
                        <Button icon={<UploadOutlined />} size="large">Nhấn để tải lên</Button>
                    </Upload>
                </Form.Item>
                <Button type="link" onClick={handleRemove}>Xóa Biến Thể</Button>
            </>
        );
    };

    const addVariant = () => {
        setVariants(prevVariants => [
            ...prevVariants,
            { id: prevVariants.length, newColor: false, color: null, size: null, sale_price: null, stock: null, image_variant: [] } // Khởi tạo với giá trị mặc định
        ]);
    };

    const removeVariant = (index) => {
        if (variants.length <= 1) {
            message.error('Không thể xóa biến thể, ít nhất một biến thể phải tồn tại!');
            return; // Ngăn không cho xóa nếu chỉ còn một biến thể
        }
        // Lưu dữ liệu hiện tại của form
        const variantFields = formVariant.getFieldsValue();

        // Xóa biến thể
        setVariants(prevVariants => {
            const newVariants = prevVariants.filter((_, i) => i !== index);

            // Cập nhật selectedVariants để xóa biến thể đã xóa
            setSelectedVariants(prev => {
                const newSelectedVariants = [...prev];
                newSelectedVariants.splice(index, 1);
                return newSelectedVariants;
            });

            // Reset các trường của form
            formVariant.resetFields();

            // Tạo một đối tượng mới để lưu lại các trường không bị xóa
            const updatedFields = {};
            newVariants.forEach((_, i) => {
                updatedFields[`variant[${i}]`] = {
                    sale_price: variantFields[`variant[${i}].sale_price`] || null,
                    stock: variantFields[`variant[${i}].stock`] || null,
                    color: variantFields[`variant[${i}].color`] || null, // Giữ lại màu sắc
                    sizes: variantFields[`variant[${i}].sizes`] || null, // Giữ lại kích thước
                    image_variant: variantFields[`variant[${i}].image_variant`] || [],
                };
            });

            // Cập nhật lại các trường còn lại
            formVariant.setFieldsValue(updatedFields);
            return newVariants;
        });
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

    const handleUploadProductChange = (info) => {
        const fileList = info.fileList;
        let hasInvalidFile = false; // Biến cờ để theo dõi lỗi
        let error = false

        // Kiểm tra từng file trong fileList
        fileList.forEach(file => {
            if (!(file.originFileObj instanceof Blob)) {
                hasInvalidFile = true; // Đánh dấu là có file không hợp lệ
            }
        });

        if (hasInvalidFile) {
            error = true
        } else {
            // Nếu tất cả file hợp lệ, kiểm tra từng file
            fileList.forEach(file => {
                const reader = new FileReader();
                reader.onloadend = () => {
                    const base64data = reader.result;
                    const base64Index = base64data.indexOf(',');
                    const hasNoExtraData = base64data.length !== base64Index + 1;

                    if (!base64data.startsWith('data:image/') || !hasNoExtraData) {
                        if (!hasInvalidFile) { // Chỉ hiển thị thông báo nếu chưa có thông báo nào
                            // message.error('Có file không hợp lệ!'); // Chỉ hiển thị thông báo một lần
                            hasInvalidFile = true; // Đánh dấu là có file không hợp lệ
                            error = true
                        }
                        error = true
                        console.log('true')
                    }
                };
                reader.readAsDataURL(file.originFileObj); // Đảm bảo sử dụng originFileObj
            });
        }
        setUploadErrorProduct(error)
    };


    const handleProductSubmit = async (value) => {
        if (variants.length === 0) {
            message.error('Vui lòng thêm ít nhất một biến thể trước khi gửi!');
            return; // Ngăn không cho gửi nếu không có biến thể
        }

        if (uploadErrorProduct) {
            message.error('Vui lòng sửa lỗi upload cho sản phẩm trước khi gửi!');
            return; // Ngăn không cho gửi nếu có lỗi
        }

        // Kiểm tra lỗi upload cho các biến thể
        const variantErrors = uploadErrorsVariant.some(error => error === true);
        if (variantErrors) {
            message.error('Vui lòng sửa lỗi upload cho các biến thể trước khi gửi!');
            return; // Ngăn không cho gửi nếu có lỗi
        }

        const variantFormErrors = variants.some((_, index) => {
            const variantFields = formVariant.getFieldsValue();
            return !variantFields[`variant[${index}].sale_price`] ||
                !variantFields[`variant[${index}].stock`] ||
                !variantFields[`variant[${index}].color`] ||
                !variantFields[`variant[${index}].sizes`] ||
                (uploadErrorsVariant[index] === true);
        });

        if (variantFormErrors) {
            message.error('Vui lòng sửa lỗi trong các biến thể trước khi gửi!');
            return; // Ngăn không cho gửi nếu có lỗi trong form variant
        }

        setSpinning(true)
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
                    variantArray.push({
                        color: variantsData[`variant[${i}].color`].toHex(),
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

                dispatch(setNotification({
                    type: 'success',
                    message: 'Thành công',
                    description: 'Thêm sản phẩm thành công!',
                }));

                nav('/admin/product');
            }
        } catch (error) {
            dispatch(setNotification({
                type: 'error',
                message: 'Lỗi',
                description: error.response?.data.error || error.response?.data.message || 'Lỗi khi thêm sản phẩm vào giỏ hàng!',
            }));
        } finally {
            setSpinning(false)
        }
    };

    return (
        <div>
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
            <div className="dashboard-page-content">
                <div className="row mb-9 align-items-center">
                    <div className="row">
                        <div className="col-sm-6 mb-8 mb-sm-0">
                            <h2 className="fs-4 mb-0">Thêm sản phẩm mới</h2>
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
                                Gửi
                            </Button>
                        </div>
                    </div>
                </div>
                <Row gutter={[24, 24]}>
                    <Col md={14}>
                        <div className="card mb-8 rounded-4" style={{ transform: 'none' }}>
                            <div className="card-body p-7">
                                <Form name="product" form={form} onFinish={handleProductSubmit} layout="vertical">
                                    <Row gutter={[24, 24]}>
                                        <Col md={8}>
                                            <Form.Item
                                                name="name"
                                                label="Tên Sản Phẩm"
                                                rules={[{ required: true, message: 'Vui lòng nhập tên sản phẩm!' }]}
                                                size="large"
                                            >
                                                <Input placeholder="Nhập vào đây" size="large" />
                                            </Form.Item>
                                        </Col>
                                        <Col md={8}>
                                            <Form.Item
                                                name="price"
                                                label="Giá"
                                                rules={[{ required: true, message: 'Vui lòng nhập giá sản phẩm!' }]}
                                                size="large"
                                            >
                                                <InputNumber
                                                    style={{ width: '100%' }}
                                                    placeholder="Nhập giá"
                                                    min={0}
                                                    size="large"
                                                />
                                            </Form.Item>
                                        </Col>
                                        <Col md={8}>
                                            <Form.Item
                                                name="short_description"
                                                label="Mô Tả Ngắn"
                                                rules={[{ required: true, message: 'Vui lòng nhập mô tả ngắn cho sản phẩm!' }]}
                                                size="large"
                                            >
                                                <Input
                                                    style={{ width: '100%' }}
                                                    placeholder="Nhập vào đây"
                                                    size="large"
                                                />
                                            </Form.Item>
                                        </Col>
                                    </Row>
                                    <Row gutter={[24, 24]}>
                                        <Col md={8}>
                                            <Form.Item
                                                name="status"
                                                label="Trạng Thái"
                                                rules={[{ required: true, message: 'Vui lòng chọn trạng thái sản phẩm!' }]}
                                                size="large"
                                            >
                                                <Select placeholder="Chọn trạng thái" options={[
                                                    { value: 'active', label: 'Hoạt Động' },
                                                    { value: 'deactive', label: 'Ngừng Hoạt Động' },
                                                ]} size="large" />
                                            </Form.Item>
                                        </Col>
                                        <Col md={8}>
                                            <Form.Item
                                                name="category_id"
                                                label="Danh Mục"
                                                rules={[{ required: true, message: 'Vui lòng chọn danh mục sản phẩm!' }]}
                                                size="large"
                                            >
                                                <Select placeholder="Chọn danh mục" options={[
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
                                                label="Thương Hiệu"
                                                rules={[{ required: true, message: 'Vui lòng chọn thương hiệu sản phẩm!' }]}
                                                size="large"
                                            >
                                                <Select placeholder="Chọn thương hiệu" options={[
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
                                        label="Mô Tả"
                                        rules={[{ required: true, message: 'Vui lòng nhập mô tả cho sản phẩm!' }]}
                                        size="large"
                                    >
                                        <Input.TextArea rows={3} placeholder="Mô tả" style={{ resize: 'none' }} />
                                    </Form.Item>
                                    <Form.Item
                                        rules={[{ required: true, message: 'Vui lòng tải lên ít nhất một hình ảnh!' }]}
                                        name="image"
                                        label="Tải Lên Hình Ảnh"
                                        valuePropName="fileList"
                                        getValueFromEvent={e => Array.isArray(e) ? e : e && e.fileList}
                                        size="large"
                                    >
                                        <Upload
                                            multiple
                                            name="image"
                                            listType="picture"
                                            maxCount={3}
                                            customRequest={async ({ file, onSuccess, onError }) => {
                                                const reader = new FileReader();
                                                reader.onloadend = () => {
                                                    const base64data = reader.result;

                                                    // Tìm vị trí dấu phẩy
                                                    const base64Index = base64data.indexOf(',');
                                                    // Kiểm tra xem có dữ liệu nào sau "base64,"
                                                    const hasNoExtraData = base64data.length !== base64Index + 1;

                                                    if (base64data.startsWith('data:image/') && hasNoExtraData) {
                                                        onSuccess(file); // Gọi onSuccess nếu là hình ảnh hợp lệ và không có thêm dữ liệu
                                                        setUploadErrorProduct(false);
                                                    } else {
                                                        message.error('Có file không hợp lệ!');
                                                        setUploadErrorProduct(true);
                                                        onError(new Error('File không hợp lệ'));
                                                    }
                                                };
                                                reader.readAsDataURL(file); // Đọc file dưới dạng Base64
                                            }}
                                            onChange={handleUploadProductChange}
                                        >
                                            <Button icon={<UploadOutlined />} size="large">Nhấn để tải lên</Button>
                                        </Upload>
                                    </Form.Item>
                                </Form>
                            </div>
                        </div>
                    </Col>
                    <Col md={10}>
                        <div className="card mb-8 rounded-4" style={{ transform: 'none' }}>
                            <div className="card-body p-7 d-flex flex-column gap-5">
                                <h5>Các Biến Thể</h5>
                                <Form name="variant" form={formVariant} layout="vertical">
                                    {variants.map((_, index) => (
                                        <VariantForm key={index} index={index} onRemove={removeVariant} formVariant={formVariant} />
                                    ))}
                                    <Button type="dashed" onClick={addVariant} style={{ width: '100%' }}>
                                        Thêm Biến Thể
                                    </Button>
                                </Form>
                            </div>
                        </div>
                    </Col>
                </Row>
            </div>
        </div>
    );
}

export default AddProduct;
