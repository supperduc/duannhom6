import ConfigFormAdmin from "@/js/components/Admin/ConfigFormAdmin";
import ConfigTableAdmin from "@/js/components/Admin/ConfigTableAdmin";
import { UploadOutlined } from "@ant-design/icons";
import { Upload, InputNumber, Button, Col, Form, Input, Modal, Popconfirm, Row, Select, Table } from 'antd';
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
    const [isAddingNewColor, setIsAddingNewColor] = useState(false);
    const [selectedColor, setSelectedColor] = useState(null);

    const colorOptions = ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'pink', 'brown', 'gray', 'black', 'white', 'cyan', 'magenta', 'lime', 'maroon', 'navy', 'olive', 'silver', 'teal', 'indigo'];
    const sizeOptions = [36, 37, 38, 39, 40, 41, 42, 43, 44, 45];

    const ActionColumn = memo(({ record }) => (
        <div className="d-flex flex-nowrap justify-content-center">
            <button className="btn btn-success py-4 px-5 btn-xs fs-13px me-4" onClick={() => {
                form.resetFields();
                setEditingVariant(undefined);
                setIsModalVisible(true);
                setProductId(record.id);
            }}>
                <i className="fa-solid fa-plus me-2"></i> Add Variant
            </button>
            <a role="button" onClick={() => nav(`edit/${record.id}`)} className="btn btn-primary py-4 px-5 btn-xs fs-13px me-4">
                <i className="fa-solid fa-pen me-2"></i> Edit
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
                okText=" Có"
                cancelText="Không"
            >
                <button className="btn btn-outline-primary btn-hover-bg-danger btn-hover-border-danger btn-hover-text-light py-4 px-5 btn-xs me-4">
                    <i className="fa-solid fa-trash me-2"></i> Delete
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
            if (search.key) queryParams.push(`key=${ search.key}`);
            if (search.category) queryParams.push(`category_id=${search.category}`);
            if (search.brand) queryParams.push(`brand_id=${search.brand}`);
            if (search.status) queryParams.push(`status=${search.status}`);

            const queryString = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
            console.log(queryString)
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
        if (isAddingNewColor) {
            values.color = values.new_color;
        }

        const formData = new FormData();
        Object.entries(values).forEach(([key, value]) => {
            formData.append(key, value);
        });
        if (values.image && values.image[0]) {
            formData.append('image', values.image[0].originFileObj);
        }
        formData.append('product_id', productId ?? editingVariant.product_id);
        try {
            const { statusText } = editingVariant
                ? await axios.post(`/api/variants/update/${editingVariant.id}`, formData)
                : await axios.post('/api/variants', formData);
            if (statusText === 'OK') {
                fetchProducts(search);
                setIsModalVisible(false);
                setEditingVariant(undefined);
                setProductId(undefined);
                setSelectedColor(null);
            }
        } catch (error) {
            console.error("Failed to update variant:", error);
        }
    };

    const columns = useMemo(() => [
        {
            title: 'Image',
            dataIndex: 'image',
            key: 'image',
            align: 'center',
            render: (text) => <img src={`/storage/${text[0]}`} alt="Product" style={{ width: '50px', height: '50px', objectFit: 'cover' }} />,
            fixed: 'left'
        },
        {
            title: 'Code',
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
                    {text === 'active' ? 'Active' : 'Deactive'}
                </span>
            ),
        },
        {
            title: 'Action',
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
                title: 'Image',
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
                render: (text) => <span>{text.charAt(0).toUpperCase() + text.slice(1)}</span>,
            },
            {
                title: 'Cỡ',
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
                title: 'Action',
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
                            const existingSizes = record.variants
                                .filter(variant => variant.color === variantRecord.color)
                                .map(variant => variant.size);
                            setValidSizes(sizeOptions.filter(size => !existingSizes.includes(size)));
                        }} className="btn btn-primary py-4 px-5 btn-xs fs-13px me-4">
                            <i className="fa-solid fa-pen me-2"></i> Edit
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
                                <i className="fa-solid fa-trash me-2"></i> Delete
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
            <style>
                {`
                .ant-pagination-item-link {
                    color: ${theme === 'dark' ? 'white' : 'black'} !important;
                }
                `}
            </style>
            <div className="row mb-9 align-items-center justify-content-between">
                <div className="col-md-6 mb-8 mb-md-0">
                    <h2 className="fs-4 mb-0">List Product</h2>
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
                        Create new
                    </Button>
                    {selectedRowKeys.length === 0 ? '' : (
                        <Popconfirm
                            title="Are you sure to delete all selected products?"
                            onConfirm={deleteSelectedProducts}
                            okText="Yes"
                            cancelText="No"
                        >
                            <Button
                                size="large"
                                type=" danger"
                                style={{
                                    marginLeft: '8px',
                                    border: `1px solid ${theme === 'dark' ? 'black' : '#91caff'}`,
                                    background: theme === 'dark' ? 'gray' : '#1677ff',
                                    color: theme === 'dark' ? 'black' : 'white'
                                }}
                                disabled={selectedRowKeys.length === 0}
                            >
                                Delete Selected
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
                        }} placeholder="Search by keyword" />
                        <div className='w-50 d-flex justify-content-end gap-5'>
                            <Select
                                onChange={(value) => {
                                    setSearch({ ...search, category: value });
                                }}
                                style={{ width: '40%' }} defaultValue={''} size='large' options={[
                                    { value: '', label: 'All Category' },
                                    ...categories
                                ]} />
                            <Select
                                onChange={(value) => {
                                    setSearch({ ...search, brand: value });
                                }}
                                style={{ width: '40%' }} defaultValue={''} size='large' options={[
                                    { value: '', label: 'All Brand' },
                                    ...brands
                                ]} />
                            <Select
                                onChange={(value) => {
                                    setSearch({ ...search, status: value });
                                }}
                                style={{ width: '40%' }} defaultValue={''} size='large' options={[
                                    { value: '', label: 'All Status' },
                                    { value: 'active', label: 'Active' },
                                    { value: 'deactive', label: 'Deactive' },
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
                    title={`${editingVariant ? 'Edit' : 'Add'} Variant`}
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
                                    label='Sale Price'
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
                                    label='Stock'
                                    rules={[{ required: true }]}
                                >
                                    <InputNumber size="large" min={1} className='w-100' />
                                </Form.Item>
                            </Col>
                        </Row>
                        <Row gutter={[24, 24]}>
                            <Col sm={isAddingNewColor ? 8 : 12}>
                                <Form.Item
                                    name={`color`}
                                    label='Color'
                                    rules={[{ required: true }]}
                                >
                                    <Select
                                        size="large"
                                        options={[
                                            { label: 'Add New Color', value: 'new' },
                                            ...colorOptions.map(item => ({
                                                value: item,
                                                label: <span>{item.charAt(0).toUpperCase() + item.slice(1)}</span>
                                            }))
                                        ]}
                                        onChange={async (color) => {
                                            setSelectedColor(color);
                                            setIsAddingNewColor(color === 'new');
                                            const existingSizes = products?.find(item => productId ? item.id === productId : editingVariant.product_id).variants
                                                .filter(variant => variant.color === color)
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
                            {isAddingNewColor && (
                                <Col sm={8}>
                                    <Form.Item
                                        name={`new_color`}
                                        label='New Color'
                                        rules={[{ required: true }]}
                                    >
                                        <Input size="large" placeholder="Enter new color" />
                                    </Form.Item>
                                </Col>
                            )}
                            <Col sm={isAddingNewColor ? 8 : 12}>
                                <Form.Item
                                    name={`size`}
                                    label='Sizes'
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
                            label="Upload Image"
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
                                <Button icon={<UploadOutlined />} size="large">Click to upload</Button>
                            </Upload>
                        </Form.Item>
                    </Form>
                </Modal>
            </ConfigFormAdmin>
        </>
    );
}

export default index;