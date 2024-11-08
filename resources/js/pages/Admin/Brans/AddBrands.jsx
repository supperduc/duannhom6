import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function AddBrands() {
    const [input, setInput] = useState({
        name: "",       
        image: null,
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value, type, files } = e.target;
        if (type === "file") {
            setInput({ ...input, [name]: files[0] });
        } else {
            setInput({ ...input, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("name", input.name);
        if (input.image) {
            formData.append("image", input.image);
        }
        console.log(input);

        try {
            await axios.post("/api/brands/add", formData);
            navigate("/admin/brands");
        } catch (error) {
            console.error("Lỗi khi thêm sản phẩm:", error);
        }
    };

    return (
        <div className="add-brand-page">
            <h2>Add New Brand</h2>
            <form onSubmit={handleSubmit}>
            <div className="mb-8">
                                         <label
                                                    htmlFor="name"
                                                    className="mb-4 fs-13px ls-1 fw-bold text-uppercase"
                                                >
                                                    Product name
                                                </label>
                                                <input
                                                    type="text"
                                                    placeholder="Type here"
                                                    className="form-control"
                                                    id="name"
                                                    name="name"
                                                    value={input.name}
                                                    onChange={handleChange}
                                                />
                                            </div>
                <div className="col-lg-4">
                                <div className="card mb-8 rounded-4">
                                    <div className="card-header p-7 bg-transparent">
                                        <h4 className="fs-18px mb-0 font-weight-500">
                                            Media
                                        </h4>
                                    </div>
                                    <div className="card-body p-7">
                                        <div className="input-upload">
                                            <div className="mb-7">
                                                <img
                                                    src="../assets/images/dashboard/upload.svg"
                                                    width="102"
                                                    className="d-block mx-auto"
                                                    alt=""
                                                />
                                            </div>
                                            <input
                                                className="form-control"
                                                type="file"
                                                name="image"
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                <button onClick={handleSubmit} className="btn btn-primary"
                        >
                      ADD
                 </button>
            </form>
        </div>
    );
}

export default AddBrands;
