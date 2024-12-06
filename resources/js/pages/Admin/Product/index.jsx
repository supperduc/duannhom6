import ConfigFormAdmin from "@/js/components/Admin/ConfigFormAdmin";
import ConfigTableAdmin from "@/js/components/Admin/ConfigTableAdmin";
import { UploadOutlined } from "@ant-design/icons";
import { notification } from "antd";
import { Button, Col, ColorPicker, Form, Input, InputNumber, Modal, Popconfirm, Row, Select, Table, Upload } from 'antd';
import axios from 'axios';
import { memo, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

function index() {
    const nav = useNavigate();
    const theme = useSelector(state => state.toggleMode.theme);
    const [form] = Form.useForm();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedRowKeys, setSelectedRowKeys] = useState([]);
    const [categories, setCategories] = useState([]);
    const [brands, setBrands] = useState([]);
    const [search, setSearch] = useState({ category: 0, brand: 0, key: '', status: '' });
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editingVariant, setEditingVariant] = useState(null);
    const [validSizes, setValidSizes] = useState([]);
    const [productId, setProductId] = useState();
    const [selectedColor, setSelectedColor] = useState(null);
    const [api, contextHolder] = notification.useNotification({ maxCount: 1 })

    const sizeOptions = [36, 37, 38, 39, 40, 41, 42, 43, 44, 45];

    const ActionColumn = memo(({ record }) => (
        <div className="d-flex flex-nowrap justify-content-center">
            <button className="btn btn-success py-4 px-5 btn-xs fs-13px me-4" onClick={() => {
                form.resetFields();
                setEditingVariant(undefined);
                setIsModalVisible(true);
                setProductId(record.id);
                setSelectedColor(null);
            }}>
                <i className="fa-solid fa-plus me-2"></i> Thêm biến thể
            </button>
            <a role="button" onClick={() => nav(`edit/${record.id}`)} className="btn btn-primary py-4 px-5 btn-xs fs-13px me-4">
                <i className="fa-solid fa-pen me-2"></i> Chỉnh sửa
            </a>
            <Popconfirm
                title="Bạn có chắc chắn muốn xóa sản phẩm này?"
                description="Hành động này không thể hoàn tác."
                onConfirm={async () => {
                    try {
                        const { statusText } = await axios.delete(`/api/products/${record.id}`);
                        if (statusText === 'OK') fetchProducts(search);
                    } catch (error) {
                        console.log(error);
                    }
                }}
                okText="Có"
                cancelText="Không"
            >
                <button className="btn btn-outline-primary btn-hover-bg-danger btn-hover-border-danger btn-hover-text-light py-4 px-5 btn-xs me-4">
                    <i className="fa-solid fa-trash me-2"></i> Xóa
                </button>
            </Popconfirm>
        </div>
    ));

    const fetchCategories = async () => {
        try {
            const { data } = await axios.get('/api/category');
            const categoryOptions = data.map(category => ({
                value: category.id,
                label: category.name
            }));
            setCategories(categoryOptions);
        } catch (error) {
            console.error("Failed to fetch categories:", error);
        }
    };

    const fetchBrands = async () => {
        try {
            const { data } = await axios.get('/api/brands');
            const brandOptions = data.map(brand => ({
                value: brand.id,
                label: brand.name
            }));
            setBrands(brandOptions);
        } catch (error) {
            console.error("Failed to fetch brands:", error);
        }
    };

    const fetchProducts = async (search) => {
        try {
            const queryParams = [];
            if (search.key) queryParams.push(`key=${search.key}`);
            if (search.category) queryParams.push(`category_id=${search.category}`);
            if (search.brand) queryParams.push(`brand_id=${search.brand}`);
            if (search.status) queryParams.push(`status=${search.status}`);

            const queryString = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
            const { data } = await axios.get(`/api/products${queryString}`);
            setProducts(data);
            setLoading(false);
        } catch (error) {
            setLoading(false);
            console.error("Failed to fetch products:", error);
        }
    };

    useEffect(() => {
        fetchCategories();
        fetchBrands();
    }, []);

    useEffect(() => {
        const handler = setTimeout(() => {
            fetchProducts(search);
        }, 300);
        return () => clearTimeout(handler);
    }, [search]);

    const deleteSelectedProducts = async () => {
        try {
            await Promise.all(selectedRowKeys.map(async (id) => {
                await axios.delete(`/api/products/${id}`);
            }));
            fetchProducts(search);
            setSelectedRowKeys([]);
        } catch (error) {
            console.error("Failed to delete products:", error);
        }
    };

    const handleSubmitModal = async (values) => {
        const formData = new FormData();
        const { color, ...restValues } = values;
        Object.entries(restValues).forEach(([key, value]) => {
            formData.append(key, value);
        });
        if (values.image && values.image[0]) {
            formData.append('image', values.image[0].originFileObj);
        }
        formData.append('product_id', productId ?? editingVariant.product_id);
        formData.append('color', selectedColor)
        try {
            const { statusText } = editingVariant
                ? await axios.post(`/api/variants/update/${editingVariant.id}`, formData)
                : await axios.post('/api/variants', formData);
            if (statusText === 'Created') {
                fetchProducts(search);
                setIsModalVisible(false);
                setEditingVariant(undefined);
                setProductId(undefined);
                setSelectedColor(null);
                api.success({
                    message: 'Thành công',
                    description: 'Biến thể đã được thêm thành công!',
                });
            }
        } catch (error) {
            const errorMessage = error.response?.data?.message || 'Có lỗi xảy ra khi thêm biến thể. Vui lòng thử lại.';

            // Thông báo lỗi
            api.error({
                message: 'Lỗi',
                description: errorMessage,
            });
        }
    };

    const columns = useMemo(() => [
        {
            title: 'Hình ảnh',
            dataIndex: 'image',
            key: 'image',
            align: 'center',
            render: (text) => <img src={`/storage/${text[0]}`} alt="Product" style={{ width: '50px', height: '50px', objectFit: 'cover' }} />,
            fixed: 'left'
        },
        {
            title: 'Mã',
            dataIndex: 'product_code',
            key: 'product_code',
            fixed: 'left',
            align: 'center',
        },
        {
            title: 'Tên sản phẩm',
            dataIndex: 'name',
            key: 'name',
            align: 'center',
        },
        {
            title: 'Giá',
            dataIndex: 'price',
            key: 'price',
            align: 'center',
            render: (text) => <span>{Number(text).toLocaleString()} đ</span>,
        },
        {
            title: 'Mô tả',
            dataIndex: 'description',
            key: 'description',
            align: 'center',
            width: '300px',
            render: (text) => <div className="text-truncate-2line"><p>{text}</p></div>
        },
        {
            title: 'Danh mục',
            dataIndex: ['category', 'name'],
            key: 'category',
            align: 'center',
        },
        {
            title: 'Thương hiệu',
            dataIndex: ['brand', 'name'],
            key: 'brand',
            align: 'center',
        },
        {
            title: 'Trạng thái',
            align: 'center',
            dataIndex: 'status',
            key: 'status',
            render: (text) => (
                <span style={{ color: text === 'active' ? 'green' : 'red' }}>
                    {text === 'active' ? 'Kích hoạt' : 'Vô hiệu hóa'}
                </span>
            ),
        },
        {
            title: 'Hành động',
            align: 'center',
            fixed: 'right',
            render: (_, record) => (
                <ActionColumn record={record} />
            ),
        },
    ], [nav, search]);

    const expandedRowRender = useMemo(() => (record) => {
        if (!record.variants || record.variants.length === 0) {
            return null;
        }
        const variantColumns = [
            {
                title: 'Hình ảnh',
                dataIndex: 'image',
                key: 'image',
                align: 'center',
                render: (text) => <img src={`/storage/${text}`} alt="Variant" style={{ width: '50px', height: '50px', objectFit: 'cover' }} />,
            },
            {
                title: 'Màu',
                dataIndex: 'color',
                key: 'color',
                align: 'center',
                render: (text) => <span>#{text}</span>,
            },
            {
                title: 'Kích thước',
                dataIndex: 'size',
                key: 'size',
                align: 'center',
                render: (text) => <span>{text}</span>,
            },
            {
                title: 'Giá biến thể',
                dataIndex: 'sale_price',
                key: 'sale_price',
                align: 'center',
                render: (text) => <span>{Number(text).toLocaleString()} đ</span>,
            },
            {
                title: 'Tồn kho',
                dataIndex: 'stock',
                key: 'stock',
                align: 'center',
                render: (text) => <span>{text}</span>,
            },
            {
                title: 'Hành động',
                fixed: 'right',
                align: 'center',
                render: (_, variantRecord) => (
                    <div className="d-flex flex-nowrap justify-content-center">
                        <a role="button" onClick={async () => {
                            form.resetFields();
                            if (variantRecord.image) {
                                form.setFieldsValue({
                                    ...variantRecord,
                                    image: [{
                                        uid: '-1',
                                        name: 'image.png',
                                        status: 'done',
                                        url: `/storage/${variantRecord.image}`,
                                        response: {},
                                    }]
                                });
                            }
                            setEditingVariant(variantRecord);
                            setIsModalVisible(true);
                            setSelectedColor(variantRecord.color)
                            const existingSizes = record.variants
                                .filter(variant => variant.color === variantRecord.color)
                                .map(variant => variant.size);
                            setValidSizes(sizeOptions.filter(size => !existingSizes.includes(size)));
                        }} className="btn btn-primary py-4 px-5 btn-xs fs-13px me-4">
                            <i className="fa-solid fa-pen me-2"></i> Chỉnh sửa
                        </a>
                        <Popconfirm
                            title="Bạn có chắc chắn muốn xóa biến thể này?"
                            description="Hành động này không thể hoàn tác."
                            onConfirm={async () => {
                                try {
                                    const { statusText } = await axios.delete(`/api/variants/${variantRecord.id}`);
                                    if (statusText === 'OK') fetchProducts(search);
                                } catch (error) {
                                    console.log(error);
                                }
                            }}
                            okText="Có"
                            cancelText="Không"
                        >
                            <button className="btn btn-outline-primary btn-hover-bg-danger btn-hover-border-danger btn-hover-text-light py-4 px-5 btn-xs me-4">
                                <i className="fa-solid fa-trash me-2"></i> Xóa
                            </button>
                        </Popconfirm>
                    </div>
                ),
            },
        ];

        return (
            <Table
                columns={variantColumns}
                dataSource={record.variants}
                pagination={false}
                rowKey="id"
                style={{ textAlign: 'center' }}
            />
        );
    }, []);

    const rowSelection = useMemo(() => ({
        selectedRowKeys,
        onChange: (selectedRowKeys) => {
            setSelectedRowKeys(selectedRowKeys);
        },
    }), [selectedRowKeys]);

    return (
        <>
            {contextHolder}
            <style>
                {`
                .ant-pagination-item-link {
                    color: ${theme === 'dark' ? 'white' : 'black'} !important;
                }
                .ant-color-picker-clear{
                    border-color: ${theme === 'dark' ? 'white' : 'black'} !important;
                }
                .ant-color-picker-input-container .ant-select-selection-item{
                    color: black !important;
                }
                `}
            </style>
            <div className="row mb-9 align-items-center justify-content-between">
                <div className="col-md-6 mb-8 mb-md-0">
                    <h2 className="fs-4 mb-0">Danh sách sản phẩm</h2>
                </div>
                <div className="col-md-6 d-flex flex-wrap justify-content-md-end">
                    <Button
                        size="large"
                        style={{
                            background: '#4e7661',
                            border: 'none',
                            color: 'white'
                        }}
                        onClick={() => nav('add')}
                    >
                        Tạo mới
                    </Button>
                    {selectedRowKeys.length === 0 ? '' : (
                        <Popconfirm
                            title="Bạn có chắc chắn muốn xóa tất cả sản phẩm đã chọn không?"
                            onConfirm={deleteSelectedProducts}
                            okText="Có"
                            cancelText="Không"
                        >
                            <Button
                                size="large"
                                type="danger"
                                style={{
                                    marginLeft: '8px',
                                    border: `1px solid ${theme === 'dark' ? 'black' : '#91caff'}`,
                                    background: theme === 'dark' ? 'gray' : '#1677ff',
                                    color: theme === 'dark' ? 'black' : 'white'
                                }}
                                disabled={selectedRowKeys.length === 0}
                            >
                                Xóa đã chọn
                            </Button>
                        </Popconfirm>
                    )}
                </div>
            </div>
            <div className="card mb-4 rounded-4 p-7" style={{ transform: "none" }}>
                <div className="d-flex justify-content-between">
                    <ConfigFormAdmin>
                        <Input size="large" className='w-30' onChange={(event) => {
                            setSearch({ ...search, key: event.target.value });
                        }} placeholder="Tìm kiếm theo từ khóa" />
                        <div className='w-50 d-flex justify-content-end gap-5'>
                            <Select
                                onChange={(value) => {
                                    setSearch({ ...search, category: value });
                                }}
                                style={{ width: '40%' }} defaultValue={''} size='large' options={[
                                    { value: '', label: 'Tất cả danh mục' },
                                    ...categories
                                ]} />
                            <Select
                                onChange={(value) => {
                                    setSearch({ ...search, brand: value });
                                }}
                                style={{ width: '40%' }} defaultValue={''} size='large' options={[
                                    { value: '', label: 'Tất cả thương hiệu' },
                                    ...brands
                                ]} />
                            <Select
                                onChange={(value) => {
                                    setSearch({ ...search, status: value });
                                }}
                                style={{ width: '40%' }} defaultValue={''} size='large' options={[
                                    { value: '', label: 'Tất cả trạng thái' },
                                    { value: 'active', label: 'Kích hoạt' },
                                    { value: 'deactive', label: 'Vô hiệu hóa' },
                                ]} />
                        </div>
                    </ConfigFormAdmin>
                </div>
                <div className="card-body px-0 pt-7 pb-0">
                    <ConfigTableAdmin>
                        <Table
                            rowSelection={rowSelection}
                            className={theme === 'dark' ? 'custom-table-dark' : ''}
                            dataSource={products}
                            loading={loading}
                            columns={columns}
                            rowKey="id"
                            pagination={{
                                pageSize: 5,
                            }}
                            scroll={{
                                x: 'max-content',
                            }}
                            expandable={{
                                expandedRowRender,
                            }}
                        />
                    </ConfigTableAdmin>
                </div>
            </div>

            <ConfigFormAdmin>
                <Modal
                    forceRender
                    title={`${editingVariant ? 'Chỉnh sửa' : 'Thêm'} biến thể`}
                    open={isModalVisible}
                    onCancel={() => {
                        setIsModalVisible(false);
                        form.resetFields();
                        setValidSizes([]);
                        setProductId(undefined);
                        setSelectedColor(null);
                    }}
                    onOk={() => form.submit()}
                >
                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={handleSubmitModal}
                    >
                        <Row gutter={[24, 24]}>
                            <Col sm={12}>
                                <Form.Item
                                    name={`sale_price`}
                                    label='Giá bán'
                                    rules={[{ required: true }]}
                                >
                                    <Input
                                        size="large"
                                        onKeyDown={(e) => {
                                            const currentValue = e.target.value;
                                            if (!/[0-9-]/.test(e.key) && e.key !== 'Backspace' && e.key !== 'Tab' && e.key !== '.') {
                                                e.preventDefault();
                                            }
                                            if (e.key === '-' && currentValue.length > 0) {
                                                e.preventDefault();
                                            }
                                            if (currentValue.includes('-') && e.key === '-') {
                                                e.preventDefault();
                                            }
                                        }}
                                    />
                                </Form.Item>
                            </Col>
                            <Col sm={12}>
                                <Form.Item
                                    name={`stock`}
                                    label='Tồn kho'
                                    rules={[{ required: true }]}
                                >
                                    <InputNumber size="large" min={1} className='w-100' />
                                </Form.Item>
                            </Col>
                        </Row>
                        <Row gutter={[24, 24]}>
                            <Col sm={12}>
                                <Form.Item
                                    name={`color`}
                                    label='Màu'
                                    rules={[{ required: true }]}
                                >
                                    <ColorPicker
                                        style={{ width: '100%' }}
                                        showText
                                        size="large"
                                        onChange={(color) => {
                                            const colorHex = color.toHex(); // Lấy giá trị màu hex
                                            setSelectedColor(colorHex);

                                            // Kiểm tra các kích thước có sẵn như trước
                                            const existingSizes = products?.find(item => productId ? item.id === productId : editingVariant.product_id).variants
                                                .filter(variant => variant.color === colorHex)
                                                .map(variant => variant.size);
                                            const availableSizes = sizeOptions.filter(size => !existingSizes.includes(size));
                                            setValidSizes(availableSizes);

                                            if (availableSizes.length > 0) {
                                                form.setFieldsValue({ size: Math.min(...availableSizes) });
                                            } else {
                                                form.setFieldsValue({ size: undefined });
                                            }
                                        }}
                                    />
                                </Form.Item>
                            </Col>
                            <Col sm={12}>
                                <Form.Item
                                    name={`size`}
                                    label='Kích thước'
                                    rules={[{ required: true }]}
                                >
                                    <Select
                                        size="large"
                                        options={validSizes.map(item => ({
                                            value: item,
                                            label: item
                                        }))}
                                        disabled={!selectedColor && !editingVariant}
                                    />
                                </Form.Item>
                            </Col>
                        </Row>
                        <Form.Item
                            rules={[{ required: true }]}
                            name='image'
                            label="Tải lên hình ảnh"
                            valuePropName="fileList"
                            getValueFromEvent={e => Array.isArray(e) ? e : e && e.fileList}
                            size="large"
                        >
                            <Upload
                                name='image'
                                maxCount={1}
                                listType="picture"
                                customRequest={async ({ file, onSuccess }) => {
                                    onSuccess(file);
                                }}
                            >
                                <Button icon={<UploadOutlined />} size="large">Nhấp để tải lên</Button>
                            </Upload>
                        </Form.Item>
                    </Form>
                </Modal>
            </ConfigFormAdmin>
        </>
    );
}

export default index;