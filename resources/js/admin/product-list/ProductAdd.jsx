import React, { useState } from 'react';

function ProductAdd() {
    const [input, setInput] = useState({
        title: '',
        description: '',
        brand: '',
        cost: '',
        category: '',
        images: null
    });

    const handleChange = (e) => {
        const { name, value, type, files } = e.target;
        if (type === 'file') {
            setInput({ ...input, [name]: files[0] });
        } else {
            setInput({ ...input, [name]: value });
        }
    };

    return (
        <div className="dashboard-page-content">
            <div className="row mb-9 align-items-center">
                <div className="col-xxl-6">
                    <div className="row">
                        <div className="col-sm-6 mb-8 mb-sm-0">
                            <h2 className="fs-4 mb-0">Add New Product</h2>
                        </div>
                        <div className="col-sm-6 d-flex flex-wrap justify-content-sm-end">
                            <a href="#" className="btn btn-outline-primary me-4">
                                Save to draft
                            </a>
                            <a href="#" className="btn btn-primary">
                                Publish
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-xxl-6">
                    <div className="card mb-4">
                        <div className="card-body p-7">
                            <div className="row">
                                <div className="col-md-3">
                                    <h6 className="fs-6 fw-500">1. General info</h6>
                                </div>
                                <div className="col-md-9">
                                    <div className="mb-7">
                                        <label className="mb-4 fs-13px ls-1 fw-semibold text-uppercase" htmlFor="product-title">Product title</label>
                                        <input 
                                            type="text" 
                                            placeholder="Type here" 
                                            className="form-control" 
                                            id="product-title" 
                                            name="title" 
                                            value={input.title} 
                                            onChange={handleChange} 
                                        />
                                    </div>
                                    <div className="mb-7">
                                        <label className="mb-4 fs-13px ls-1 fw-semibold text-uppercase" htmlFor="description">Description</label>
                                        <textarea 
                                            placeholder="Type here" 
                                            className="form-control" 
                                            rows="4" 
                                            id="description" 
                                            name="description" 
                                            value={input.description} 
                                            onChange={handleChange} 
                                        />
                                    </div>
                                    <div className="mb-7">
                                        <label className="mb-4 fs-13px ls-1 fw-semibold text-uppercase" htmlFor="brand-name">Brand name</label>
                                        <select 
                                            className="form-select" 
                                            id="brand-name" 
                                            name="brand" 
                                            value={input.brand} 
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Brand</option>
                                            <option value="Adidas">Adidas</option>
                                            <option value="Nike">Nike</option>
                                            <option value="Puma">Puma</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <hr className="mb-7 mt-0" />
                            <div className="row">
                                <div className="col-md-3">
                                    <h6 className="fs-6 fw-500">2. Pricing</h6>
                                </div>
                                <div className="col-md-9">
                                    <div className="mb-7">
                                        <label className="mb-4 fs-13px ls-1 fw-semibold text-uppercase" htmlFor="cost">Cost in USD</label>
                                        <input 
                                            type="text" 
                                            placeholder="$00.0" 
                                            className="form-control" 
                                            id="cost" 
                                            name="cost" 
                                            value={input.cost} 
                                            onChange={handleChange} 
                                        />
                                    </div>
                                </div>
                            </div>
                            <hr className="mb-7 mt-0" />
                            <div className="row">
                                <div className="col-md-3">
                                    <h6 className="fs-6 fw-500">3. Category</h6>
                                </div>
                                <div className="col-md-9">
                                    <div className="mb-7">
                                        {['Clothes', 'Electronics', 'Sports', 'Automobiles', 'Home interior', 'Smartphones', 'Books', 'Kids item', 'Others'].map((category) => (
                                            <label className="mb-2 form-check" key={category}>
                                                <input 
                                                    className="form-check-input" 
                                                    name="category" 
                                                    type="radio" 
                                                    value={category} 
                                                    checked={input.category === category} 
                                                    onChange={handleChange} 
                                                />
                                                <span className="form-check-label">{category}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <hr className="mb-7 mt-0" />
                            <div className="row">
                                <div className="col-md-3">
                                    <h6 className="fs-6 fw-500">4. Media</h6>
                                </div>
                                <div className="col-md-9">
                                    <div className="mb-7">
                                        <label className="mb-4 fs-13px ls-1 fw-semibold text-uppercase">Images</label>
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
    );
}

export default ProductAdd;
