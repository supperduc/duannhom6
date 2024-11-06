import { Popconfirm } from 'antd'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function ListVoucher() {
    const nav = useNavigate()
    const [vouchers, setVouchers] = useState()
    const [search, setSearch] = useState('')

    useEffect(() => {
        (async () => {
            try {
                let { data } = await axios.get(`/api/vouchers?discount_code=${search}`);
                setVouchers(data.data)
            } catch (error) {
                console.log(error)
            }
        })();
    }, [search])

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
                            <input onChange={(e) => setSearch(e.target.value)} type="text" placeholder="Search by code"
                                className="form-control bg-input border-0" />
                        </div>
                    </div>
                </div>
                <div className="card-body px-0 pt-7 pb-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle table-nowrap mb-0 table-borderless">
                            <thead className="table-light">
                                <tr>
                                    <th className="align-middle text-center" scope="col">Code Name
                                    </th>
                                    <th className="align-middle text-center" scope="col">Percent Discount
                                    </th>
                                    <th className="align-middle text-center" style={{ width: '20%' }} scope="col">Condition
                                    </th>
                                    <th className="align-middle text-center" scope="col">Limit Use
                                    </th>
                                    <th className="align-middle text-center" scope="col">Start Date
                                    </th>
                                    <th className="align-middle text-center" scope="col">End Date
                                    </th>
                                    <th className="align-middle text-center" scope="col">Status
                                    </th>
                                    <th className="align-middle text-center" scope="col">Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {vouchers?.map(voucher => (
                                    <tr key={voucher?.id}>
                                        <td className='text-center'>{voucher?.discount_code}</td>
                                        <td className='text-center'>{voucher?.percent}%</td>
                                        <td className='text-center text-truncate-2line'><p>{voucher?.condition}</p></td>
                                        <td className='text-center'>{voucher?.limit}</td>
                                        <td className='text-center'>{voucher?.start_date}</td>
                                        <td className='text-center'>{voucher?.end_date}</td>
                                        <td className='text-center'>
                                            <span
                                                className={`badge rounded-lg rounded-pill alert py-3 px-4 mb-0 ${voucher?.status == 'active' ? 'alert-success' : 'alert-danger'} border-0 text-capitalize fs-12`}
                                            >
                                                {voucher?.status}
                                            </span>
                                        </td>
                                        <td className="text-center">
                                            <div className="d-flex flex-nowrap justify-content-center">
                                                <span
                                                    role='button'
                                                    onClick={() => nav(`${voucher?.id}`)}
                                                    className="btn btn-primary py-4 fs-13px btn-xs me-4"
                                                >
                                                    Edit
                                                </span>
                                                <Popconfirm
                                                    title="Delete the task"
                                                    description="Are you sure to delete this task?"
                                                    onConfirm={async () => {
                                                        try {
                                                            let res = await axios.delete(`/api/vouchers/${voucher?.id}`)
                                                            if (res.status == 200) setVouchers([...vouchers?.filter(item => item.id != voucher?.id)])
                                                        } catch (error) {
                                                            console.log(error)
                                                        }
                                                    }}
                                                    okText="Yes"
                                                    cancelText="No"
                                                >
                                                    <span
                                                        role='button'
                                                        className="btn btn-outline-primary py-4 fs-13px btn-xs me-4"
                                                    >
                                                        Delete
                                                    </span>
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

export default ListVoucher
