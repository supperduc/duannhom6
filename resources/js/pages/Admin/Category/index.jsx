import ConfigFormAdmin from "@/js/components/Admin/ConfigFormAdmin";
import ConfigTableAdmin from "@/js/components/Admin/ConfigTableAdmin";
import { Button, Col, Form, Input, Modal, Popconfirm, Row, Table } from "antd";
import axios from "axios";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

function index() {
    const theme = useSelector(state => state.toggleMode.theme)
    const [form] = Form.useForm();
    const [cates, setCates] = useState([]);
    const [isEdit, setIsEdit] = useState(undefined);
    const [open, setOpen] = useState(false)
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [confirmLoading, setConfimrLoading] = useState(false);

    const fetchCate = async (search) => {
        try {
            let { data } = await axios.get(`/api/category?key=${search}`);
            setCates(data);
            setLoading(false)
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        const timeout = setTimeout(() => {
            fetchCate(search);
        }, 300); // Thay đổi thời gian debounce ở đây (300ms)

        return () => clearTimeout(timeout); // Xóa timeout khi component unmount hoặc khi search thay đổi
    }, [search]);

    const columns = [
        {
            title: 'Tên',
            dataIndex: 'name',
            key: 'name',
            align: 'center', // Thêm dòng này
        },
        {
            title: 'Slug',
            dataIndex: 'slug',
            key: 'slug',
            align: 'center', // Thêm dòng này
        },
        {
            title: 'Hành động',
            key: 'actions',
            align: 'center', // Thêm dòng này
            render: (_, cate) => (
                <div className="d-flex flex-nowrap justify-content-center">
                    <a role="button" onClick={() => {
                        form.setFieldsValue(cate)
                        setIsEdit(cate.id);
                        setOpen(true);
                    }} className="btn btn-primary py-4 px-5 btn-xs fs-13px me-4">
                        <i className="fa-solid fa-pen me-2"></i> Chỉnh sửa
                    </a>
                    <Popconfirm
                        title="Xóa nhiệm vụ"
                        description="Bạn có chắc chắn muốn xóa nhiệm vụ này không?"
                        onConfirm={async () => {
                            try {
                                let { statusText } = await axios.delete(`/api/category/${cate.id}`);
                                if (statusText === 'OK') fetchCate()
                            } catch (error) {
                                console.log(error);
                            }
                        }}
                        okText="Có"
                        cancelText="Không"
                    >
                        <button className="btn btn-outline-primary btn-hover-bg-danger btn-hover-border-danger btn-hover-text-light py-4 px-5 fs-13px btn-xs me-4">
                            <i className="fa-solid fa-trash me-2"></i> Xóa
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
                    forceRender
                    title={`${isEdit ? 'Chỉnh sửa' : 'Thêm'} Danh mục`}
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
                                Hủy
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
                        layout=' vertical'
                        onFinish={async (values) => {
                            setConfimrLoading(true)
                            try {
                                let { statusText } = isEdit ? await axios.post(`/api/category/${isEdit}`, values) : await axios.post(`/api/category`, values);
                                if (statusText === 'OK') {
                                    fetchCate();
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
                                    label="Tên"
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
                    <h2 className="fs-4 mb-0">Danh sách Danh mục</h2>
                </div>
                <div className="col-md-6 d-flex flex-wrap justify-content-md-end">
                    <Button size="large" style={{ background: '#4e7661', border: 'none', color: 'white' }} onClick={() => setOpen(true)}>
                        Tạo mới
                    </Button>
                </div>
            </div>
            <div className="card mb-4 rounded-4 p-7" style={{ transform: "none" }}>
                <div className="d-flex w-30">
                    <ConfigFormAdmin>
                        <Input size="large" onChange={(event) => {
                            setSearch(event.target.value)
                        }} placeholder="Tìm kiếm theo tên hoặc slug" />
                    </ConfigFormAdmin>
                </div>
                <div className="card-body px-0 pt-7 pb-0">
                    <ConfigTableAdmin>
                        <Table
                            className={theme === 'dark' ? 'custom-table-dark' : ''}
                            dataSource={cates}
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

export default index;