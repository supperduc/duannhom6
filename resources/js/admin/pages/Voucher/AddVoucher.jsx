import { ConfigProvider } from 'antd'
import { DatePicker } from 'antd'
import React from 'react'

function AddVoucher() {
    return (
        <>
            <div className="row mb-9 align-items-center">
                <div>
                    <div className="row">
                        <div className="col-sm-6 mb-8 mb-sm-0 d-flex align-items-center">
                            <h2 className="fs-4 mb-0">Add New Voucher</h2>
                        </div>
                        <div className="col-sm-6 d-flex flex-wrap justify-content-sm-end">
                            <button onClick={() => console.log(input)} className="btn btn-primary">
                                Publish
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="card mb-8 rounded-4">
                <div className="card-body p-7">
                    <form className="form-border-1">
                        <div className="row">
                            <div className="col-lg-4">
                                <div className="mb-8">
                                    <label className="mb-4 fs-13px ls-1 fw-bold text-uppercase"
                                        htmlFor="percent">Discount Percent</label>
                                    <input placeholder="%" type="text" className="form-control" name='percent' id='percent' />
                                </div>
                            </div>
                            <div className="col-lg-4">
                                <div className="mb-8">
                                    <label className="mb-4 fs-13px ls-1 fw-bold text-uppercase"
                                        htmlFor="status">Status</label>
                                    <select className="form-select" id="status">
                                        <option>Active</option>
                                        <option>Deactive</option>
                                    </select>
                                </div>
                            </div>
                            <div className="col-lg-4">
                                <label className="mb-4 fs-13px ls-1 fw-bold text-uppercase"
                                    htmlFor="limit">Quantity</label>
                                <input type="number" className="form-control" name='limit' id='limit' />
                            </div>
                        </div>
                        <div className="mb-8">
                            <label className="mb-4 fs-13px ls-1 fw-bold text-uppercase">Condition</label>
                            <textarea style={{ resize: 'none' }} placeholder="Type here" className="form-control"
                                rows="2"></textarea>
                        </div>
                        <div className="row">
                            <div className="col-lg-4">
                                <div className="mb-8">
                                    <label className="mb-4 fs-13px ls-1 fw-bold text-uppercase"
                                        htmlFor="regular-price">Date</label>
                                    <ConfigProvider theme={{
                                        token: {
                                            colorTextPlaceholder: '#ababab',
                                            colorIcon: '#ababab'
                                        }
                                    }}>
                                        <DatePicker.RangePicker style={{
                                            backgroundColor: '#343a40',
                                            color: '#ababab',
                                            padding: '10px 54px 10px 18px',
                                            border: '1px solid #343a40',
                                            fontSize: '1rem',
                                            fontWeight: '500',
                                            lineHeight: '1.625',
                                            appearance: 'none',
                                            height: '47.6px',
                                            borderRadius: '.1875rem',
                                        }} />
                                    </ConfigProvider>
                                </div>
                            </div>
                            <div className="col-lg-4">
                                <div className="mb-8">
                                    <label className="mb-4 fs-13px ls-1 fw-bold text-uppercase"
                                        htmlFor="product_ids">Products Apply</label>
                                    <select className="form-select" id="product_ids">
                                        <option value="">Select products here</option>
                                        <option>Active</option>
                                        <option>Deactive</option>
                                    </select>
                                </div>
                            </div>
                            <div className="col-lg-4">
                                <label className="mb-4 fs-13px ls-1 fw-bold text-uppercase"
                                    htmlFor="user_ids">User Own</label>
                                <select className="form-select" id="user_ids">
                                    <option>Select user here</option>
                                    <option>EUR</option>
                                    <option>RUBL</option>
                                </select>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default AddVoucher
