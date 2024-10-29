function EditUser() {
    return (
        <>
            <div className="row mb-9 align-items-center">
                <div className="row">
                    <div className="col-sm-6 mb-8 mb-sm-0">
                        <h2 className="fs-4 mb-0">Edit User User_Code</h2>
                    </div>
                    <div className="col-sm-6 d-flex flex-wrap justify-content-sm-end">
                        <button className="btn btn-primary">
                            Save
                        </button>
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="row">
                    <div className="col-lg-8">
                        <div className="card mb-8 rounded-4">
                            <div className="card-header p-7 bg-transparent">
                                <h4 className="fs-18 mb-0 font-weight-500">Info</h4>
                            </div>
                            <div className="card-body p-7">
                                <form className="form-border-1">
                                    <div className='row mb-8'>
                                        <div className="col-lg-6">
                                            <label htmlFor="product_title"
                                                className="mb-4 fs-13px ls-1 fw-bold text-uppercase">Name</label>
                                            <input type="text" placeholder="Type here" className="form-control" />
                                        </div>
                                        <div className="col-lg-6">
                                            <label htmlFor="product_title"
                                                className="mb-4 fs-13px ls-1 fw-bold text-uppercase">Phone</label>
                                            <input type="number" placeholder="Type here" className="form-control" />
                                        </div>
                                    </div>
                                    <div className="mb-8">
                                        <label htmlFor="product_title"
                                            className="mb-4 fs-13px ls-1 fw-bold text-uppercase">Email</label>
                                        <input type="email" placeholder="Type here" className="form-control" />
                                    </div>

                                    <div className="mb-8">
                                        <label className="mb-4 fs-13px ls-1 fw-bold text-uppercase">Address</label>
                                        <textarea placeholder="Type here" className="form-control"
                                            rows="2"></textarea>
                                    </div>
                                    <div className="row mb-8">
                                        <div className="col-lg-6">
                                            <label className="mb-4 fs-13px ls-1 fw-bold text-uppercase"
                                                htmlFor="currency">Status</label>
                                            <select className="form-select">
                                                <option>Active</option>
                                                <option>Deactive</option>
                                            </select>
                                        </div>
                                        <div className="col-lg-6">
                                            <label className="mb-4 fs-13px ls-1 fw-bold text-uppercase"
                                                htmlFor="currency">Role</label>
                                            <select className="form-select">
                                                <option>Customer</option>
                                                <option>Staff</option>
                                                <option>Admin</option>
                                            </select>
                                        </div>
                                    </div>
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
                                        <img src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/dashboard/upload.svg" width="102"
                                            className="d-block mx-auto" />
                                    </div>
                                    <input className="form-control" type="file" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default EditUser
