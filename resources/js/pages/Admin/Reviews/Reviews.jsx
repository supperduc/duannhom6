import ConfigFormAdmin from "@/js/components/Admin/ConfigFormAdmin";
import ConfigTableAdmin from "@/js/components/Admin/ConfigTableAdmin";
import { Button, Col, Form, Input, Modal, Popconfirm, Row, Table } from "antd";
import axios from "axios";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";


function Reviews() {
    const theme = useSelector(state => state.toggleMode.theme)
    const [form] = Form.useForm();
    const [reviews, setReviews] = useState([]);
    const [isEdit, setIsEdit] = useState(undefined);
    const [open, setOpen] = useState(false)
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [confirmLoading, setConfimrLoading] = useState(false);
    const [products, setProducts] = useState([]);

    const fetchReview = async () => {
        try {
            let { data } = await axios.get('/api/reviews');
            setReviews(data.data);
            setLoading(false)
        } catch (error) {
            console.log(error);
        }
    };

    const fetchProducts = async () => {
        try {
            let { data } = await axios.get('/api/products'); // API lấy danh sách sản phẩm
            setProducts(data);
        } catch (error) {
            console.log(error);
        }
    };

    // Gọi fetchProducts trong useEffect
    useEffect(() => {
        fetchReview();
        fetchProducts();
    }, []);

    const columns = [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
            align: 'center', // Add this line
        },
        {
            title: 'Star',
            dataIndex: 'star',
            key: 'star',
            align: 'center', // Add this line
        },
        {
            title: 'Content',
            dataIndex: 'content',
            key: 'content',
            align: 'center', // Add this line
        },
        {
            title: 'Product',
            dataIndex: ["order_item", "product_id"],
            key: 'product_id',
            align: 'center',
            render: (text, record) => {
                const product = products.find(p => p.id === text);
                return product ? product.name : 'N/A';
            }
        },
        {
            title: 'User',
            dataIndex: ["user", "name"],
            key: "user_name",
            align: 'center', // Add this line
        },
        {
            title: 'Order',
            dataIndex: ['order_item', 'order', 'order_code'],
            key: 'order_id',
            align: 'center', // Add this line
        },
        {
            title: 'Actions',
            key: 'actions',
            align: 'center', // Add this line
            render: (_, review) => (
                <div className="d-flex flex-nowrap justify-content-center">
                    <Popconfirm
                        title="Delete the task"
                        description="Are you sure to delete this task?"
                        onConfirm={async () => {
                            try {
                                let { statusText } = await axios.delete(`/api/reviews/${review.id}`);
                                if (statusText === 'OK') fetchReview()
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
                </div>
            ),
        },
    ];

    return (
        <>
            <style>
                {`
                    .ant-pagination-item-link {
                        color: ${theme === 'dark' ? 'white' : 'black'} !important; /* Thay đổi màu sắc của mũi tên */
                    }
                `}
            </style>
            <ConfigFormAdmin>
                <Modal
                    title={`${isEdit ? 'Edit' : 'Add'} Category`}
                    open={open}
                    footer={[
                        <div className="d-flex justify-content-end gap-5" key={1}>
                            <Button
                                style={{ background: 'white', border: 'none', color: 'black' }}
                                onClick={() => {
                                    setIsEdit(undefined)
                                    setOpen(false);
                                    form.resetFields();
                                }}
                            >
                                Cancel
                            </Button>
                            <Button
                                loading={confirmLoading}
                                style={{ background: '#4e7661', border: 'none', color: 'white' }}
                                onClick={() => {
                                    form.submit()
                                }}
                            >
                                OK
                            </Button>
                        </div>
                    ]}
                    onCancel={() => {
                        setIsEdit(undefined)
                        setOpen(false)
                        form.resetFields();
                    }}
                >
                    <Form
                        name='form'
                        form={form}
                        layout='vertical'
                        onFinish={async (values) => {
                            setConfimrLoading(true)
                            try {
                                let { statusText } = isEdit ? await axios.post(`/api/category/${isEdit}`, values) : await axios.post(`/api/category`, values);
                                if (statusText === 'OK') {
                                    fetchReview();
                                    setIsEdit(undefined)
                                    setOpen(false);
                                    setConfimrLoading(false);
                                    form.resetFields();
                                }
                            } catch (error) {
                                console.log(error)
                            }
                        }}
                    >
                        <Row gutter={[24, 24]}>
                            <Col xs={24} md={12}>
                                <Form.Item
                                    name='name'
                                    label="Name"
                                    rules={[{ required: true }]}
                                >
                                    <Input size='large' />
                                </Form.Item>
                            </Col>
                            <Col xs={24} md={12}>
                                <Form.Item
                                    name='slug'
                                    label="Slug"
                                    rules={[{ required: true }]}
                                >
                                    <Input size='large' />
                                </Form.Item>
                            </Col>
                        </Row>
                    </Form>
                </Modal>
            </ConfigFormAdmin>
            <div className="row mb-9 align-items-center justify-content-between">
                <div className="col-md-6 mb-8 mb-md-0">
                    <h2 className="fs-4 mb-0">List Reviews</h2>
                </div>
                <div className="col-md-6 d-flex flex-wrap justify-content-md-end">
                    <Button size="large" style={{ background: '#4e7661', border: 'none', color: 'white' }} onClick={() => setOpen(true)}>
                        Create new
                    </Button>
                </div>
            </div>
            <div className="card mb-4 rounded-4 p-7" style={{ transform: "none" }}>
                <div className="d-flex w-30">
                    <ConfigFormAdmin>
                        <Input size="large" onChange={(event) => {
                            setSearch(event.target.value)
                        }} placeholder="Search by name or slug" />
                    </ConfigFormAdmin>
                </div>
                <div className="card-body px-0 pt-7 pb-0">
                    <ConfigTableAdmin>
                        <Table
                            className={theme === 'dark' ? 'custom-table-dark' : ''}
                            dataSource={reviews}
                            loading={loading}
                            columns={columns}
                            rowKey="id"
                            pagination={false}
                        />
                    </ConfigTableAdmin>
                </div>
            </div>
        </>
    );
}

export default Reviews;
