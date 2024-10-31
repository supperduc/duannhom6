import React from 'react'
import { useNavigate } from 'react-router-dom'

function ListVoucher() {
    const nav = useNavigate()

    return (
        <>
            <div className="row mb-9 align-items-center justify-content-between">
                <div className="col-sm-6 mb-8 mb-sm-0">
                    <h2 className="fs-4 mb-0">List Voucher</h2>
                </div>
                <div className="col-sm-6 d-flex flex-wrap justify-content-sm-end">
                    <button className="btn btn-primary" onClick={() => nav('/admin/voucher/add')}>
                        <span className="d-inline-block ml-1">Create new</span>
                    </button>
                </div>
            </div>
            <div className="card mb-4 rounded-4 p-7">
                <div className="card-header bg-transparent px-0 pt-0 pb-7">
                    <div className="row align-items-center justify-content-between">
                        <div className="col-md-4 col-12 mr-auto mb-md-0 mb-6">
                            <input type="text" placeholder="Search..."
                                className="form-control bg-input border-0" />
                        </div>
                    </div>
                </div>
                <div className="card-body px-0 pt-7 pb-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle table-nowrap mb-0 table-borderless">
                            <thead className="table-light">
                                <tr>
                                    <th className="align-middle" scope="col">Code Name
                                    </th>
                                    <th className="align-middle" scope="col">Percent Discount
                                    </th>
                                    <th className="align-middle" scope="col">Products Apply
                                    </th>
                                    <th className="align-middle" scope="col">Users Own
                                    </th>
                                    <th className="align-middle" scope="col">Status
                                    </th>
                                    <th className="align-middle" scope="col">Date
                                    </th>
                                    <th className="align-middle text-center" scope="col">Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><a href="#">#901</a></td>
                                    <td className="text-body-emphasis">Marvin McKinney</td>
                                    <td>marvin@example.com</td>
                                    <td>$9.00</td>
                                    <td>
                                        <span
                                            className="badge rounded-lg rounded-pill alert py-3 px-4 mb-0 alert-warning border-0 text-capitalize fs-12">Pending</span>
                                    </td>
                                    <td>03.12.2020</td>
                                    <td className="text-center">
                                        <div className="d-flex flex-nowrap justify-content-center">
                                            <a href="order-detail.html"
                                                className="btn btn-primary py-4 fs-13px btn-xs me-4">Detail</a>
                                            <div className="dropdown no-caret">
                                                <a href="#" data-bs-toggle="dropdown"
                                                    className="dropdown-toggle btn btn-outline-primary btn-xs hover-white btn-hover-bg-primary py-4 px-5">
                                                    <i className="fa-solid fa-ellipsis-h"></i> </a>
                                                <div className="dropdown-menu dropdown-menu-end m-0">
                                                    <a className="dropdown-item" href="order-detail.html">View
                                                        detail</a>
                                                    <a className="dropdown-item" href="#">Edit info</a>
                                                    <a className="dropdown-item text-danger" href="#">Delete</a>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td><a href="#">#2323</a></td>
                                    <td className="text-body-emphasis">Leslie Alexander</td>
                                    <td>leslie@example.com</td>
                                    <td>$46.61</td>
                                    <td>
                                        <span
                                            className="badge rounded-lg rounded-pill alert py-3 px-4 mb-0 alert-warning border-0 text-capitalize fs-12">Pending</span>
                                    </td>
                                    <td>21.02.2020</td>
                                    <td className="text-center">
                                        <div className="d-flex flex-nowrap justify-content-center">
                                            <a href="order-detail.html"
                                                className="btn btn-primary py-4 fs-13px btn-xs me-4">Detail</a>
                                            <div className="dropdown no-caret">
                                                <a href="#" data-bs-toggle="dropdown"
                                                    className="dropdown-toggle btn btn-outline-primary btn-xs hover-white btn-hover-bg-primary py-4 px-5">
                                                    <i className="fa-solid fa-ellipsis-h"></i> </a>
                                                <div className="dropdown-menu dropdown-menu-end m-0">
                                                    <a className="dropdown-item" href="order-detail.html">View
                                                        detail</a>
                                                    <a className="dropdown-item" href="#">Edit info</a>
                                                    <a className="dropdown-item text-danger" href="#">Delete</a>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td><a href="#">#1233</a></td>
                                    <td className="text-body-emphasis">Esther Howard</td>
                                    <td>esther@example.com</td>
                                    <td>$9.00</td>
                                    <td>
                                        <span
                                            className="badge rounded-lg rounded-pill alert py-3 px-4 mb-0 alert-danger border-0 text-capitalize fs-12">Cancel</span>
                                    </td>
                                    <td>03.12.2020</td>
                                    <td className="text-center">
                                        <div className="d-flex flex-nowrap justify-content-center">
                                            <a href="order-detail.html"
                                                className="btn btn-primary py-4 fs-13px btn-xs me-4">Detail</a>
                                            <div className="dropdown no-caret">
                                                <a href="#" data-bs-toggle="dropdown"
                                                    className="dropdown-toggle btn btn-outline-primary btn-xs hover-white btn-hover-bg-primary py-4 px-5">
                                                    <i className="fa-solid fa-ellipsis-h"></i> </a>
                                                <div className="dropdown-menu dropdown-menu-end m-0">
                                                    <a className="dropdown-item" href="order-detail.html">View
                                                        detail</a>
                                                    <a className="dropdown-item" href="#">Edit info</a>
                                                    <a className="dropdown-item text-danger" href="#">Delete</a>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td><a href="#">#901</a></td>
                                    <td className="text-body-emphasis">Marvin McKinney</td>
                                    <td>marvin@example.com</td>
                                    <td>$9.00</td>
                                    <td>
                                        <span
                                            className="badge rounded-lg rounded-pill alert py-3 px-4 mb-0 alert-success border-0 text-capitalize fs-12">Received</span>
                                    </td>
                                    <td>03.12.2020</td>
                                    <td className="text-center">
                                        <div className="d-flex flex-nowrap justify-content-center">
                                            <a href="order-detail.html"
                                                className="btn btn-primary py-4 fs-13px btn-xs me-4">Detail</a>
                                            <div className="dropdown no-caret">
                                                <a href="#" data-bs-toggle="dropdown"
                                                    className="dropdown-toggle btn btn-outline-primary btn-xs hover-white btn-hover-bg-primary py-4 px-5">
                                                    <i className="fa-solid fa-ellipsis-h"></i> </a>
                                                <div className="dropdown-menu dropdown-menu-end m-0">
                                                    <a className="dropdown-item" href="order-detail.html">View
                                                        detail</a>
                                                    <a className="dropdown-item" href="#">Edit info</a>
                                                    <a className="dropdown-item text-danger" href="#">Delete</a>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td><a href="#">#2323</a></td>
                                    <td className="text-body-emphasis">Leslie Alexander</td>
                                    <td>leslie@example.com</td>
                                    <td>$46.61</td>
                                    <td>
                                        <span
                                            className="badge rounded-lg rounded-pill alert py-3 px-4 mb-0 alert-success border-0 text-capitalize fs-12">Received</span>
                                    </td>
                                    <td>21.02.2020</td>
                                    <td className="text-center">
                                        <div className="d-flex flex-nowrap justify-content-center">
                                            <a href="order-detail.html"
                                                className="btn btn-primary py-4 fs-13px btn-xs me-4">Detail</a>
                                            <div className="dropdown no-caret">
                                                <a href="#" data-bs-toggle="dropdown"
                                                    className="dropdown-toggle btn btn-outline-primary btn-xs hover-white btn-hover-bg-primary py-4 px-5">
                                                    <i className="fa-solid fa-ellipsis-h"></i> </a>
                                                <div className="dropdown-menu dropdown-menu-end m-0">
                                                    <a className="dropdown-item" href="order-detail.html">View
                                                        detail</a>
                                                    <a className="dropdown-item" href="#">Edit info</a>
                                                    <a className="dropdown-item text-danger" href="#">Delete</a>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td><a href="#">#1233</a></td>
                                    <td className="text-body-emphasis">Esther Howard</td>
                                    <td>esther@example.com</td>
                                    <td>$9.00</td>
                                    <td>
                                        <span
                                            className="badge rounded-lg rounded-pill alert py-3 px-4 mb-0 alert-success border-0 text-capitalize fs-12">Received</span>
                                    </td>
                                    <td>03.12.2020</td>
                                    <td className="text-center">
                                        <div className="d-flex flex-nowrap justify-content-center">
                                            <a href="order-detail.html"
                                                className="btn btn-primary py-4 fs-13px btn-xs me-4">Detail</a>
                                            <div className="dropdown no-caret">
                                                <a href="#" data-bs-toggle="dropdown"
                                                    className="dropdown-toggle btn btn-outline-primary btn-xs hover-white btn-hover-bg-primary py-4 px-5">
                                                    <i className="fa-solid fa-ellipsis-h"></i> </a>
                                                <div className="dropdown-menu dropdown-menu-end m-0">
                                                    <a className="dropdown-item" href="order-detail.html">View
                                                        detail</a>
                                                    <a className="dropdown-item" href="#">Edit info</a>
                                                    <a className="dropdown-item text-danger" href="#">Delete</a>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td><a href="#">#901</a></td>
                                    <td className="text-body-emphasis">Marvin McKinney</td>
                                    <td>marvin@example.com</td>
                                    <td>$9.00</td>
                                    <td>
                                        <span
                                            className="badge rounded-lg rounded-pill alert py-3 px-4 mb-0 alert-warning border-0 text-capitalize fs-12">Pending</span>
                                    </td>
                                    <td>03.12.2020</td>
                                    <td className="text-center">
                                        <div className="d-flex flex-nowrap justify-content-center">
                                            <a href="order-detail.html"
                                                className="btn btn-primary py-4 fs-13px btn-xs me-4">Detail</a>
                                            <div className="dropdown no-caret">
                                                <a href="#" data-bs-toggle="dropdown"
                                                    className="dropdown-toggle btn btn-outline-primary btn-xs hover-white btn-hover-bg-primary py-4 px-5">
                                                    <i className="fa-solid fa-ellipsis-h"></i> </a>
                                                <div className="dropdown-menu dropdown-menu-end m-0">
                                                    <a className="dropdown-item" href="order-detail.html">View
                                                        detail</a>
                                                    <a className="dropdown-item" href="#">Edit info</a>
                                                    <a className="dropdown-item text-danger" href="#">Delete</a>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td><a href="#">#2323</a></td>
                                    <td className="text-body-emphasis">Leslie Alexander</td>
                                    <td>leslie@example.com</td>
                                    <td>$46.61</td>
                                    <td>
                                        <span
                                            className="badge rounded-lg rounded-pill alert py-3 px-4 mb-0 alert-success border-0 text-capitalize fs-12">Received</span>
                                    </td>
                                    <td>21.02.2020</td>
                                    <td className="text-center">
                                        <div className="d-flex flex-nowrap justify-content-center">
                                            <a href="order-detail.html"
                                                className="btn btn-primary py-4 fs-13px btn-xs me-4">Detail</a>
                                            <div className="dropdown no-caret">
                                                <a href="#" data-bs-toggle="dropdown"
                                                    className="dropdown-toggle btn btn-outline-primary btn-xs hover-white btn-hover-bg-primary py-4 px-5">
                                                    <i className="fa-solid fa-ellipsis-h"></i> </a>
                                                <div className="dropdown-menu dropdown-menu-end m-0">
                                                    <a className="dropdown-item" href="order-detail.html">View
                                                        detail</a>
                                                    <a className="dropdown-item" href="#">Edit info</a>
                                                    <a className="dropdown-item text-danger" href="#">Delete</a>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td><a href="#">#1233</a></td>
                                    <td className="text-body-emphasis">Esther Howard</td>
                                    <td>esther@example.com</td>
                                    <td>$9.00</td>
                                    <td>
                                        <span
                                            className="badge rounded-lg rounded-pill alert py-3 px-4 mb-0 alert-danger border-0 text-capitalize fs-12">Cancel</span>
                                    </td>
                                    <td>03.12.2020</td>
                                    <td className="text-center">
                                        <div className="d-flex flex-nowrap justify-content-center">
                                            <a href="order-detail.html"
                                                className="btn btn-primary py-4 fs-13px btn-xs me-4">Detail</a>
                                            <div className="dropdown no-caret">
                                                <a href="#" data-bs-toggle="dropdown"
                                                    className="dropdown-toggle btn btn-outline-primary btn-xs hover-white btn-hover-bg-primary py-4 px-5">
                                                    <i className="fa-solid fa-ellipsis-h"></i> </a>
                                                <div className="dropdown-menu dropdown-menu-end m-0">
                                                    <a className="dropdown-item" href="order-detail.html">View
                                                        detail</a>
                                                    <a className="dropdown-item" href="#">Edit info</a>
                                                    <a className="dropdown-item text-danger" href="#">Delete</a>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td><a href="#">#901</a></td>
                                    <td className="text-body-emphasis">Marvin McKinney</td>
                                    <td>marvin@example.com</td>
                                    <td>$9.00</td>
                                    <td>
                                        <span
                                            className="badge rounded-lg rounded-pill alert py-3 px-4 mb-0 alert-success border-0 text-capitalize fs-12">Received</span>
                                    </td>
                                    <td>03.12.2020</td>
                                    <td className="text-center">
                                        <div className="d-flex flex-nowrap justify-content-center">
                                            <a href="order-detail.html"
                                                className="btn btn-primary py-4 fs-13px btn-xs me-4">Detail</a>
                                            <div className="dropdown no-caret">
                                                <a href="#" data-bs-toggle="dropdown"
                                                    className="dropdown-toggle btn btn-outline-primary btn-xs hover-white btn-hover-bg-primary py-4 px-5">
                                                    <i className="fa-solid fa-ellipsis-h"></i> </a>
                                                <div className="dropdown-menu dropdown-menu-end m-0">
                                                    <a className="dropdown-item" href="order-detail.html">View
                                                        detail</a>
                                                    <a className="dropdown-item" href="#">Edit info</a>
                                                    <a className="dropdown-item text-danger" href="#">Delete</a>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td><a href="#">#2323</a></td>
                                    <td className="text-body-emphasis">Leslie Alexander</td>
                                    <td>leslie@example.com</td>
                                    <td>$46.61</td>
                                    <td>
                                        <span
                                            className="badge rounded-lg rounded-pill alert py-3 px-4 mb-0 alert-warning border-0 text-capitalize fs-12">Pending</span>
                                    </td>
                                    <td>21.02.2020</td>
                                    <td className="text-center">
                                        <div className="d-flex flex-nowrap justify-content-center">
                                            <a href="order-detail.html"
                                                className="btn btn-primary py-4 fs-13px btn-xs me-4">Detail</a>
                                            <div className="dropdown no-caret">
                                                <a href="#" data-bs-toggle="dropdown"
                                                    className="dropdown-toggle btn btn-outline-primary btn-xs hover-white btn-hover-bg-primary py-4 px-5">
                                                    <i className="fa-solid fa-ellipsis-h"></i> </a>
                                                <div className="dropdown-menu dropdown-menu-end m-0">
                                                    <a className="dropdown-item" href="order-detail.html">View
                                                        detail</a>
                                                    <a className="dropdown-item" href="#">Edit info</a>
                                                    <a className="dropdown-item text-danger" href="#">Delete</a>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td><a href="#">#1233</a></td>
                                    <td className="text-body-emphasis">Esther Howard</td>
                                    <td>esther@example.com</td>
                                    <td>$9.00</td>
                                    <td>
                                        <span
                                            className="badge rounded-lg rounded-pill alert py-3 px-4 mb-0 alert-success border-0 text-capitalize fs-12">Received</span>
                                    </td>
                                    <td>03.12.2020</td>
                                    <td className="text-center">
                                        <div className="d-flex flex-nowrap justify-content-center">
                                            <a href="order-detail.html"
                                                className="btn btn-primary py-4 fs-13px btn-xs me-4">Detail</a>
                                            <div className="dropdown no-caret">
                                                <a href="#" data-bs-toggle="dropdown"
                                                    className="dropdown-toggle btn btn-outline-primary btn-xs hover-white btn-hover-bg-primary py-4 px-5">
                                                    <i className="fa-solid fa-ellipsis-h"></i> </a>
                                                <div className="dropdown-menu dropdown-menu-end m-0">
                                                    <a className="dropdown-item" href="order-detail.html">View
                                                        detail</a>
                                                    <a className="dropdown-item" href="#">Edit info</a>
                                                    <a className="dropdown-item text-danger" href="#">Delete</a>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td><a href="#">#2323</a></td>
                                    <td className="text-body-emphasis">Leslie Alexander</td>
                                    <td>leslie@example.com</td>
                                    <td>$46.61</td>
                                    <td>
                                        <span
                                            className="badge rounded-lg rounded-pill alert py-3 px-4 mb-0 alert-success border-0 text-capitalize fs-12">Received</span>
                                    </td>
                                    <td>21.02.2020</td>
                                    <td className="text-center">
                                        <div className="d-flex flex-nowrap justify-content-center">
                                            <a href="order-detail.html"
                                                className="btn btn-primary py-4 fs-13px btn-xs me-4">Detail</a>
                                            <div className="dropdown no-caret">
                                                <a href="#" data-bs-toggle="dropdown"
                                                    className="dropdown-toggle btn btn-outline-primary btn-xs hover-white btn-hover-bg-primary py-4 px-5">
                                                    <i className="fa-solid fa-ellipsis-h"></i> </a>
                                                <div className="dropdown-menu dropdown-menu-end m-0">
                                                    <a className="dropdown-item" href="order-detail.html">View
                                                        detail</a>
                                                    <a className="dropdown-item" href="#">Edit info</a>
                                                    <a className="dropdown-item text-danger" href="#">Delete</a>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td><a href="#">#1233</a></td>
                                    <td className="text-body-emphasis">Esther Howard</td>
                                    <td>esther@example.com</td>
                                    <td>$9.00</td>
                                    <td>
                                        <span
                                            className="badge rounded-lg rounded-pill alert py-3 px-4 mb-0 alert-danger border-0 text-capitalize fs-12">Cancel</span>
                                    </td>
                                    <td>03.12.2020</td>
                                    <td className="text-center">
                                        <div className="d-flex flex-nowrap justify-content-center">
                                            <a href="order-detail.html"
                                                className="btn btn-primary py-4 fs-13px btn-xs me-4">Detail</a>
                                            <div className="dropdown no-caret">
                                                <a href="#" data-bs-toggle="dropdown"
                                                    className="dropdown-toggle btn btn-outline-primary btn-xs hover-white btn-hover-bg-primary py-4 px-5">
                                                    <i className="fa-solid fa-ellipsis-h"></i> </a>
                                                <div className="dropdown-menu dropdown-menu-end m-0">
                                                    <a className="dropdown-item" href="order-detail.html">View
                                                        detail</a>
                                                    <a className="dropdown-item" href="#">Edit info</a>
                                                    <a className="dropdown-item text-danger" href="#">Delete</a>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ListVoucher
