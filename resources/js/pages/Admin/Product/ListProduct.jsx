import { Popconfirm } from "antd";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function ListProduct() {
    const [products, setProducts] = useState([]); // tao state để lưu 

    useEffect(() => {
        // Gọi API  lấy danh sách sản phẩm
        fetch('/api/products') // URL  API
            .then(response => response.json())
            .then(data => setProducts(data)) // Luu sản phẩm vào state
            .catch(error => console.error('Lỗi khi lấy danh sách sản phẩm:', error));
    }, []);
    
    const navigate = useNavigate();

    const handleEdit = () => {
        navigate("/admin/product/add");
    };

    return (
        <div className="dashboard-page-content">
            <div className="row mb-9 align-items-center justify-content-between">
                <div className="col-md-6 mb-8 mb-md-0">
                    <h2 className="fs-4 mb-0">Product List</h2>
                    <p>Lorem ipsum dolor sit amet.</p>
                </div>
                <div className="col-md-6 d-flex flex-wrap justify-content-md-end">
                    <a
                        href="#"
                        className="btn btn-outline-primary btn-hover-bg-primary me-4"
                    >
                        Export
                    </a>
                    <a
                        href="#"
                        className="btn btn-outline-primary btn-hover-bg-primary me-4"
                    >
                        Import
                    </a>
                    <a href="#" className="btn btn-primary">
                        Create new
                    </a>
                </div>
            </div>

            <div className="card mb-4 rounded-4 p-7">
                <div className="card-header bg-transparent px-0 pt-0 pb-7">
                    <div className="row align-items-center justify-content-between">
                        <div className="col-md-4 col-12 mr-auto mb-md-0 mb-6">
                            <select className="form-select">
                                <option selected>All Categories</option>
                                <option>Women's Clothing</option>
                                <option>Men's Clothing</option>
                                <option>Cellphones</option>
                                <option>Computer & Office</option>
                                <option>Consumer Electronics</option>
                                <option>Jewelry & Accessories</option>
                            </select>
                        </div>
                        <div className="col-md-8">
                            <div className="row justify-content-end flex-nowrap d-flex">
                                <div className="col-lg-4 col-md-6 col-6">
                                    <input
                                        type="date"
                                        className="form-control bg-input border-0"
                                    />
                                </div>
                                <div className="col-lg-4 col-md-6 col-6">
                                    <select className="form-select">
                                        <option>Status</option>
                                        <option>All</option>
                                        <option>Paid</option>
                                        <option>Chargeback</option>
                                        <option>Refund</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card-body px-0 pt-7 pb-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle table-nowrap mb-0">
                            <tbody>
                                {products.map((product) => (
                                    <tr key={product.id}>
                                        <td className="text-center">
                                            <div className="form-check">
                                                <input
                                                    className="form-check-input rounded-0 ms-0"
                                                    type="checkbox"
                                                    id={`transactionCheck-${product.id}`} // Đảm bảo id duy nhất
                                                />
                                                <label
                                                    className="form-check-label"
                                                    htmlFor={`transactionCheck-${product.id}`}
                                                ></label>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="d-flex align-items-center flex-nowrap">
                                                <a href="#">
                                                    <img
                                                        src={product.image} // Sử dụng hình ảnh từ API
                                                        alt={product.name}
                                                        className="lazy-image"
                                                        width="60"
                                                        height="80"
                                                    />
                                                </a>
                                                <Link to={`/admin/product/${product.id}`} className="ms-6">
                                                    <p className="fw-semibold text-body-emphasis mb-0">
                                                        {product.name} {/* Sử dụng tên sản phẩm từ API */}
                                                    </p>
                                                </Link>
                                            </div>
                                        </td>
                                        <td>{product.price.toLocaleString('vi-VN')}₫</td>
                                        <td>
                                            <span className={`badge rounded-lg rounded-pill alert py-3 px-4 mb-0 ${
                                                product.isActive ? 'alert-success' : 'alert-danger'
                                            }`}>
                                                {product.isActive ? 'Active' : 'Inactive'} {/* Thay đổi trạng thái */}
                                            </span>
                                        </td>
                                        <td>{new Date(product.createdAt).toLocaleDateString('vi-VN')}</td> {/* Hiển thị ngày tạo */}
                                        <td className="text-center">
                                            <div className="d-flex flex-nowrap justify-content-center">
                                                <button
                                                    onClick={() => handleEdit(product.id)} // Chuyển đến trang chỉnh sửa sản phẩm
                                                    className="btn btn-primary py-4 px-5 btn-xs fs-13px me-4"
                                                >
                                                    <i className="fa-solid fa-pen me-2"></i>{" "}
                                                    Edit
                                                </button>
                                                <Popconfirm
                                                    title="Delete the task"
                                                    description="Are you sure to delete this task?"
                                                    onConfirm={() => console.log('delete', product.id)} // Xóa sản phẩm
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
            <nav aria-label="Page navigation example" className="mt-6 mb-4">
                <ul className="pagination justify-content-start">
                    <li className="page-item active mx-3">
                        <a className="page-link" href="#">
                            01
                        </a>
                    </li>
                    <li className="page-item mx-3">
                        <a className="page-link" href="#">
                            02
                        </a>
                    </li>
                    <li className="page-item mx-3">
                        <a className="page-link" href="#">
                            03
                        </a>
                    </li>
                    <li className="page-item mx-3">
                        <a className="page-link dot" href="#">
                            ...
                        </a>
                    </li>
                    <li className="page-item mx-3">
                        <a className="page-link" href="#">
                            16
                        </a>
                    </li>
                    <li className="page-item mx-3">
                        <a className="page-link" href="#">
                            <i className="far fa-chevron-right"></i>
                        </a>
                    </li>
                </ul>
            </nav>
        </div>
    );
}

export default ListProduct;
