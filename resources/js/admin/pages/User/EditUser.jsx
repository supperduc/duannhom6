import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useParams } from "react-router-dom"

function EditUser() {
    const nav = useNavigate()
    const { id } = useParams()
    const [user, setUser] = useState({})

    useEffect(() => {
        (async () => {
            try {
                let { data } = await axios.get(`/api/users/${id}`)
                setUser(data)
            } catch (error) {
                console.log(error)
            }
        })()
    }, [])

    const handleChange = (event) => {
        setUser({...user, [event.target.name]: event.target.value})
    }

    const handleSubmit = async () => {
        console.log(user)
        try {
            await axios.put(`/api/users/${id}`, user);
            nav('/admin/user')
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <>
            <div className="row mb-9 align-items-center">
                <div className="row">
                    <div className="col-sm-6 mb-8 mb-sm-0">
                        <h2 className="fs-4 mb-0">Edit User {user.user_code}</h2>
                    </div>
                    <div className="col-sm-6 d-flex flex-wrap justify-content-sm-end">
                        <button className="btn btn-primary" onClick={handleSubmit}>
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
                                            <label htmlFor="name"
                                                className="mb-4 fs-13px ls-1 fw-bold text-uppercase">Name</label>
                                            <input id="name" name="name" onChange={handleChange} type="text" defaultValue={user.name} placeholder="Type here" className="form-control" />
                                        </div>
                                        <div className="col-lg-6">
                                            <label htmlFor="phone"
                                                className="mb-4 fs-13px ls-1 fw-bold text-uppercase">Phone</label>
                                            <input id="phone" name="phone" onChange={handleChange} type="text" defaultValue={user.phone} placeholder="Type here" className="form-control" />
                                        </div>
                                    </div>
                                    <div className="mb-8">
                                        <label htmlFor="email"
                                            className="mb-4 fs-13px ls-1 fw-bold text-uppercase">Email</label>
                                        <input id="email" name="email" onChange={handleChange} type="email" defaultValue={user.email} placeholder="Type here" className="form-control" />
                                    </div>

                                    <div className="mb-8">
                                        <label htmlFor="address" className="mb-4 fs-13px ls-1 fw-bold text-uppercase">Address</label>
                                        <textarea id="address" name="address" onChange={handleChange} defaultValue={user.address} placeholder="Type here" className="form-control"
                                            rows="2"></textarea>
                                    </div>
                                    <div className="row mb-8">
                                        <div className="col-lg-6">
                                            <label className="mb-4 fs-13px ls-1 fw-bold text-uppercase"
                                                htmlFor="status">Status</label>
                                            <select id="status" name="status" onChange={handleChange} value={user.status} className="form-select">
                                                <option value={'active'}>Active</option>
                                                <option value={'deactive'}>Deactive</option>
                                            </select>
                                        </div>
                                        <div className="col-lg-6">
                                            <label className="mb-4 fs-13px ls-1 fw-bold text-uppercase"
                                                htmlFor="role">Role</label>
                                            <select id="role" name="role" onChange={handleChange} value={user.role} className="form-select">
                                                <option value={'user'}>Customer</option>
                                                <option value={'employee'}>Staff</option>
                                                <option value={'admin'}>Admin</option>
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
