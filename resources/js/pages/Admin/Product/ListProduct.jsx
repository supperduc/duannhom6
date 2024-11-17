import { Button, Popconfirm, Table } from "antd";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Input } from "antd";
import ConfigFormAdmin from "@/js/components/Admin/ConfigFormAdmin";
import { Select } from "antd";
import ConfigTableAdmin from "@/js/components/Admin/ConfigTableAdmin";
import { useSelector } from "react-redux";

function ListProduct() {
    const nav = useNavigate();
    const theme = useSelector(state => state.toggleMode.theme);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true)
    const [selectedRowKeys, setSelectedRowKeys] = useState([]);
    const [categories, setCategories] = useState([]);
    const [brands, setBrands] = useState([]);
    const [search, setSearch] = useState({
        category: 0,
        brand: 0,
        key: '',
        status: ''
    })

    const fetchProducts = async (search) => {
        try {
            let { data } = await axios.get(`/api/products?key=${search.key}&category_id=${search.category}&brand_id=${search.brand}&status=${search.status}`);
            setProducts(data);
            const uniqueCategories = [...new Set(data.map(product => product.category))];
            const categoryOptions = uniqueCategories.map(category => ({
                value: category.id,
                label: category.name,
            }));
            setCategories(categoryOptions);

            const uniqueBrands = [...new Set(data.map(product => product.brand))];
            const brandOptions = uniqueBrands.map(brand => ({
                value: brand.id,
                label: brand.name,
            }));
            setBrands(brandOptions);
            setLoading(false)
        } catch (error) {
            setLoading(false)
        }
    };

    useEffect(() => {
        const handler = setTimeout(() => {
            fetchProducts(search);
        }, 300);

        return () => {
            clearTimeout(handler);
        };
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

    const columns = [
        {
            title: 'Image',
            dataIndex: 'image',
            key: 'image',
            render: (text) => <img src={`/storage/${text[0]}`} alt="Product" style={{ width: '50px', height: '50px', objectFit: 'cover' }} />, // Hiển thị ảnh
            fixed: 'left'
        },
        {
            title: 'Code',
            dataIndex: 'product_code',
            key: 'product_code',
            fixed: 'left'
        },
        {
            title: 'Tên sản phẩm',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'Giá',
            dataIndex: 'price',
            key: 'price',
            render: (text) => <span>{Number(text).toLocaleString()} đ</span>, // Hiển thị giá kèm đơn vị
        },
        {
            title: 'Mô tả',
            dataIndex: 'description',
            key: 'description',
        },
        {
            title: 'Danh mục',
            dataIndex: ['category', 'name'],
            key: 'category',
        },
        {
            title: 'Thương hiệu',
            dataIndex: ['brand', 'name'],
            key: 'brand',
        },
        {
            title: 'Trạng thái',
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
            fixed: 'right',
            render: (_, record) => (
                <div className="d-flex flex-nowrap justify-content-center">
                    <a role="button" onClick={() => {
                        nav(`edit/${record.id}`)
                    }} className="btn btn-primary py-4 px-5 btn-xs fs-13px me-4">
                        <i className="fa-solid fa-pen me-2"></i> Edit
                    </a>
                    <Popconfirm
                        title="Delete the user"
                        description="Are you sure to delete this user?"
                        onConfirm={async () => {
                            try {
                                let { status } = await axios.delete(`/api/products/${record.id}`);
                                if (status === 200) fetchProducts(search)
                            } catch (error) {
                                console.log(error);
                            }
                        }}
                        okText="Yes"
                        cancelText="No"
                    >
                        <button className="btn btn-outline-primary btn-hover-bg-danger btn-hover-border-danger btn-hover-text-light py-4 px-5 fs-13px btn-xs me-4">
                            <i className="fa-solid fa-trash me-2"></i> Delete
                        </button>
                    </Popconfirm>
                </div >
            ),
        },
    ];

    const expandedRowRender = (record) => {
        if (!record.variants || record.variants.length === 0) {
            return null; // or return an empty string, or a message indicating no variants
        }
        const variantColumns = [
            {
                title: 'Màu',
                dataIndex: 'color',
                key: 'variant_code',
            },
            {
                title: 'Cỡ',
                dataIndex: 'size',
                key: 'variant_name',
            },
            {
                title: 'Giá biến thể',
                dataIndex: 'sale_price',
                key: 'variant_price',
                render: (text) => <span>{Number(text).toLocaleString()} đ</span>,
            },
            {
                title: 'Tồn kho',
                dataIndex: 'stock'
            },
            {
                title: 'Action',
                fixed: 'right',
                render: (_, record) => (
                    <div className="d-flex flex-nowrap justify-content-center">
                        <a role="button" onClick={() => {

                        }} className="btn btn-primary py-4 px-5 btn-xs fs-13px me-4">
                            <i className="fa-solid fa-pen me-2"></i> Edit
                        </a>
                        <Popconfirm
                            title="Delete the user"
                            description="Are you sure to delete this user?"
                            onConfirm={async () => {
                                // try {
                                //     let { status } = await axios.delete(`/api/users/${record.id}`);
                                //     if (status === 200) fetchUsers('')
                                // } catch (error) {
                                //     console.log(error);
                                // }
                            }}
                            okText="Yes"
                            cancelText="No"
                        >
                            <button className="btn btn-outline-primary btn-hover-bg-danger btn-hover-border-danger btn-hover-text-light py-4 px-5 fs-13px btn-xs me-4">
                                <i className="fa-solid fa-trash me-2"></i> Delete
                            </button>
                        </Popconfirm>
                    </div >
                ),
            },
        ];

        return (
            <Table
                columns={variantColumns}
                dataSource={record.variants} // Giả sử mỗi sản phẩm có một mảng variants
                pagination={false}
                rowKey="id" // Hoặc một thuộc tính duy nhất khác
            />
        );
    };

    const rowSelection = {
        selectedRowKeys,
        onChange: (selectedRowKeys) => {
            setSelectedRowKeys(selectedRowKeys);
        },
    };

    return (
        <>
            <div className="row mb-9 align-items-center justify-content-between">
                <div className="col-md-6 mb-8 mb-md-0">
                    <h2 className="fs-4 mb-0">List Product</h2>
                </div>
                <div className="col-md-6 d-flex flex-wrap justify-content-md-end">
                    <Button
                        size="large"
                        style={
                            {
                                background: '#4e7661',
                                border: 'none',
                                color: 'white'
                            }
                        }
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
                                type="danger"
                                style={{
                                    marginLeft: '8px',
                                    border: '1px solid black',
                                    background: 'gray'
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
                            setSearch({ ...search, key: event.target.value })
                        }} placeholder="Search by keyword" />
                        <div className='w-30 d-flex justify-content-end gap-5'>
                            <Select
                                onChange={(value) => {
                                    setSearch({ ...search, category: value })
                                }}
                                style={{ width: '40%' }} defaultValue={''} size='large' options={[
                                    { value: '', label: 'All Category' },
                                    ...categories
                                ]} />
                            <Select
                                onChange={(value) => {
                                    setSearch({ ...search, brand: value })
                                }}
                                style={{ width: '40%' }} defaultValue={''} size='large' options={[
                                    { value: '', label: 'All Brand' },
                                    ...brands
                                ]} />
                            <Select
                                onChange={(value) => {
                                    setSearch({ ...search, status: value })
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
        </>
    );
}

export default ListProduct;
