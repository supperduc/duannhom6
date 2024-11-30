import ConfigFormAdmin from "@/js/components/Admin/ConfigFormAdmin";
import ConfigTableAdmin from "@/js/components/Admin/ConfigTableAdmin";
import { Button, Col, Form, Input, Modal, notification, Popconfirm, Row, Select, Table } from "antd";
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
    const [search, setSearch] = useState({
        star: '',
        product_id: ''
    });
    const [confirmLoading, setConfimrLoading] = useState(false);
    const [productOption, setProductOption] = useState();

    const fetchReview = async () => {
        try {
            let { data } = await axios.get(`/api/reviews?star=${search.star}&product_id=${search.product_id}`);
            setReviews(data.data);
            setLoading(false);
            if (search.product_id === '') {
                setProductOption([...new Set(data.data.map(review => ({
                    value: review.id,
                    label: review.name
                })))])
            }
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchReview();
    }, [search]);

    const columns = [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
            align: 'center',
        },
        {
            title: 'Image', // Tiêu đề cột mới
            dataIndex: 'image', // Thuộc tính chứa URL hình ảnh
            key: 'image',
            align: 'center',
            render: (image) => (
                <img src={`/storage/${image[0]}`} alt="Review" style={{ width: '50px', height: '50px', objectFit: 'cover' }} />
            ),
        },
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            align: 'center',
        },
        {
            title: 'Total Comment',
            dataIndex: 'reviews',
            key: 'reviews',
            align: 'center',
            render: (count) => count.length
        },
    ];

    const expandedRowRender = (review) => {
        const nestedColumns = [
            {
                title: 'Use',
                dataIndex: ['user', 'name'],
                key: ['user', 'name'],
                align: 'center',
            },
            {
                title: 'Star',
                dataIndex: 'star',
                key: 'star',
                align: 'center',
                render: (star) => (
                    <div className="rating fs-12px">
                        <div className="empty-stars">
                            <span className="star"><i className="fa-solid fa-star" /></span>
                            <span className="star"><i className="fa-solid fa-star" /></span>
                            <span className="star"><i className="fa-solid fa-star" /></span>
                            <span className="star"><i className="fa-solid fa-star" /></span>
                            <span className="star"><i className="fa-solid fa-star" /></span>
                        </div>
                        <div className="filled-stars" style={{ width: `${star * 2}0%` }}>
                            <span className="star"><i className="fa-solid fa-star" /></span>
                            <span className="star"><i className="fa-solid fa-star" /></span>
                            <span className="star"><i className="fa-solid fa-star" /></span>
                            <span className="star"><i className="fa-solid fa-star" /></span>
                            <span className="star"><i className="fa-solid fa-star" /></span>
                        </div>
                    </div>
                )
            },
            {
                title: 'Content',
                dataIndex: 'content',
                key: 'content',
                align: 'center',
            },
            {
                title: 'Date',
                dataIndex: 'created_at',
                key: 'created_at',
                align: 'center',
            },
            {
                title: 'Action',
                fixed: 'right',
                align: 'center',
                render: (_, record) => {
                    return (
                        <div className="d-flex flex-nowrap justify-content-center">
                            <Popconfirm
                                title="Xác nhận xóa"
                                description="Bạn có chắc chắn muốn xóa đánh giá này không?"
                                onConfirm={async () => {
                                    try {
                                        let { status } = await axios.delete(`/api/reviews/${record.id}`);
                                        if (status) {
                                            fetchReview(); // Gọi lại hàm fetchReview để cập nhật danh sách
                                            notification.success({
                                                message: 'Xóa thành công',
                                                description: 'Đánh giá đã được xóa thành công.',
                                            }); // Hiển thị thông báo thành công
                                        }
                                    } catch (error) {
                                        notification.error({
                                            message: 'Xóa không thành công',
                                            description: 'Đã có lỗi xảy ra khi xóa đánh giá.',
                                        }); // Hiển thị thông báo lỗi nếu có
                                    }
                                }}
                                okText="Có"
                                cancelText="Không"
                            >
                                <button className="btn btn-outline-primary btn-hover-bg-danger btn-hover-border-danger btn-hover-text-light py-4 px-5 fs-13px btn-xs me-4">
                                    <i className="fa-solid fa-trash me-2"></i> Xóa
                                </button>
                            </Popconfirm>
                        </div >
                    )
                },
            },
        ];

        return (
            <Table
                columns={nestedColumns}
                dataSource={review.reviews}
                pagination={false}
                rowKey='id'
            />
        );
    };

    return (
        <>
            <style>
                {`
                    .ant-pagination-item-link {
                        color: ${theme === 'dark' ? 'white' : 'black'} !important; 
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
                <div className="d-flex justify-content-end">
                    <ConfigFormAdmin>
                        <div className='w-30 d-flex justify-content-end gap-5'>
                            <Select
                                onChange={(value) => {
                                    setSearch({ ...search, product_id: value }) // Cập nhật product_id khi chọn sản phẩm
                                }}
                                style={{ width: '40%' }} defaultValue={''} size='large' options={[
                                    { value: '', label: 'All' },
                                    // [...productOption]
                                ]} />
                            <Select
                                onChange={(value) => {
                                    setSearch({ ...search, star: value })
                                }}
                                style={{ width: '40%' }} defaultValue={''} size='large' options={[
                                    { value: '', label: 'All Stars' },
                                    { value: '1', label: '1 Star' },
                                    { value: '2', label: '2 Star' },
                                    { value: '3', label: '3 Star' },
                                    { value: '4', label: '4 Star' },
                                    { value: '5', label: '5 Star' },
                                ]} />
                        </div>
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
                            expandable={{
                                expandedRowRender: expandedRowRender,
                                rowExpandable: (review) => review.name !== '',
                            }}
                            pagination={false}
                        />
                    </ConfigTableAdmin>
                </div>
            </div>
        </>
    );
}

export default Reviews;