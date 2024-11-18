import ConfigFormAdmin from "@/js/components/Admin/ConfigFormAdmin";
import { PercentageOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Col, Form, Image, Input, InputNumber, Row, Select, Upload } from "antd";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const getBase64 = (img, callback) => {
  const reader = new FileReader();
  reader.addEventListener('load', () => callback(reader.result));
  reader.readAsDataURL(img);
};

let sizeOption = [36, 37, 38, 39, 40, 41, 42, 43, 44, 45];

function AddVariant() {
  const nav = useNavigate()
  const { productId } = useParams()
  const [form] = Form.useForm()
  const [imageFile, setImageFile] = useState();
  const [imageUrl, setImageUrl] = useState();
  const [colorOption, setColorOption] = useState([
    'red', 'orange', 'yellow', 'green', 'blue', 'purple',
    'pink', 'brown', 'gray', 'black', 'white', 'cyan',
    'magenta', 'lime', 'maroon', 'navy', 'olive', 'silver',
    'teal', 'indigo'
  ])

  const fetchVariantByProduct = async () => {
    try {
      let { data } = await axios.get(`/api/variants/product/${productId}`);
      for (const item of data) {
        let index = colorOption.findIndex(color => color == item.color)
        if (index) {
          colorOption.splice(index, 1)
          setColorOption([...colorOption])
        }
      }
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchVariantByProduct();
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

    formData.append('product_id', productId)

    if (imageFile) formData.append('image', imageFile);

    try {
      let {statusText} = await axios.post('/api/variants', formData);
      if (statusText == 'OK') nav(`/admin/product/detail/${productId}`)
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <>
      <div className="row mb-9 align-items-center">
        <div className="row">
          <div className="col-sm-6 mb-8 mb-sm-0">
            <h2 className="fs-4 mb-0">Add Variant</h2>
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
            initialValues={{
              stock: 1
            }}
          >
            <div className="row">
              <div className="col-lg-8">
                <div className="card mb-8 rounded-4">
                  <div className="card-header p-7 bg-transparent">
                    <h4 className="fs-18 mb-0 font-weight-500">Variant Info</h4>
                  </div>
                  <div className="card-body p-7">
                    <Row gutter={[24, 24]}>
                      <Col sm={12}>
                        <Form.Item
                          name='sale_price'
                          label='Percent Sale Price'
                          rules={[
                            { required: true }
                          ]}
                        >
                          <Input size="large" suffix={<PercentageOutlined />} />
                        </Form.Item>
                      </Col>
                      <Col sm={12}>
                        <Form.Item
                          name='stock'
                          label='Stock'
                          rules={[
                            { required: true },
                          ]}
                        >
                          <InputNumber size="large" min={1} className='w-100' />
                        </Form.Item>
                      </Col>
                    </Row>
                    <Row gutter={[24, 24]}>
                      <Col sm={12}>
                        <Form.Item
                          name='color'
                          label='Color'
                          rules={[
                            { required: true }
                          ]}
                        >
                          <Select size="large" options={colorOption.map(item => {
                            // if (item != )
                            return ({
                              value: item,
                              label: <span>{item.charAt(0).toUpperCase() + item.slice(1)}</span>
                            })
                          })} />
                        </Form.Item>
                      </Col>
                      <Col sm={12}>
                        <Form.Item
                          name='sizes'
                          label='Sizes'
                          rules={[
                            { required: true }
                          ]}
                        >
                          <Select allowClear mode="multiple" size="large" options={sizeOption.map(item => ({
                            value: item,
                            label: item
                          }))} />
                        </Form.Item>
                      </Col>
                    </Row>
                  </div>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="card mb-8 rounded-4">
                  <div className="card-header p-7 bg-transparent">
                    <h4 className="fs-18px mb-0 font-weight-500">Image</h4>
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

export default AddVariant
