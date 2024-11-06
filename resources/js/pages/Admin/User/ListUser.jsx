import { Popconfirm } from 'antd'
import axios from 'axios'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import blankAvatar from '@/../public/images/avatar/blank_avatar.webp'
const { VITE_BASE_URL } = import.meta.env

function ListUser() {
    const nav = useNavigate()
    const [users, setUsers] = useState([])
    const [search, setSearch] = useState('')

    useEffect(() => {
        (async () => {
            try {
                let { data } = await axios.get(`/api/users?name=${search}`)
                setUsers(data)
            } catch (error) {
                console.log(error)
            }
        })();
    }, [search])

    return (
        <>
            <div className="row mb-9 align-items-center justify-content-between">
                <div className="col-sm-6 mb-8 mb-sm-0">
                    <h2 className="fs-4 mb-0">List User</h2>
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
                            <input onChange={(e) => setSearch(e.target.value)} type="text" placeholder="Search by name"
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
                                {users.map(item => {
                                    return (
                                        <tr key={item.id}>
                                            <td>
                                                <div className="d-flex align-items-center flex-nowrap" onClick={() => nav('1')}>
                                                    <img
                                                        src={item.image == '' || item.image == null ? blankAvatar : `${VITE_BASE_URL}/../storage/${item.image}`}
                                                        alt="Mary Monasa" width="60" height="60"
                                                        className="lazy-image rounded-pill" />
                                                    <div className="ms-5">
                                                        <div role='button'>{item.name}</div>
                                                        <span className="d-block fs-13px text-muted">{item.user_code}</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>{item.email}</td>
                                            <td>
                                                {item.status != 'active' ? <span className="badge rounded-lg rounded-pill alert py-3 px-4 mb-0 alert-danger border-0 text-capitalize fs-12">Deactive</span> : <span className="badge rounded-lg rounded-pill alert py-3 px-4 mb-0 alert-success border-0 text-capitalize fs-12">Active</span>}
                                            </td>
                                            <td>{item.role}</td>
                                            <td className="text-center">
                                                <div className='d-flex flex-nowrap justify-content-end gap-5'>
                                                    <button onClick={() => nav(`edit/${item.id}`)}
                                                        className="btn btn-primary fs-13px btn-xs py-4"><i className="fa-solid fa-pen me-2"></i> Edit</button>
                                                    <Popconfirm
                                                        title="Delete the task"
                                                        description="Are you sure to delete this task?"
                                                        onConfirm={async () => {
                                                            try {
                                                                let { data } = await axios.delete(`/api/users/${item.id}`)
                                                                if (data.status == 'success') {
                                                                    setUsers([...users.filter(e => e.id != item.id)])
                                                                }
                                                            } catch (error) {
                                                                console.log(error)
                                                            }
                                                        }}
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
                                    )
                                })}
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

export default ListUser
