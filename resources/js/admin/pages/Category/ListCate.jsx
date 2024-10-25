import { Popconfirm } from "antd"
import React from "react"
import { useNavigate } from "react-router-dom"

function ListCate() {
    const nav = useNavigate()
    return (
        <>
            <div className="row mb-9 align-items-center justify-content-between">
                <div className="col-md-6 mb-8 mb-md-0">
                    <h2 className="fs-4 mb-0">Category List</h2>
                </div>
                <div className="col-md-6 d-flex flex-wrap justify-content-md-end">
                    <a role="button" onClick={() => nav("add")} className="btn btn-primary">
                        Create new
                    </a>
                </div>
            </div>
            <div className="card mb-4 rounded-4 p-7">
                <div className="card-header bg-transparent px-0 pt-0 pb-7">
                    <div className="row align-items-center justify-content-between">
                        <div className="col-md-4 col-12 mr-auto mb-md-0 mb-6">
                            <input type="text" className="form-control bg-input border-0" placeholder='Search by name' />
                        </div>
                        <div className="col-md-8 justify-content-end flex-nowrap d-flex">
                            <div className="col-lg-4 col-md-6 col-6">
                                <button className='btn btn-primary px-5'>Delete selected items</button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="card-body px-0 pt-7 pb-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle table-nowrap mb-0">
                            <tbody>
                                <tr>
                                    <td>
                                        <div className="d-flex align-items-center flex-nowrap">
                                            <input className="form-check-input rounded-0 ms-0 mt-0" type="checkbox" id="transactionCheck-0" />
                                            <a href="../shop/product-details-v1.html" title="Flowers cotton dress" className="ms-6">
                                                <p className="fw-semibold text-body-emphasis mb-0">Flowers cotton dress</p>
                                            </a>
                                        </div>
                                    </td>
                                    <td>
                                        <div className="d-flex flex-nowrap justify-content-end">
                                            <a role="button" onClick={() => nav('1')} className="btn btn-primary py-4 px-5 btn-xs fs-13px me-4"><i className="fa-solid fa-pen me-2"></i> Edit</a>
                                            <Popconfirm
                                                title="Delete the task"
                                                description="Are you sure to delete this task?"
                                                onConfirm={() => console.log('delete')}
                                                okText="Yes"
                                                cancelText="No"
                                            >
                                                <button className="btn btn-outline-primary btn-hover-bg-danger btn-hover-border-danger btn-hover-text-light py-4 px-5 fs-13px btn-xs me-4">
                                                    <i className="fa-solid fa-trash me-2"></i> 
                                                    Delete
                                                </button>
                                            </Popconfirm>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <div className="d-flex align-items-center flex-nowrap">
                                            <input className="form-check-input rounded-0 ms-0" type="checkbox" id="transactionCheck-1" />

                                            <a href="../shop/product-details-v1.html" title="Hoodie with pocket" className="ms-6">
                                                <p className="fw-semibold text-body-emphasis mb-0">Hoodie with pocket</p>
                                            </a>
                                        </div>
                                    </td>
                                    <td className="text-center">
                                        <div className="d-flex flex-nowrap justify-content-end">
                                            <a role="button" onClick={() => nav('1')} className="btn btn-primary py-4 px-5 btn-xs fs-13px me-4"><i className="fa-solid fa-pen me-2"></i> Edit</a>
                                            <a href="#" className="btn btn-outline-primary btn-hover-bg-danger btn-hover-border-danger btn-hover-text-light py-4 px-5 fs-13px btn-xs me-4"><i className="fa-solid fa-trash me-2"></i> Delete</a>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <div className="d-flex align-items-center flex-nowrap">
                                            <input className="form-check-input rounded-0 ms-0" type="checkbox" id="transactionCheck-2" />

                                            <a href="../shop/product-details-v1.html" title="Oversize cotton sweatshirt" className="ms-6">
                                                <p className="fw-semibold text-body-emphasis mb-0">Oversize cotton sweatshirt</p>
                                            </a>
                                        </div>
                                    </td>
                                    <td className="text-center">
                                        <div className="d-flex flex-nowrap justify-content-end">
                                            <a role="button" onClick={() => nav('1')} className="btn btn-primary py-4 px-5 btn-xs fs-13px me-4"><i className="fa-solid fa-pen me-2"></i> Edit</a>
                                            <a href="#" className="btn btn-outline-primary btn-hover-bg-danger btn-hover-border-danger btn-hover-text-light py-4 px-5 fs-13px btn-xs me-4"><i className="fa-solid fa-trash me-2"></i> Delete</a>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <div className="d-flex align-items-center flex-nowrap">
                                            <input className="form-check-input rounded-0 ms-0" type="checkbox" id="transactionCheck-2" />

                                            <a href="../shop/product-details-v1.html" title="Striped cotton-blend sweatshirt" className="ms-6">
                                                <p className="fw-semibold text-body-emphasis mb-0">Striped cotton-blend sweatshirt</p>
                                            </a>
                                        </div>
                                    </td>
                                    <td className="text-center">
                                        <div className="d-flex flex-nowrap justify-content-end">
                                            <a role="button" onClick={() => nav('1')} className="btn btn-primary py-4 px-5 btn-xs fs-13px me-4"><i className="fa-solid fa-pen me-2"></i> Edit</a>
                                            <a href="#" className="btn btn-outline-primary btn-hover-bg-danger btn-hover-border-danger btn-hover-text-light py-4 px-5 fs-13px btn-xs me-4"><i className="fa-solid fa-trash me-2"></i> Delete</a>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <div className="d-flex align-items-center flex-nowrap">
                                            <input className="form-check-input rounded-0 ms-0" type="checkbox" id="transactionCheck-2" />
                                            <a href="../shop/product-details-v1.html" title="Flowers cotton dress" className="ms-6">
                                                <p className="fw-semibold text-body-emphasis mb-0">Flowers cotton dress</p>
                                            </a>
                                        </div>
                                    </td>
                                    <td className="text-center">
                                        <div className="d-flex flex-nowrap justify-content-end">
                                            <a role="button" onClick={() => nav('1')} className="btn btn-primary py-4 px-5 btn-xs fs-13px me-4"><i className="fa-solid fa-pen me-2"></i> Edit</a>
                                            <a href="#" className="btn btn-outline-primary btn-hover-bg-danger btn-hover-border-danger btn-hover-text-light py-4 px-5 fs-13px btn-xs me-4"><i className="fa-solid fa-trash me-2"></i> Delete</a>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <div className="d-flex align-items-center flex-nowrap">
                                            <input className="form-check-input rounded-0 ms-0" type="checkbox" id="transactionCheck-2" />
                                            <a href="../shop/product-details-v1.html" title="Hoodie with pocket" className="ms-6">
                                                <p className="fw-semibold text-body-emphasis mb-0">Hoodie with pocket</p>
                                            </a>
                                        </div>
                                    </td>
                                    <td className="text-center">
                                        <div className="d-flex flex-nowrap justify-content-end">
                                            <a role="button" onClick={() => nav('1')} className="btn btn-primary py-4 px-5 btn-xs fs-13px me-4"><i className="fa-solid fa-pen me-2"></i> Edit</a>
                                            <a href="#" className="btn btn-outline-primary btn-hover-bg-danger btn-hover-border-danger btn-hover-text-light py-4 px-5 fs-13px btn-xs me-4"><i className="fa-solid fa-trash me-2"></i> Delete</a>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            <nav aria-label="Page navigation example" className="mt-6 mb-4">
                <ul className="pagination justify-content-start">
                    <li className="page-item active mx-3"><a className="page-link" href="#">01</a></li>
                    <li className="page-item mx-3"><a className="page-link" href="#">02</a></li>
                    <li className="page-item mx-3"><a className="page-link" href="#">03</a></li>
                    <li className="page-item mx-3"><a className="page-link dot" href="#">...</a></li>
                    <li className="page-item mx-3"><a className="page-link" href="#">16</a></li>
                    <li className="page-item mx-3">
                        <a className="page-link" href="#"><i className="fa-solid fa-chevron-right"></i></a>
                    </li>
                </ul>
            </nav>
        </>
    )
}

export default ListCate
