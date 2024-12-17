import { setNotification } from "@/js/redux/notification";
import { LoadingOutlined, UploadOutlined } from "@ant-design/icons";
import { message } from "antd";
import { Button, Col, Form, Input, InputNumber, Row, Select, Spin, Upload } from "antd";
import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

function EditProduct() {
    const nav = useNavigate();
    const dispatch = useDispatch();
    const [form] = Form.useForm();
    const { id } = useParams(); // Lấy id sản phẩm từ URL
    const [cate, setCate] = useState([]);
    const [brand, setBrand] = useState([]);
    const [product, setProduct] = useState()
    const [spinning, setSpinning] = useState(false);
    const [uploadErrorProduct, setUploadErrorProduct] = useState(false);


    async function urlToFile(url, filename, mimeType) {
        const response = await fetch(url);
        const blob = await response.blob(); // Chuyển đổi phản hồi thành Blob
        const file = new File([blob], filename, { type: mimeType });
        return file; // Trả về đối tượng File
    }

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

    const fetchProduct = async () => {
        try {
            let { data } = await axios.get(`/api/products/details/${id}`); // Lấy thông tin sản phẩm theo id
            setProduct(data)
            form.setFieldsValue({ ...data, image: null }); // Đặt giá trị cho form từ dữ liệu sản phẩm
            if (data.image.length > 0) { // Giả sử 'image' là thuộc tính chứa mảng đường dẫn ảnh
                const fileList = await Promise.all(data.image.map(async (url, index) => {
                    const file = await urlToFile(`/storage/${url}`, `image-${index}.jpg`, 'image/jpeg'); // Chuyển đổi URL thành file
                    return {
                        uid: index, // Mỗi file cần có uid duy nhất
                        name: `image-${index}`, // Tên file
                        status: 'done', // Trạng thái file
                        url: `/storage/${url}`, // Đường dẫn ảnh
                        originFileObj: file // Đặt đối tượng file thực tế
                    };
                }));
                form.setFieldsValue({ image: fileList }); // Đặt giá trị cho trường image
            }
        } catch (error) {
            console.log(error);
        } finally {
            setSpinning(false)
        }
    };

    useEffect(() => {
        setSpinning(true)
        fetchCate();
        fetchBrand();
        fetchProduct(); // Gọi hàm lấy thông tin sản phẩm
    }, [id]);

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
            setUploadErrorProduct(true)
        } else {
            // Nếu tất cả file hợp lệ, kiểm tra từng file
            fileList.forEach(file => {
                const reader = new FileReader();
                reader.onloadend = () => {
                    const base64data = reader.result;
                    const base64Index = base64data.indexOf(',');
                    const hasNoExtraData = base64data.length !== base64Index + 1;

                    if (base64data.startsWith('data:image/') && hasNoExtraData) {
                        setUploadErrorProduct(false)
                    } else {
                        if (!hasInvalidFile) { // Chỉ hiển thị thông báo nếu chưa có thông báo nào
                            // message.error('Có file không hợp lệ!'); // Chỉ hiển thị thông báo một lần
                            hasInvalidFile = true; // Đánh dấu là có file không hợp lệ
                        }
                        setUploadErrorProduct(true)
                    }
                };
                reader.readAsDataURL(file.originFileObj); // Đảm bảo sử dụng originFileObj
            });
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
                            <h2 className="fs-4 mb-0">Chỉnh sửa sản phẩm</h2>
                        </div>
                        <div className="col-sm-6 d-flex flex-wrap justify-content-sm-end" style={{ paddingRight: 0 }}>
                            <Button
                                size="large"
                                style={{
                                    background: '#4e7661',
                                    border: 'none',
                                    color: 'white'
                                }}
                                onClick={() => form.submit()}
                            >
                                Gửi
                            </Button>
                        </div>
                    </div>
                </div>
                <div className="card mb-8 rounded-4" style={{ transform: 'none' }}>
                    <div className="card-body p-7">
                        <Form form={form}
                            onFinish={async (value) => {
                                if (uploadErrorProduct) {
                                    message.error('Vui lòng sửa lỗi upload cho sản phẩm trước khi gửi!');
                                    return; // Ngăn không cho gửi nếu có lỗi
                                }
                                const formData = new FormData();
                                Object.keys(value).forEach((key) => {
                                    if (key === 'image') {
                                        value[key].forEach(file => {
                                            // Kiểm tra file có tồn tại và lấy originFileObj
                                            if (file.originFileObj) {
                                                formData.append('image[]', file.originFileObj);
                                            } else {
                                                console.log('File không xác định', file);
                                            }
                                        });
                                    } else {
                                        formData.append(key, value[key]);
                                    }
                                });

                                formData.append('product_code', product.product_code)
                                // Gửi formData đi
                                try {
                                    const { statusText } = await axios.post(`/api/products/update/${id}`, formData);
                                    if (statusText === 'OK') {
                                        dispatch(setNotification({
                                            type: 'success',
                                            message: 'Thành công',
                                            description: 'Sửa sản phẩm thành công!',
                                        }));
                                        nav(`/admin/product`)
                                    }
                                } catch (error) {
                                    dispatch(setNotification({
                                        type: 'error',
                                        message: 'Lỗi',
                                        description: error.response?.data.error || 'Lỗi khi thêm sản phẩm vào giỏ hàng!',
                                    }));
                                }

                            }}
                            layout="vertical">
                            <Row gutter={[24, 24]}>
                                <Col md={8}>
                                    <Form.Item
                                        name="name"
                                        label="Tên sản phẩm"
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
                                        label="Mô tả ngắn"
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
                                        label="Trạng thái"
                                        rules={[{ required: true, message: 'Vui lòng chọn trạng thái sản phẩm!' }]}
                                        size="large"
                                    >
                                        <Select placeholder="Chọn trạng thái" options={[
                                            { value: 'active', label: 'Kích hoạt' },
                                            { value: 'deactive', label: 'Không kích hoạt' },
                                        ]} size="large" />
                                    </Form.Item>
                                </Col>
                                <Col md={8}>
                                    <Form.Item
                                        name="category_id"
                                        label="Danh mục"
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
                                        label="Thương hiệu"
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
                                label="Mô tả"
                                rules={[{ required: true, message: 'Vui lòng nhập mô tả sản phẩm!' }]}
                                size="large"
                            >
                                <Input.TextArea rows={3} placeholder="Mô tả" style={{ resize: 'none' }} />
                            </Form.Item>
                            <Form.Item
                                name="image"
                                label="Tải lên hình ảnh"
                                valuePropName="fileList"
                                getValueFromEvent={e => Array.isArray(e) ? e : e && e.fileList}
                                rules={[{ required: true, message: 'Vui lòng tải lên ít nhất một hình ảnh!' }]}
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
                                    onChange={handleUploadChange}
                                >
                                    <Button icon={<UploadOutlined />} size="large">Nhấn để tải lên</Button>
                                </Upload>
                            </Form.Item>
                        </Form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default EditProduct;
