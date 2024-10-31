import { Popconfirm } from 'antd'

function UserDetail() {
    return (
        <>
            <div className="card mb-5 rounded-4 card-brand">
                <div className="card-header p-15" style={{ backgroundColor: "#B88539" }}></div>
                <div className="card-body p-7">
                    <div className="row">
                        <div className="col-xl col-lg flex-grow-0 mb-xl-0 mb-7" style={{ flexBasis: '230px' }}>
                            <div className="img-thumbnail shadow w-100 bg-body position-relative text-center mt-n20 py-3 px-4">
                                <img
                                    className="lazy-image img-fluid"
                                    src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/dashboard/avatar-1.png"
                                    alt="Logo Brand"
                                    width="180" height="180"
                                />
                            </div>
                        </div>
                        <div className="col-xl col-lg">
                            <h3 className="fs-4 mb-0">Noodles Co.</h3>
                            <p>3891 Ranchview Dr. Richardson, California 62639</p>
                        </div>
                    </div>
                    <hr className="my-7" />
                    <div className="row">
                        <div className="col-md-12 col-lg-4 col-xl-2 mb-8 mb-lg-0">
                            <article className="border p-6 rounded">
                                <p className="mb-0 text-muted">Total sales:</p>
                                <h5 className="text-success">238</h5>
                                <p className="mb-0 text-muted">Revenue:</p>
                                <h5 className="text-success mb-0">$2380</h5>
                            </article>
                        </div>
                        <div className="col-sm-6 col-lg-4 col-xl-3 mb-sm-0 mb-7">
                            <h6 className="fs-18px mb-4">Contacts</h6>
                            <p className="mb-0">
                                Manager: Jerome Bell <br />
                                info@example.com <br />
                                (229) 555-0109, (808) 555-0111
                            </p>
                        </div>
                        <div className="col-sm-6 col-lg-4 col-xl-3">
                            <h6 className="fs-18px mb-4">Address</h6>
                            <p className="mb-0">
                                Country: California <br />
                                Address: Ranchview Dr. Richardson <br />
                                Postal code: 62639
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="card mb-4 rounded-4">
                <div className="card-body p-7">
                    <div className="card-header bg-transparent px-0 pt-0 pb-7">
                        <div className="row align-items-center justify-content-between">
                            <h2 className="card-title fs-4 mb-0 w-auto">User Cart</h2>
                            <div className="col-md-4 col-12 mr-auto mb-md-0 mb-6">
                                <select className="form-select" defaultValue={''}>
                                    <option value={''}>All Categories</option>
                                    <option>Women's Clothing</option>
                                    <option>Men's Clothing</option>
                                    <option>Cellphones</option>
                                    <option>Computer &amp; Office</option>
                                    <option>Consumer Electronics</option>
                                    <option>Jewelry &amp; Accessories</option>
                                    <option>Home &amp; Garden</option>
                                    <option>Luggage &amp; Bags</option>
                                    <option>Shoes</option>
                                    <option>Mother &amp; Kids</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className="card-body px-0 pt-7 pb-0">
                        <div className="table-responsive">
                            <table className="table table-hover align-middle table-nowrap mb-0">
                                <thead className="table-light">
                                    <tr>
                                        <th className="text-center" style={{ border: 'none' }} scope="col" >
                                            <div className="form-check align-middle">
                                                <input className="form-check-input rounded-0 ms-0" type="checkbox" id="transactionCheck01" />
                                                <label className="form-check-label" htmlFor="transactionCheck01"></label>
                                            </div>
                                        </th>
                                        <th className="align-middle text-center" style={{ border: 'none' }} scope="col">Product</th>
                                        <th className="align-middle text-center" style={{ border: 'none' }} scope="col">Variant</th>
                                        <th className="align-middle text-center" style={{ border: 'none' }} scope="col">Price</th>
                                        <th className="align-middle text-center" style={{ border: 'none' }} scope="col">Quantity</th>
                                        <th className="align-middle text-center" style={{ border: 'none' }} scope="col">Total Price</th>
                                        <th className="align-middle text-center" style={{ border: 'none' }} scope="col">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td className="text-center">
                                            <div className="form-check">
                                                <input className="form-check-input rounded-0 ms-0" type="checkbox"
                                                    id="transactionCheck-0" />
                                                <label className="form-check-label"
                                                    htmlFor="transactionCheck-0"></label>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="d-flex align-items-center flex-nowrap">
                                                <a href="../shop/product-details-v1.html"
                                                    title="Flowers cotton dress">
                                                    <img
                                                        src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/products/product-03-75x100.jpg"
                                                        alt="Flowers cotton dress" className="lazy-image" width="60"
                                                        height="80"
                                                    />
                                                </a>
                                                <a href="../shop/product-details-v1.html"
                                                    title="Flowers cotton dress" className="ms-6">
                                                    <p className="fw-semibold text-body-emphasis mb-0">Flowers
                                                        cotton dress</p>
                                                </a>
                                            </div>
                                        </td>
                                        <td className='text-center'>White Size 32</td>
                                        <td className='text-center'>$44.25</td>
                                        <td className='text-center'>2</td>
                                        <td className='text-center'>$100</td>
                                        <td className="text-center">
                                            <div className="d-flex flex-nowrap justify-content-center">
                                                <Popconfirm
                                                    title="Delete cart item"
                                                    description="Are you sure to delete this item?"
                                                    onConfirm={() => { }}
                                                    okText="Yes"
                                                    cancelText="No"
                                                >
                                                    <button href="#" className="btn btn-outline-primary btn-hover-bg-danger btn-hover-border-danger btn-hover-text-light py-4 px-5 fs-13px btn-xs me-4">
                                                        <i className="fa-solid fa-trash me-2"></i> Delete
                                                    </button>
                                                </Popconfirm>
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                            <div className="d-flex mt-10 flex-column align-items-end">
                                <div className="mw-40 w-40">
                                    <div className="d-flex w-100 mb-5 align-items-center gap-5 justify-content-end">
                                        <span className="d-inline-block fs-5">Grand total:</span>
                                        <span className="d-inline-block text-end fs-5 fw-semibold">$983.00</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default UserDetail
