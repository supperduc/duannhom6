import ConfigFormAdmin from "@/js/components/Admin/ConfigFormAdmin";
import ConfigTableAdmin from "@/js/components/Admin/ConfigTableAdmin";
import { notification, Popconfirm, Select, Skeleton, Table } from "antd";
import axios from "axios";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

function Reviews() {
    const theme = useSelector(state => state.toggleMode.theme)
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState({
        star: '',
        product_id: ''
    });
    const [productOption, setProductOption] = useState();

    const fetchReview = async () => {
        try {
            // Tạo một mảng để chứa các tham số truy vấn
            const queryParams = [];

            // Kiểm tra xem star có tồn tại và không rỗng
            if (search.star) {
                queryParams.push(`star=${search.star}`);
            }

            // Kiểm tra xem product_id có tồn tại và không rỗng
            if (search.product_id) {
                queryParams.push(`product_id=${search.product_id}`);
            }

            // Nối các tham số với '&' và xây dựng URL đầy đủ
            const queryString = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
            let { data } = await axios.get(`/api/reviews${queryString}`);

            setReviews(data.data);
            setLoading(false)
        } catch (error) {
            console.log(error);
        }
    };

    const fetchProduct = async () => {
        try {
            const { data } = await axios.get('/api/products');
            setProductOption(data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchProduct();
    }, [])

    useEffect(() => {
        const handler = setTimeout(() => {
            fetchReview();
        }, 300);

        return () => {
            clearTimeout(handler);
        };
    }, [search]);

    const columns = [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
            align: 'center',
        },
        {
            title: 'Hình ảnh', // Tiêu đề cột mới
            dataIndex: 'image', // Thuộc tính chứa URL hình ảnh
            key: 'image',
            align: 'center',
            render: (image) => (
                <img src={`/storage/${image[0]}`} alt="Đánh giá" style={{ width: '50px', height: '50px', objectFit: 'cover' }} />
            ),
        },
        {
            title: 'Tên',
            dataIndex: 'name',
            key: 'name',
            align: 'center',
        },
        {
            title: 'Tổng số bình luận',
            dataIndex: 'reviews',
            key: 'reviews',
            align: 'center',
            render: (count) => count.length
        },
    ];

    const expandedRowRender = (review) => {
        const nestedColumns = [
            {
                title: 'Người dùng',
                dataIndex: ['user', 'name'],
                key: ['user', 'name'],
                align: 'center',
            },
            {
                title: 'Sao',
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
                title: 'Nội dung',
                dataIndex: 'content',
                key: 'content',
                align: 'center',
            },
            {
                title: 'Ngày',
                dataIndex: 'created_at',
                key: 'created_at',
                align: 'center',
            },
            {
                title: 'Hành động',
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

    return loading ? <Skeleton active /> : (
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
                    <h2 className="fs-4 mb-0">Danh sách đánh giá</h2>
                </div>
            </div>
            <div className="card mb-4 rounded-4 p-7" style={{ transform: "none" }}>
                <div className="d-flex justify-content-end">
                    <ConfigFormAdmin>
                        <div className='w-70 d-flex justify-content-end gap-5'>
                            <Select
                                allowClear
                                showSearch
                                optionFilterProp="label"
                                onChange={(value) => {
                                    setSearch({ ...search, product_id: value }) // Cập nhật product_id khi chọn sản phẩm
                                }}
                                style={{ width: '50%' }} size='large' options={[
                                    ...productOption?.map(item => ({
                                        value: item.id,
                                        label: item.name
                                    }))
                                ]}
                                placeholder="Tìm kiếm sản phẩm"
                            />
                            <Select
                                onChange={(value) => {
                                    setSearch({ ...search, star: value })
                                }}
                                style={{ width: '20%' }} defaultValue={''} size='large' options={[
                                    { value: '', label: 'Tất cả sao' },
                                    { value: '1', label: '1 sao' },
                                    { value: '2', label: '2 sao' },
                                    { value: '3', label: '3 sao' },
                                    { value: '4', label: '4 sao' },
                                    { value: '5', label: '5 sao' },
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