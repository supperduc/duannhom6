import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function AddProduct() {
    const [input, setInput] = useState({
        title: '',
        description: '',
        price: '',
        status: false,
        images: null
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value, type, files } = e.target;
        if (type === 'file') {
            setInput({ ...input, [name]: files[0] });
        } else {
            setInput({ ...input, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault(); 
        const formData = new FormData();
        formData.append('title', input.title);
        formData.append('description', input.description);
        formData.append('price', input.price);
        formData.append('status', input.status);
        if (input.images) {
            formData.append('images', input.images);
        }

        try {       
            await axios.post('/api/products', formData);
            navigate('/admin/product'); 
        } catch (error) {
            console.error('Lỗi khi thêm sản phẩm:', error);
        }
    };
    return (
        <div>
            <div className="dashboard-page-content">
                <div className="row mb-9 align-items-center">
                    <div className="col-xxl-9">
                        <div className="row">
                            <div className="col-sm-6 mb-8 mb-sm-0">
                                <h2 className="fs-4 mb-0">Add new Product</h2>
                            </div>
                            <div className="col-sm-6 d-flex flex-wrap justify-content-sm-end">
                                <button onClick={handleSubmit} className="btn btn-primary">
                                    ADD
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-xxl-9">
                        <div className="row">
                            <div className="col-lg-8">
                                <div className="card mb-8 rounded-4">
                                    <div className="card-header p-7 bg-transparent">
                                        <h4 className="fs-18 mb-0 font-weight-500">Basic</h4>
                                    </div>
                                    <div className="card-body p-7">
                                        <form className="form-border-1" onSubmit={handleSubmit}>
                                            <div className="mb-8">
                                                <label
                                                    htmlFor="product_title"
                                                    className="mb-4 fs-13px ls-1 fw-bold text-uppercase"
                                                >
                                                    Product title
                                                </label>
                                                <input
                                                    type="text"
                                                    placeholder="Type here"
                                                    className="form-control"
                                                    id="product_title"
                                                    name="title"
                                                    value={input.title}
                                                    onChange={handleChange}
                                                />
                                            </div>
                                            <div className="mb-8">
                                                <label className="mb-4 fs-13px ls-1 fw-bold text-uppercase">
                                                    Full description
                                                </label>
                                                <textarea
                                                    placeholder="Type here"
                                                    className="form-control"
                                                    rows="4"
                                                    name="description"
                                                    value={input.description}
                                                    onChange={handleChange}
                                                ></textarea>
                                            </div>
                                            <div className="row">
                                                <div className="col-lg-4">
                                                    <div className="mb-8">
                                                        <label
                                                            className="mb-4 fs-13px ls-1 fw-bold text-uppercase"
                                                            htmlFor="promotional-price"
                                                        >
                                                            Price
                                                        </label>
                                                        <input
                                                            placeholder="$"
                                                            type="text"
                                                            className="form-control"
                                                            id="promotional-price"
                                                            name="price"
                                                            value={input.price}
                                                            onChange={handleChange}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                            <label className="form-check mb-5" htmlFor="make-template">
                                                <input
                                                    className="form-check-input"
                                                    type="checkbox"
                                                    id="make-template"
                                                    name="status"
                                                    checked={input.status}
                                                    onChange={(e) => setInput({ ...input, status: e.target.checked })}
                                                />
                                                <span className="form-check-label"> Make a template </span>
                                            </label>
                                            <button type="submit" className="btn btn-primary">ADD</button>
                                        </form>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4">
                                <div className="card mb-8 rounded-4">
                                    <div className="card-header p-7 bg-transparent">
                                        <h4 className="fs-18px mb-0 font-weight-500">Media</h4>
                                    </div>
                                    <div className="card-body p-7">
                                        <div className="input-upload">
                                            <div className="mb-7">
                                                <img
                                                    src="../assets/images/dashboard/upload.svg"
                                                    width="102"
                                                    className="d-block mx-auto"
                                                    alt=""
                                                />
                                            </div>
                                            <input
                                                className="form-control"
                                                type="file"
                                                name="images"
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AddProduct;
