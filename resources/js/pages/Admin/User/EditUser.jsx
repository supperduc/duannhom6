import ConfigFormAdmin from "@/js/components/Admin/ConfigFormAdmin";
import { PlusOutlined } from "@ant-design/icons";
import { Button, Col, Form, Image, Input, InputNumber, Row, Select, Upload } from "antd";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
const { VITE_BASE_URL } = import.meta.env

const getBase64 = async (img, callback) => {
    const reader = new FileReader();
    reader.addEventListener('load', () => callback(reader.result));

    if (typeof (img) != 'string') {
        reader.readAsDataURL(img);
    } else {
        let res = await fetch(`${VITE_BASE_URL}/../storage/${img}`)
        let blob = await res.blob()
        reader.readAsDataURL(blob)
    }
}

function dataURLtoFile(dataurl, filename) {
    var arr = dataurl.split(','), mime = arr[0].match(/:(.*?);/)[1],
        bstr = atob(arr[1]), n = bstr.length, u8arr = new Uint8Array(n);
    while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], filename, { type: mime });
}

function EditUser() {
    const nav = useNavigate()
    const { id } = useParams()
    const [form] = Form.useForm()
    const [imageFile, setImageFile] = useState();
    const [imageUrl, setImageUrl] = useState();

    useEffect(() => {
        (async () => {
            try {
                let { data } = await axios.get(`/api/users/${id}`);
                form.resetFields();
                form.setFieldsValue(data);
                if (data.image) {
                    await getBase64(data.image, (dataUrl) => {
                        let fileData = dataURLtoFile(dataUrl, "imageName.jpg");
                        setImageFile(fileData)
                    })
                    setImageUrl(`${VITE_BASE_URL}/../storage/${data.image}`)
                }
            } catch (error) {
                console.log(error)
            }
        })();
    }, [])

    const handleChange = (info) => {
        setImageFile(info.file.originFileObj)
        getBase64(info.file.originFileObj, (url) => {
            setImageUrl(url);
        });
    };

    const onFinish = async (values) => {
        const formData = new FormData();
        for (const key in values) {
            formData.append(key, values[key]);
        }

        if (imageFile) formData.append('image', imageFile);

        try {
            let res = await axios.post(`/api/users/update/${id}`, formData);
            if (res.status == 200) nav('/admin/user')
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <>
            <div className="row mb-9 align-items-center">
                <div className="row">
                    <div className="col-sm-6 mb-8 mb-sm-0">
                        <h2 className="fs-4 mb-0">Edit User</h2>
                    </div>
                    <div className="col-sm-6 d-flex flex-wrap justify-content-sm-end">
                        <button className="btn btn-primary" onClick={() => form.submit()}>
                            Save
                        </button>
                    </div>
                </div>
            </div>
            <div className="row">
                <ConfigFormAdmin>
                    <Form
                        name='addVoucher'
                        form={form}
                        layout='vertical'
                        onFinish={onFinish}
                    >
                        <div className="row">
                            <div className="col-lg-8">
                                <div className="card mb-8 rounded-4">
                                    <div className="card-header p-7 bg-transparent">
                                        <h4 className="fs-18 mb-0 font-weight-500">Info</h4>
                                    </div>
                                    <div className="card-body p-7">
                                        <Row gutter={[24, 24]}>
                                            <Col sm={12}>
                                                <Form.Item
                                                    name='name'
                                                    label='Name'
                                                    rules={[
                                                        { required: true }
                                                    ]}
                                                >
                                                    <Input size="large" />
                                                </Form.Item>
                                            </Col>
                                            <Col sm={12}>
                                                <Form.Item
                                                    name='phone'
                                                    label='Phone Number'
                                                    rules={[
                                                        { required: true },
                                                    ]}
                                                >
                                                    <InputNumber size="large" min={1} className='w-100' />
                                                </Form.Item>
                                            </Col>
                                        </Row>
                                        <Row gutter={[24, 24]}>
                                            <Col sm={8}>
                                                <Form.Item
                                                    name='email'
                                                    label='Email'
                                                    rules={[
                                                        { required: true }
                                                    ]}
                                                >
                                                    <Input size="large" />
                                                </Form.Item>
                                            </Col>
                                            <Col sm={8}>
                                                <Form.Item
                                                    name='status'
                                                    label='Status'
                                                    rules={[
                                                        { required: true }
                                                    ]}
                                                >
                                                    <Select size="large" options={[
                                                        { value: 'active', label: "Active" },
                                                        { value: 'deactive', label: "Deactive" },
                                                    ]} />
                                                </Form.Item>
                                            </Col>
                                            <Col sm={8}>
                                                <Form.Item
                                                    name='role'
                                                    label='Role'
                                                    rules={[
                                                        { required: true }
                                                    ]}
                                                >
                                                    <Select size="large" options={[
                                                        { value: 'user', label: "User" },
                                                        { value: 'employee', label: "Employee" },
                                                        { value: 'admin', label: "Admin" },
                                                    ]} />
                                                </Form.Item>
                                            </Col>
                                        </Row>
                                        <Row gutter={[24, 24]}>
                                            <Col sm={24}>
                                                <Form.Item
                                                    name='address'
                                                    label='Address'
                                                    rules={[
                                                        { required: true }
                                                    ]}
                                                >
                                                    <Input.TextArea size="large" rows={2} style={{ resize: 'none' }} />
                                                </Form.Item>
                                            </Col>
                                        </Row>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4">
                                <div className="card mb-8 rounded-4">
                                    <div className="card-header p-7 bg-transparent">
                                        <h4 className="fs-18px mb-0 font-weight-500">Avatar</h4>
                                    </div>
                                    <div className="card-body p-7 d-flex justify-content-center">
                                        <Upload
                                            name="avatar"
                                            showUploadList={false}
                                            listType="picture-card"
                                            className="avatar-uploader"
                                            onChange={handleChange}
                                            customRequest={() => { }}
                                        >
                                            {imageUrl ? (
                                                <Image
                                                    preview={false}
                                                    src={imageUrl}
                                                    alt="avatar"
                                                    style={{
                                                        width: '100%',
                                                    }}
                                                />
                                            ) : (
                                                <button
                                                    style={{
                                                        border: 0,
                                                        background: 'none',
                                                    }}
                                                    type="button"
                                                >
                                                    <PlusOutlined />
                                                    <div
                                                        style={{
                                                            marginTop: 8,
                                                        }}
                                                    >
                                                        Upload here
                                                    </div>
                                                </button>
                                            )}
                                        </Upload>
                                    </div>
                                    {imageUrl ? (
                                        <div className="d-flex justify-content-center mb-8">
                                            <Button onClick={() => {
                                                setImageUrl('');
                                                setImageFile(undefined);
                                            }} style={{ backgroundColor: 'red' }} className="w-50 text-white" danger>Click here to remove</Button>
                                        </div>
                                    ) : ''}
                                </div>
                            </div>
                        </div>
                    </Form>
                </ConfigFormAdmin>
            </div >
        </>
    )
}

export default EditUser
