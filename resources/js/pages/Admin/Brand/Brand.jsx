import { setNotification } from "@/js/redux/notification";
import { PlusOutlined } from "@ant-design/icons";
import { Button, Col, Form, Image, Input, Modal, Popconfirm, Row, Table, Upload, message } from "antd";
import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

function Brands() {
    const dispatch = useDispatch();
    const [form] = Form.useForm();
    const [brands, setBrands] = useState([]);
    const [isEdit, setIsEdit] = useState(undefined);
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");
    const [confirmLoading, setConfirmLoading] = useState(false);
    const [fileList, setFileList] = useState([]);
    const [imageChanged, setImageChanged] = useState(false);

    const fetchBrands = async () => {
        setLoading(true);
        try {
            const { data } = await axios.get(`/api/brands?key=${search}`);
            setBrands(data);
        } catch (error) {
            console.error("Lỗi khi lấy danh sách thương hiệu:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBrands();
    }, [search]);

    const handleUploadChange = ({ file, fileList }) => {
        setFileList(fileList);
        setImageChanged(true);
    };

    const handleRemoveImage = (file) => {
        setFileList(fileList.filter(item => item.uid !== file.uid));
        setImageChanged(true);
    };

    const columns = [
        {
            title: "ID",
            dataIndex: "id",
            key: "id",
            align: "center",
        },
        {
            title: "Tên",
            dataIndex: "name",
            key: "name",
            align: "center",
        },
        {
            title: "Hình ảnh",
            dataIndex: "image",
            key: "image",
            align: "center",
            render: (img) => (
                <Image
                    src={`/storage/${img}`}
                    alt="thương hiệu"
                    style={{ width: 120, height: 100, objectFit: "cover" }}
                />
            ),
        },
        {
            title: "Hành động",
            key: "actions",
            align: "center",
            render: (_, record) => (
                <div className="d-flex flex-nowrap justify-content-center">
                    <a
                        role="button"
                        onClick={() => {
                            form.setFieldsValue(record);
                            setIsEdit(record.id);
                            setOpen(true);
                            setFileList([{
                                uid: record.id,
                                name: record.name,
                                url: `/storage/${record.image}`,
                                status: "done",
                            }]);
                            setImageChanged(false);
                        }}
                        className="btn btn-primary py-4 px-5 btn-xs fs-13px me-4"
                    >
                        <i className="fa-solid fa-pen me-2"></i> Chỉnh sửa
                    </a>
                    <Popconfirm
                        title="Xóa thương hiệu"
                        description="Bạn có chắc chắn muốn xóa thương hiệu này không?"
                        onConfirm={async () => {
                            try {
                                await axios.delete(`/api/brands/${record.id}`);
                                fetchBrands();
                                dispatch(setNotification({ type: 'success', message: 'Thành công!', description: `Xóa thương hiệu thành công!` }));
                            } catch (error) {
                                dispatch(setNotification({ type: 'error', message: 'Lỗi!', description: error?.response.data.error || error?.response.data.message || `Xóa thương hiệu thất bại!` }));
                            }
                        }}
                        okText="Có"
                        cancelText="Không"
                    >
                        <button
                            className="btn btn-outline-primary btn-hover-bg-danger btn-hover-border-danger btn-hover-text-light py-4 px-5 fs-13px btn-xs me-4">
                            <i className="fa-solid fa-trash me-2"></i> Xóa
                        </button>
                    </Popconfirm>
                </div>
            ),
        },
    ];

    return (
        <>
            <Modal
                forceRender
                title={`${isEdit ? "Chỉnh sửa" : "Thêm"} thương hiệu`}
                open={open}
                footer={[
                    <Button
                        key="cancel"
                        onClick={() => {
                            setIsEdit(undefined);
                            setOpen(false);
                            form.resetFields();
                            setFileList([]);
                        }}
                    >
                        Hủy
                    </Button>,
                    <Button
                        key="submit"
                        type="primary"
                        loading={confirmLoading}
                        onClick={() => form.submit()}
                    >
                        Lưu
                    </Button>,
                ]}
                onCancel={() => {
                    setIsEdit(undefined);
                    setOpen(false);
                    form.resetFields();
                    setFileList([]);
                }}
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={async (values) => {
                        setConfirmLoading(true);

                        try {
                            const formData = new FormData();
                            formData.append("name", values.name);

                            if (!isEdit && fileList.length === 0) {
                                message.error("Hình ảnh là bắt buộc");
                                return;
                            }

                            if (imageChanged && fileList.length > 0 && fileList[0].originFileObj) {
                                formData.append("image", fileList[0].originFileObj);
                            } else if (!imageChanged && isEdit) {
                                const existingImage = brands.find((brand) => brand.id === isEdit)?.image;
                                if (existingImage) {
                                    formData.append("image", existingImage);
                                } else {
                                    message.error("Hình ảnh là bắt buộc");
                                    return;
                                }
                            }

                            if (isEdit) {
                                await axios.post(`/api/brands/${isEdit}`, formData, {
                                    headers: { "Content-Type": "multipart/form-data" },
                                });
                            } else {
                                await axios.post("/api/brands", formData, {
                                    headers: { "Content-Type": "multipart/form-data" },
                                });
                            }
                            dispatch(setNotification({ type: 'success', message: 'Thành công!', description: `${isEdit ? 'Sửa' : 'Thêm'} thương hiệu thành công!` }));
                            fetchBrands();
                            setOpen(false);
                            form.resetFields();
                            setFileList([]);
                            setImageChanged(false);
                        } catch (error) {
                            dispatch(setNotification({ type: 'error', message: 'Có lỗi xảy ra khi xóa người dùng!', description: error.response?.data.message || 'Vui lòng thử lại sau.' }));
                        } finally {
                            setConfirmLoading(false);
                        }
                    }}
                >
                    <Row gutter={[24, 24]}>
                        <Col xs={24} md={12}>
                            <Form.Item
                                name="name"
                                label="Tên"
                                rules={[{ required: true, message: "Vui lòng nhập tên thương hiệu!" }]}>
                                <Input size="large" placeholder="Nhập tên thương hiệu" />
                            </Form.Item>
                        </Col>
                        <Col xs={24} md={12}>
                            <Form.Item
                                name="image"
                                label="Tải lên Logo"
                                valuePropName="file"
                                rules={[{ required: true }]}
                                getValueFromEvent={(e) => e.file}
                            >
                                <Upload
                                    name="logo"
                                    listType="picture-card"
                                    fileList={fileList}
                                    onChange={handleUploadChange}
                                    beforeUpload={() => false}
                                    onRemove={handleRemoveImage}
                                >
                                    {fileList.length === 0 && (
                                        <div>
                                            <PlusOutlined />
                                            <div style={{ marginTop: 8 }}>Tải lên</div>
                                        </div>
                                    )}
                                </Upload>
                            </Form.Item>
                        </Col>
                    </Row>
                </Form>
            </Modal>
            <div className="row mb-9 align-items-center justify-content-between">
                <div className="col-md-6 mb-8 mb-md-0">
                    <h2 className="fs-4 mb-0">Danh sách thương hiệu</h2>
                </div>
                <div className="col-md-6 d-flex flex-wrap justify-content-md-end">
                    <Button
                        size="large"
                        style={{ background: "#4e7661", border: "none", color: "white" }}
                        onClick={() => {
                            setOpen(true);
                            setIsEdit(undefined);
                            setFileList([]);
                            setImageChanged(false);
                        }}
                    >
                        Tạo mới
                    </Button>
                </div>
            </div>
            <div className="card mb-4 rounded-4 p-7" style={{ transform: "none" }}>
                <div className="d-flex w-30">
                    <Input
                        size="large"
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Tìm kiếm theo tên"
                    />
                </div>
                <div className="card-body px-0 pt-7 pb-0">
                    <Table
                        bordered
                        columns={columns}
                        dataSource={brands}
                        loading={loading}
                        rowKey="id"
                        pagination={{ pageSize: 5, showSizeChanger: false }}
                    />
                </div>
            </div>
        </>
    );
}

export default Brands;
