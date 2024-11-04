import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function AddCate() {
    const nav = useNavigate()
    const [input, setInput] = useState({})
    
    return (
        <>
            <div className="row mb-9 align-items-center">
                <div>
                    <div className="row">
                        <div className="col-sm-6 mb-8 mb-sm-0 d-flex align-items-center">
                            <h2 className="fs-4 mb-0">Add New Category</h2>
                        </div>
                        <div className="col-sm-6 d-flex flex-wrap justify-content-sm-end">
                            <button onClick={async () => {
                                try {
                                    await axios.post('/api/category', input);
                                    nav('/admin/category')
                                } catch (error) {
                                    console.log(error)
                                }
                            }} className="btn btn-primary">
                                Publish
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="card mb-8 rounded-4">
                <div className="card-body p-7">
                    <form className="form-border-1 d-flex justify-content-between gap-10">
                        <div className="mb-8 w-50">
                            <label htmlFor="product_title" className="mb-4 fs-13px ls-1 fw-bold text-uppercase">Category
                                title</label>
                            <input onChange={(event) => setInput(pre => {
                                return {...pre, [event.target.name]: event.target.value}
                            })} type="text" placeholder="Type here" className="form-control" name="name" />
                        </div>
                        <div className="mb-8 w-50">
                            <label htmlFor="product_title" className="mb-4 fs-13px ls-1 fw-bold text-uppercase">Category
                                slug</label>
                            <input onChange={(event) => setInput(pre => {
                                return {...pre, [event.target.name]: event.target.value}
                            })} type="text" placeholder="Type here" className="form-control" name="slug" />
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default AddCate
