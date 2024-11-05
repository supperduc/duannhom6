import ConfigFormAdmin from '@/js/components/Admin/ConfigFormAdmin';
import { Col, DatePicker, Form, Input, InputNumber, Row, Select, Slider } from 'antd';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function AddVoucher() {
    const nav = useNavigate()
    const [form] = Form.useForm();

    const onFinish = async (values) => {
        const { date, ...formData } = values
        try {
            let res = await axios.post('/api/vouchers', { ...formData, start_date: date[0].format('YYYY-MM-DD'), end_date: date[1].format('YYYY-MM-DD') });
            if (res.status == 200) nav('/admin/voucher')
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
                            <h2 className="fs-4 mb-0">Add New Voucher</h2>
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
                            onFinish={onFinish}
                            form={form}
                            layout='vertical'
                            className="form-border-1"
                        >
                            <Row gutter={[24, 24]}>
                                <Col sm={6}>
                                    <Form.Item
                                        name='percent'
                                        label='Discount Percent'
                                        rules={[
                                            { required: true, message: 'Please slide discount percent' }
                                        ]}
                                    >
                                        <Slider className='w-100' />
                                    </Form.Item>
                                </Col>
                                <Col sm={6}>
                                    <Form.Item
                                        name='limit'
                                        label='Time Use'
                                        rules={[
                                            { required: true, message: 'Please input time use' },
                                        ]}
                                    >
                                        <InputNumber size='large' min={1} className='w-100 border-0' />
                                    </Form.Item>
                                </Col>
                                <Col sm={6}>
                                    <Form.Item
                                        name='status'
                                        label='Status'
                                        rules={[
                                            { required: true, message: 'Please select status' }
                                        ]}
                                    >
                                        <Select
                                            className='border-0'
                                            placeholder="Select a status"
                                            options={[
                                                { value: 'active', label: <span>Active</span> },
                                                { value: 'deactive', label: <span>Deactive</span> }
                                            ]}
                                            size='large'
                                        />
                                    </Form.Item>
                                </Col>
                                <Col sm={6}>
                                    <Form.Item
                                        name='date'
                                        label='Date'
                                        rules={[
                                            { required: true, message: 'Please pick date range' }
                                        ]}
                                    >
                                        <DatePicker.RangePicker size='large' className='w-100' />
                                    </Form.Item>
                                </Col>
                            </Row>
                            <Row gutter={[24, 24]}>

                            </Row>
                            <Row gutter={[24, 24]}>
                                <Col sm={24}>
                                    <Form.Item
                                        name='condition'
                                        label='Condition'
                                        rules={[
                                            { required: true, message: 'Please input condition' }
                                        ]}
                                    >
                                        <Input.TextArea className='border-0' rows={2} style={{ resize: 'none' }} />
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

export default AddVoucher
