import React, { useState } from 'react';

function EditProduct() {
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
        <div>
      <div className="dashboard-page-content">
        <div className="row mb-9 align-items-center">
          <div className="col-xxl-9">
            <div className="row">
              <div className="col-sm-6 mb-8 mb-sm-0">
                <h2 className="fs-4 mb-0">Add new  Product</h2>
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
          <div className="col-xxl-9">
            <div className="row">
              <div className="col-lg-8">
                <div className="card mb-8 rounded-4">
                  <div className="card-header p-7 bg-transparent">
                    <h4 className="fs-18 mb-0 font-weight-500">Basic</h4>
                  </div>
                  <div className="card-body p-7">
                    <form className="form-border-1">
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
                        ></textarea>
                      </div>
                      <div className="row">                     
                        <div className="col-lg-4">
                          <div className="mb-8">
                            <label
                              className="mb-4 fs-13px ls-1 fw-bold text-uppercase"
                              htmlFor="promotional-price"
                            >
                               price
                            </label>
                            <input
                              placeholder="$"
                              type="text"
                              className="form-control"
                              id="promotional-price"
                            />
                          </div>
                        </div>

                      </div>
                     
                      <label className="form-check mb-5" htmlFor="make-template">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="make-template"
                        />
                        <span className="form-check-label"> Make a template </span>
                      </label>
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
                      <input className="form-control" type="file" />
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

export default EditProduct;
