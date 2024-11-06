import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function EditCate() {
    const {id} = useParams()
    const [input, setInput] = useState({})

    const fetchCateDetail = async () => {

    }

    useEffect(() => {
        fetchCateDetail()
    }, [])
    
    return (
        <>
            <div className="row mb-9 align-items-center">
                <div>
                    <div className="row">
                        <div className="col-sm-6 mb-8 mb-sm-0 d-flex align-items-center">
                            <h2 className="fs-4 mb-0">Edit Category</h2>
                        </div>
                        <div className="col-sm-6 d-flex flex-wrap justify-content-sm-end">
                            <button onClick={() => console.log(input)} className="btn btn-primary">
                                Update
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="card mb-8 rounded-4">
                <div className="card-body p-7">
                    <form className="form-border-1">
                        <div className="mb-8">
                            <label htmlFor="product_title" className="mb-4 fs-13px ls-1 fw-bold text-uppercase">Category
                                title</label>
                            <input onChange={(event) => setInput(pre => {
                                return {...pre, [event.target.name]: event.target.value}
                            })} type="text" placeholder="Type here" className="form-control" name="name" />
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default EditCate
