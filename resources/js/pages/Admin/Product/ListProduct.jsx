import { Popconfirm } from "antd";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const { VITE_BASE_URL } = import.meta.env;

function ListProduct() {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);

    const fetchProducts = () => {
        fetch("/api/products")
            .then((response) => response.json())
            .then((data) => setProducts(data))
            .catch((error) =>
                console.error("Lỗi khi lấy danh sách sản phẩm:", error)
            );
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleEdit = (id) => {
        navigate(`/admin/product/${id}`);
    };

    const handleDelete = (id) => {
        axios
            .delete(`/api/products/delete/${id}`)
            .then((response) => {
                // Handle successful deletion, e.g., update the product list
                setProducts(products.filter((product) => product.id !== id));
            })
            .catch((error) => {
                console.error(
                    "Error deleting product:",
                    error.response ? error.response.data : error.message
                );
                alert(
                    "Error deleting product: " +
                        (error.response
                            ? error.response.data.error
                            : error.message)
                );
            });
    };
    const handleAddProduct = () => {
        navigate("/admin/product/add");
    };

    return (
        <div className="dashboard-page-content">
            <div className="row mb-4 align-items-center justify-content-between">
                <div className="col-md-6">
                    <h2 className="fs-4 mb-0">Product List</h2>
                </div>
                <div className="col-md-6 d-flex justify-content-md-end">
                    <button
                        className="btn btn-primary"
                        onClick={handleAddProduct}
                    >
                        Create new
                    </button>
                </div>
            </div>

            <div className="card mb-4 rounded-4 p-4">
                <div className="table-responsive">
                    <table className="table table-hover align-middle table-nowrap mb-0">
                        <thead className="table-light">
                            <tr>
                                <th className="text-center" scope="col">
                                    ID
                                </th>
                                <th className="text-center" scope="col">
                                    Image
                                </th>
                                <th scope="col">Name</th>
                                <th scope="col">Price</th>
                                <th scope="col">Status</th>
                                <th className="text-center" scope="col">
                                    Action
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((product) => (
                                <tr key={product.id}>
                                    <td className="text-center">
                                        {product.product_code}
                                    </td>
                                    <td className="text-center">
                                        <img
                                            src={`${VITE_BASE_URL}/../storage/${product.image}`}
                                            alt={product.name}
                                            className=""
                                            width="60"
                                            height="80"
                                        />
                                    </td>
                                    <td style={{ width: "20%" }}>
                                        <span
                                            role="button"
                                            onClick={() =>
                                                navigate(
                                                    `/admin/product/detail/${product.id}`
                                                )
                                            }
                                            className="fw-semibold text-body mb-0 ms-3"
                                        >
                                            {product.name}
                                        </span>
                                    </td>
                                    <td>
                                        <span className="text-muted">
                                            {Number(
                                                product?.price
                                            ).toLocaleString()}
                                            ₫
                                        </span>
                                    </td>
                                    <td>
                                        <section
                                            className={`badge rounded-pill px-3 py-2 ${
                                                product.status === true
                                                    ? "bg-success text-light"
                                                    : "bg-danger text-light"
                                            }`}
                                        >
                                            {product.status === true
                                                ? "Active"
                                                : "deactive"}
                                        </section>
                                    </td>
                                    <td className="text-center">
                                        <div className="d-flex justify-content-center gap-2">
                                            <button
                                                onClick={() =>
                                                    handleEdit(product.id)
                                                }
                                                className="btn btn-sm btn-primary"
                                            >
                                                <i className="fa-solid fa-pen me-1"></i>
                                                Edit
                                            </button>
                                            <Popconfirm
                                                title="Delete the product"
                                                description="Are you sure to delete this product?"
                                                onConfirm={() =>
                                                    handleDelete(product.id)
                                                }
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
    );
}

export default ListProduct;
