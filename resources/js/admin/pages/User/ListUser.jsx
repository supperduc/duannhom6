import { Popconfirm } from 'antd'
import React from 'react'
import { useNavigate } from 'react-router-dom'

function ListUser() {
    const nav = useNavigate()

    return (
        <>
            <div className="row mb-9 align-items-center justify-content-between">
                <div className="col-sm-6 mb-8 mb-sm-0">
                    <h2 className="fs-4 mb-0">User List</h2>
                </div>
                <div className="col-sm-6 d-flex flex-wrap justify-content-sm-end">
                    <button onClick={() => nav('add')} className="btn btn-primary">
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
                        <div className="col-md-8">
                            <div className="row justify-content-end flex-nowrap d-flex">
                                <div className="col-lg-3 col-md-6 col-6">
                                    <select className="form-select">
                                        <option>Show all</option>
                                        <option>Active</option>
                                        <option>Disabled</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="card-body px-0 pt-7 pb-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle table-nowrap mb-0 table-borderless">
                            <thead className="table-light">
                                <tr>
                                    <th className="align-middle" scope="col">User
                                    </th>
                                    <th className="align-middle" scope="col">Email
                                    </th>
                                    <th className="align-middle" scope="col">Status
                                    </th>
                                    <th className="align-middle" scope="col">Role
                                    </th>
                                    <th className="align-middle text-center" scope="col">Action
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>
                                        <div className="d-flex align-items-center flex-nowrap">
                                            <img src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/dashboard/avatar-1.png"
                                                alt="Mary Monasa" width="60" height="60"
                                                className="lazy-image rounded-pill" />
                                            <div className="ms-5">
                                                <a href="dashboard/sellers-profile.html"
                                                    title="Mary Monasa">Mary Monasa</a>
                                                <span className="d-block fs-13px text-muted">User Code #407</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>monalisa@example.com</td>
                                    <td>
                                        <span
                                            className="badge rounded-lg rounded-pill alert py-3 px-4 mb-0 alert-success border-0 text-capitalize fs-12">Active</span>
                                    </td>
                                    <td>Customer</td>
                                    <td className="text-center">
                                        <div className='d-flex flex-nowrap justify-content-end gap-10'>
                                            <button onClick={() => nav('1')}
                                                className="btn btn-primary fs-13px btn-xs py-4"> View details</button>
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
                                            <img src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/dashboard/avatar-2.png"
                                                alt="Marvin McKinney" width="60" height="60"
                                                className="lazy-image rounded-pill" />
                                            <div className="ms-5">
                                                <a href="dashboard/sellers-profile.html"
                                                    title="Marvin McKinney">Marvin McKinney</a>
                                                <span className="d-block fs-13px text-muted">User Code #478</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>eleanor2020@example.com</td>
                                    <td>
                                        <span className="badge rounded-lg rounded-pill alert py-3 px-4 mb-0 alert-success border-0 text-capitalize fs-12">
                                            Active
                                        </span>
                                    </td>
                                    <td>Admin</td>
                                    <td className="text-center">
                                        <div className='d-flex flex-nowrap justify-content-end gap-10'>
                                            <button onClick={() => nav('1')}
                                                className="btn btn-primary fs-13px btn-xs py-4"> View details</button>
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
                                            <img src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/dashboard/avatar-3.png"
                                                alt="Jonatan Ive" width="60" height="60"
                                                className="lazy-image rounded-pill" />
                                            <div className="ms-5">
                                                <a href="dashboard/sellers-profile.html"
                                                    title="Jonatan Ive">Jonatan Ive</a>
                                                <span className="d-block fs-13px text-muted">User Code #407</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>mrjohn@example.com</td>
                                    <td>
                                        <span
                                            className="badge rounded-lg rounded-pill alert py-3 px-4 mb-0 alert-danger border-0 text-capitalize fs-12">Inactive</span>
                                    </td>
                                    <td>Staff</td>
                                    <td className="text-center">
                                        <div className='d-flex flex-nowrap justify-content-end gap-10'>
                                            <button onClick={() => nav('1')}
                                                className="btn btn-primary fs-13px btn-xs py-4"> View details</button>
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
                                            <img src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/dashboard/avatar-4.png"
                                                alt="Alexandra Pena" width="60" height="60"
                                                className="lazy-image rounded-pill" />
                                            <div className="ms-5">
                                                <a href="dashboard/sellers-profile.html"
                                                    title="Alexandra Pena">Alexandra Pena</a>
                                                <span className="d-block fs-13px text-muted">User Code #478</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>eleanor2020@example.com</td>
                                    <td>
                                        <span
                                            className="badge rounded-lg rounded-pill alert py-3 px-4 mb-0 alert-success border-0 text-capitalize fs-12">Active</span>
                                    </td>
                                    <td>Customer</td>
                                    <td className="text-center">
                                        <div className='d-flex flex-nowrap justify-content-end gap-10'>
                                            <button onClick={() => nav('1')}
                                                className="btn btn-primary fs-13px btn-xs py-4"> View details</button>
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
                                            <img src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/dashboard/avatar-1.png"
                                                alt="Marvin McKinney" width="60" height="60"
                                                className="lazy-image rounded-pill" />
                                            <div className="ms-5">
                                                <a href="dashboard/sellers-profile.html"
                                                    title="Marvin McKinney">Marvin McKinney</a>
                                                <span className="d-block fs-13px text-muted">User Code #407</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>eleanor2020@example.com</td>
                                    <td>
                                        <span
                                            className="badge rounded-lg rounded-pill alert py-3 px-4 mb-0 alert-success border-0 text-capitalize fs-12">Active</span>
                                    </td>
                                    <td>Customer</td>
                                    <td className="text-center">
                                        <div className='d-flex flex-nowrap justify-content-end gap-10'>
                                            <button onClick={() => nav('1')}
                                                className="btn btn-primary fs-13px btn-xs py-4"> View details</button>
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
                                            <img src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/dashboard/avatar-2.png"
                                                alt="Alexandra Pena" width="60" height="60"
                                                className="lazy-image rounded-pill" />
                                            <div className="ms-5">
                                                <a href="dashboard/sellers-profile.html"
                                                    title="Alexandra Pena">Alexandra Pena</a>
                                                <span className="d-block fs-13px text-muted">User Code #478</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>monalisa@example.com</td>
                                    <td>
                                        <span
                                            className="badge rounded-lg rounded-pill alert py-3 px-4 mb-0 alert-danger border-0 text-capitalize fs-12">Inactive</span>
                                    </td>
                                    <td>Customer</td>
                                    <td className="text-center">
                                        <div className='d-flex flex-nowrap justify-content-end gap-10'>
                                            <button onClick={() => nav('1')}
                                                className="btn btn-primary fs-13px btn-xs py-4"> View details</button>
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
                                            <img src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/dashboard/avatar-3.png"
                                                alt="Marvin McKinney" width="60" height="60"
                                                className="lazy-image rounded-pill" />
                                            <div className="ms-5">
                                                <a href="dashboard/sellers-profile.html"
                                                    title="Marvin McKinney">Marvin McKinney</a>
                                                <span className="d-block fs-13px text-muted">User Code #407</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>eleanor2020@example.com</td>
                                    <td>
                                        <span
                                            className="badge rounded-lg rounded-pill alert py-3 px-4 mb-0 alert-success border-0 text-capitalize fs-12">Active</span>
                                    </td>
                                    <td>Staff</td>
                                    <td className="text-center">
                                        <div className='d-flex flex-nowrap justify-content-end gap-10'>
                                            <button onClick={() => nav('1')}
                                                className="btn btn-primary fs-13px btn-xs py-4"> View details</button>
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
                                            <img src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/dashboard/avatar-4.png"
                                                alt="Alexandra Pena" width="60" height="60"
                                                className="lazy-image rounded-pill" />
                                            <div className="ms-5">
                                                <a href="dashboard/sellers-profile.html"
                                                    title="Alexandra Pena">Alexandra Pena</a>
                                                <span className="d-block fs-13px text-muted">User Code #478</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>monalisa@example.com</td>
                                    <td>
                                        <span
                                            className="badge rounded-lg rounded-pill alert py-3 px-4 mb-0 alert-success border-0 text-capitalize fs-12">Active</span>
                                    </td>
                                    <td>Staff</td>
                                    <td className="text-center">
                                        <div className='d-flex flex-nowrap justify-content-end gap-10'>
                                            <button onClick={() => nav('1')}
                                                className="btn btn-primary fs-13px btn-xs py-4"> View details</button>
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
                                            <img src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/dashboard/avatar-1.png"
                                                alt="Marvin McKinney" width="60" height="60"
                                                className="lazy-image rounded-pill" />
                                            <div className="ms-5">
                                                <a href="dashboard/sellers-profile.html"
                                                    title="Marvin McKinney">Marvin McKinney</a>
                                                <span className="d-block fs-13px text-muted">User Code #407</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>eleanor2020@example.com</td>
                                    <td>
                                        <span
                                            className="badge rounded-lg rounded-pill alert py-3 px-4 mb-0 alert-success border-0 text-capitalize fs-12">Active</span>
                                    </td>
                                    <td>Admin</td>
                                    <td className="text-center">
                                        <div className='d-flex flex-nowrap justify-content-end gap-10'>
                                            <button onClick={() => nav('1')}
                                                className="btn btn-primary fs-13px btn-xs py-4"> View details</button>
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
                                            <img src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/dashboard/avatar-2.png"
                                                alt="Alexandra Pena" width="60" height="60"
                                                className="lazy-image rounded-pill" />
                                            <div className="ms-5">
                                                <a href="dashboard/sellers-profile.html"
                                                    title="Alexandra Pena">Alexandra Pena</a>
                                                <span className="d-block fs-13px text-muted">User Code #478</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>monalisa@example.com</td>
                                    <td>
                                        <span
                                            className="badge rounded-lg rounded-pill alert py-3 px-4 mb-0 alert-success border-0 text-capitalize fs-12">Active</span>
                                    </td>
                                    <td>Admin</td>
                                    <td className="text-center">
                                        <div className='d-flex flex-nowrap justify-content-end gap-10'>
                                            <button onClick={() => nav('1')}
                                                className="btn btn-primary fs-13px btn-xs py-4"> View details</button>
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
                        <a className="page-link" href="#"><i className="far fa-chevron-right"></i></a>
                    </li>
                </ul>
            </nav>
        </>
    )
}

export default ListUser
