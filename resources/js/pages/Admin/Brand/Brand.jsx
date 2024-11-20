import { Image, Button, Col, Form, Input, Modal, Popconfirm, Row, Table, Upload } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import axios from "axios";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

// Hook debounce để trì hoãn việc cập nhật giá trị
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

function Brands() {
  const theme = useSelector((state) => state.toggleMode.theme);
  const [form] = Form.useForm();
  const [brands, setBrands] = useState([]);
  const [isEdit, setIsEdit] = useState(undefined);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [fileList, setFileList] = useState([]);

  // Debounced search value
  const debouncedSearch = useDebounce(search, 500);

  // Fetch brands data from API
  const fetchBrands = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(`/api/brands?key=${debouncedSearch}`);
      setBrands(data);
    } catch (error) {
      console.error("Error fetching brands:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, [debouncedSearch]);

  // Handle file upload change
  const handleUploadChange = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  // Table columns definition
  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      align: "center",
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      align: "center",
    },
    {
      title: "Image",
      dataIndex: "image",
      key: "image",
      align: "center",
      render: (img) => (
        <Image
          src={`/storage/${img}`}
          alt="brand"
          style={{ width: 120, height: 100, objectFit: "cover" }}
        />
      ),
    },
    {
      title: "Actions",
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
              setFileList([{ url: `/storage/${record.image}` }]);
            }}
            className="btn btn-primary py-4 px-5 btn-xs fs-13px me-4"
          >
            <i className="fa-solid fa-pen me-2"></i> Edit
          </a>
          <Popconfirm
            title="Delete the task"
            description="Are you sure to delete this task?"
            onConfirm={async () => {
              try {
                await axios.delete(`/api/brands/${record.id}`);
                fetchBrands();
              } catch (error) {
                console.error("Error deleting brand:", error);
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
      {/* Modal for Create/Edit Brand */}
      <Modal
        title={`${isEdit ? "Edit" : "Add"} Brand`}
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
            Cancel
          </Button>,
          <Button
            key="submit"
            type="primary"
            loading={confirmLoading}
            onClick={() => form.submit()}
          >
            Save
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

              if (fileList.length > 0) {
                formData.append("image", fileList[0].originFileObj);
              }

              if (isEdit) {
                await axios.put(`/api/brands/${isEdit}`, formData, {
                  headers: { "Content-Type": "multipart/form-data" },
                });
              } else {
                await axios.post("/api/brands", formData, {
                  headers: { "Content-Type": "multipart/form-data" },
                });
              }

              fetchBrands();
              setOpen(false);
              form.resetFields();
              setFileList([]);
            } catch (error) {
              console.error("Error saving brand:", error.response?.data || error.message);
            } finally {
              setConfirmLoading(false);
            }
          }}
        >
          <Row gutter={[24, 24]}>
            <Col xs={24} md={12}>
              <Form.Item
                name="name"
                label="Name"
                rules={[{ required: true, message: "Please enter brand name!" }]}
              >
                <Input size="large" placeholder="Enter brand name" />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item
                name="image"
                label="Upload Logo"
                valuePropName="fileList"
                getValueFromEvent={(e) => e.fileList}
              >
                <Upload
                  name="logo"
                  listType="picture-card"
                  fileList={fileList}
                  onChange={handleUploadChange}
                  beforeUpload={() => false}
                >
                  {fileList.length < 1 && (
                    <div>
                      <PlusOutlined />
                      <div style={{ marginTop: 8 }}>Upload</div>
                    </div>
                  )}
                </Upload>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>

      {/* Search and Create Button */}
      <div className="row mb-9 align-items-center justify-content-between">
        <div className="col-md-6 mb-8 mb-md-0">
          <h2 className="fs-4 mb-0">List Category</h2>
        </div>
        <div className="col-md-6 d-flex flex-wrap justify-content-md-end">
          <Button
            size="large"
            style={{ background: "#4e7661", border: "none", color: "white" }}
            onClick={() => setOpen(true)}
          >
            Create new
          </Button>
        </div>
      </div>
      <div className="card mb-4 rounded-4 p-7" style={{ transform: "none" }}>
        <div className="d-flex w-30">
          <Input
            size="large"
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name"
          />
        </div>
        <div className="card-body px-0 pt-7 pb-0">
          <Table
            className={theme === "dark" ? "custom-table-dark" : ""}
            dataSource={brands}
            loading={loading}
            columns={columns}
            rowKey="id"
            pagination={{ pageSize: 10 }}
          />
        </div>
      </div>
    </>
  );
}

export default Brands;
