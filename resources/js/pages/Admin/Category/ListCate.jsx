import { Popconfirm } from "antd"
import axios from "axios"
import React, { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

function ListCate() {
    const nav = useNavigate()
    const [cates, setCates] = useState()

    const fetchCate = async () => {
        try {
            let { data } = await axios.get('/api/category')
            setCates(data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchCate()
    }, [])

    return (
        <>
            <div className="row mb-9 align-items-center justify-content-between">
                <div className="col-md-6 mb-8 mb-md-0">
                    <h2 className="fs-4 mb-0">List Category</h2>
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
                        <div className="col-md-8">
                            <div className="col-lg-4 col-md-6 col-6">
                                <button className='btn btn-primary px-5'>Delete selected items</button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="card-body px-0 pt-7 pb-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle table-nowrap mb-0">
                            <thead className="table-light">
                                <tr>
                                    <th className="align-middle" scope="col">Name
                                    </th>
                                    <th className="align-middle" scope="col">Slug
                                    </th>
                                    <th className="align-bottom text-center" scope="col">Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {cates?.map(cate => (
                                    <tr key={cate.id}>
                                        <td>
                                            <div className="d-flex align-items-center flex-nowrap">
                                                <input className="form-check-input rounded-0 ms-0 mt-0" type="checkbox" id="transactionCheck-0" />
                                                <a title="Flowers cotton dress" className="ms-6">
                                                    <p className="fw-semibold text-body-emphasis mb-0">{cate?.name}</p>
                                                </a>
                                            </div>
                                        </td>
                                        <td>{cate?.slug}</td>
                                        <td>
                                            <div className="d-flex flex-nowrap justify-content-center">
                                                <a role="button" onClick={() => nav(`${cate.id}`)} className="btn btn-primary py-4 px-5 btn-xs fs-13px me-4"><i className="fa-solid fa-pen me-2"></i> Edit</a>
                                                <Popconfirm
                                                    title="Delete the task"
                                                    description="Are you sure to delete this task?"
                                                    onConfirm={async () => {
                                                        try {
                                                            await axios.delete(`/api/category/${cate.id}`)
                                                            setCates([...cates?.filter(item => item.id != cate.id)])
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
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ListCate
