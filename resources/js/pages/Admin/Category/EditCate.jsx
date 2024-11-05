import ConfigFormAdmin from '@/js/components/Admin/ConfigFormAdmin'
import { Col, Form, Input, Row } from 'antd'
import axios from 'axios'
import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

function EditCate() {
    const nav = useNavigate()
    const { id } = useParams()
    const [form] = Form.useForm()

    useEffect(() => {
        (async () => {
            try {
                let { data } = await axios.get(`/api/category/${id}`);
                form.resetFields();
                form.setFieldsValue(data)
            } catch (error) {
                console.log(error)
            }
        })();
    }, [])

    const onFinish = async (values) => {
        try {
            let res = await axios.post(`/api/category/${id}`, values);
            if (res.status == 200) nav('/admin/category')
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <>
            <div className="row mb-9 align-items-center">
                <div>
                    <div className="row">
                        <div className="col-sm-6 mb-8 mb-sm-0 d-flex align-items-center">
                            <h2 className="fs-4 mb-0">Add Category</h2>
                        </div>
                        <div className="col-sm-6 d-flex flex-wrap justify-content-sm-end">
                            <button onClick={() => form.submit()} className="btn btn-primary">
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="card mb-8 rounded-4">
                <div className="card-body p-7">
                    <ConfigFormAdmin>
                        <Form
                            name='addVoucher'
                            form={form}
                            layout='vertical'
                            onFinish={onFinish}
                        >
                            <Row gutter={[24, 24]}>
                                <Col sm={12}>
                                    <Form.Item
                                        name='name'
                                        label="Name"
                                        rules={[{ required: true }]}
                                    >
                                        <Input size='large' />
                                    </Form.Item>
                                </Col>
                                <Col sm={12}>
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
                    </ConfigFormAdmin>
                </div>
            </div>
        </>
    )
}

export default EditCate
