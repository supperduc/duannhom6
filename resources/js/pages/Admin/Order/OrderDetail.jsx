import React from 'react';

function OrderDetail() {
    
  return (
    <>
      <div className="dashboard-page-content">
        <div className="row mb-9 align-items-center justify-content-between">
          <div className="col-sm-6 mb-8 mb-sm-0">
            <h2 className="fs-4 mb-0">Order List</h2>
            <p className="mb-0">Lorem ipsum dolor sit amet.</p>
          </div>
        </div>
        <div className="card rounded-4">
          <header className="card-header bg-transparent p-7">
            <div className="row align-items-center">
              <div className="col-md-6 mb-lg-0 mb-6">
                <span className="d-inline-block">
                  <i className="fa-solid fa-calendar me-3"></i>Wed, Aug 13, 2020, 4:34PM 
                </span>
                <br />
                <small className="text-muted">Order ID: 3453012</small>
              </div>
              <div className="col-md-6 ml-auto d-flex justify-content-md-end flex-wrap">
                <div className="mw-210 me-5 my-3">
                  <select className="form-select">
                    <option>Change status</option>
                    <option>Awaiting payment</option>
                    <option>Confirmed</option>
                    <option>Shipped</option>
                    <option>Delivered</option>
                  </select>
                </div>
                <a className="btn btn-primary my-3" href="#">Save</a>
                <a className="btn btn-dark print ms-5 my-3" href="#">
                  <i className="fa-solid fa-print"></i>
                </a>
              </div>
            </div>
          </header>
          <div className="card-body p-7">
            <div className="row mb-8 mt-4 order-info-wrap">
              <div className="col-md-4 mb-md-0 mb-7">
                <div className="d-flex flex-nowrap">
                  <div className="icon-wrap">
                    <span className="rounded-circle px-6 py-5 bg-green-light me-6 text-green d-inline-block">
                      <i className="fas fa-user px-1"></i>
                    </span>
                  </div>
                  <div className="media-body">
                    <h6 className="mb-4">Customer</h6>
                    <p className="mb-4">
                      John Alexander <br />
                      alex@example.com <br />
                      +998 99 22123456
                    </p>
                    <a href="#" className="btn-link-custom">View profile</a>
                  </div>
                </div>
              </div>
              {/* Tiếp tục thêm nội dung cho các cột khác theo cấu trúc tương tự */}
            </div>
            {/* Bảng sản phẩm */}
            <div className="row">
              <div className="col-lg-7">
                <div className="table-responsive">
                  <table className="table table-borderless">
                    <thead>
                      <tr>
                        <th>Product</th>
                        <th>Unit Price</th>
                        <th>Quantity</th>
                        <th className="text-end">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <div className="d-flex align-items-center flex-nowrap">
                            <a href="#">
                              <img src="#" alt="Flowers cotton dress" className="lazy-image" width="60" height="80" />
                            </a>
                            <a href="#" className="ms-6">
                              <p className="fw-semibold text-body-emphasis mb-0">Flowers cotton dress</p>
                            </a>
                          </div>
                        </td>
                        <td>$44.25</td>
                        <td>2</td>
                        <td className="text-end">$88.50</td>
                      </tr>
                      {/* Thêm các hàng sản phẩm khác tương tự */}
                      <tr>
                        <td colSpan="4">
                          <div className="d-flex flex-column align-items-end justify-content-end">
                            <div className="mw-40 w-40">
                              <div className="d-flex w-100">
                                <span className="d-inline-block w-50">Subtotal:</span>
                                <span className="d-inline-block w-50 text-end fw-normal">$973.35</span>
                              </div>
                              <div className="d-flex w-100">
                                <span className="d-inline-block w-50">Shipping cost:</span>
                                <span className="d-inline-block w-50 text-end fw-normal">$10.00</span>
                              </div>
                              <div className="d-flex w-100 mb-5">
                                <span className="d-inline-block w-50">Grand total:</span>
                                <span className="d-inline-block w-50 text-end fs-5 fw-semibold">$983.00</span>
                              </div>
                              <div className="d-flex w-100">
                                <span className="d-inline-block w-50 text-muted">Status:</span>
                                <span className="d-inline-block w-50 text-end fs-20 fw-semibold">
                                  <span className="badge rounded-pill alert alert-success text-success fs-12px px-4 py-3">Payment done</span>
                                </span>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              {/* Payment info */}
              <div className="col-lg-4 offset-lg-1">
                <div className="box shadow-sm bg-body-tertiary p-6">
                  <h6 className="mb-6">Payment info</h6>
                  <div className="d-flex">
                    <img src="../assets/images/dashboard/master-card.png" className="border me-4" alt="Card" width="28" />
                    <p className="mb-0">Master Card **** ****4768</p>
                  </div>
                  <p className="mb-0">Business name: Grand Market LLC <br /> Phone: +1 (800) 555-154-52</p>
                </div>
                <div className="h-25 pt-8">
                  <div className="mb-6">
                    <label className="mb-5 fs-13px ls-1 fw-semibold text-uppercase">Notes</label>
                    <textarea className="form-control" name="notes" id="notes" placeholder="Type some note"></textarea>
                  </div>
                  <button className="btn btn-primary">Save note</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default OrderDetail;
