import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function EditProduct() {
    const { id } = useParams();
    const [input, setInput] = useState({
        name: "",
        description: "",
        price: "",
        image: null,
    });
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await axios.get(
                    `/api/products/update-product/${id}`
                );
                setInput({
                    name: response.data.name,
                    description: response.data.description,
                    price: response.data.price,
                    image: null,
                });
            } catch (error) {
                console.error("Error fetching product data:", error);
            }
        };
        fetchProduct();
    }, [id]);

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
        formData.append("description", input.description);
        formData.append("price", input.price);
        if (input.image) {
            formData.append("image", input.image);
        }

        try {
            await axios.put(`/api/products/update-product/${id}`, formData);
            navigate("/admin/product");
        } catch (error) {
            console.error("Error updating product:", error);
        }
    };

    return (
        <div className="dashboard-page-content">
            <div className="row mb-9 align-items-center">
                <div className="col-xxl-9">
                    <div className="row">
                        <div className="col-sm-6 mb-8 mb-sm-0">
                            <h2 className="fs-4 mb-0">Edit Product</h2>
                        </div>
                        <div className="col-sm-6 d-flex flex-wrap justify-content-sm-end">
                            <button
                                onClick={handleSubmit}
                                className="btn btn-primary"
                            >
                                Update
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-xxl-9">
                    <div className="row">
                        <div className="col-lg-8">
                            <div className="card mb-8 rounded-4">
                                <div className="card-header p-7 bg-transparent">
                                    <h4 className="fs-18 mb-0 font-weight-500">
                                        Basic
                                    </h4>
                                </div>
                                <div className="card-body p-7">
                                    <form
                                        className="form-border-1"
                                        onSubmit={handleSubmit}
                                    >
                                        <div className="mb-8">
                                            <label
                                                htmlFor="name"
                                                className="mb-4 fs-13px ls-1 fw-bold text-uppercase"
                                            >
                                                Product Name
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
                                        <div className="mb-8">
                                            <label className="mb-4 fs-13px ls-1 fw-bold text-uppercase">
                                                Full Description
                                            </label>
                                            <textarea
                                                placeholder="Type here"
                                                className="form-control"
                                                rows="4"
                                                name="description"
                                                value={input.description}
                                                onChange={handleChange}
                                            ></textarea>
                                        </div>
                                        <div className="row">
                                            <div className="col-lg-4">
                                                <div className="mb-8">
                                                    <label
                                                        className="mb-4 fs-13px ls-1 fw-bold text-uppercase"
                                                        htmlFor="promotional-price"
                                                    >
                                                        Price
                                                    </label>
                                                    <input
                                                        placeholder="$"
                                                        type="text"
                                                        className="form-control"
                                                        id="promotional-price"
                                                        name="price"
                                                        value={input.price}
                                                        onChange={handleChange}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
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
                    </div>
                </div>
            </div>
        </div>
    );
}

export default EditProduct;
