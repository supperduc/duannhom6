import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

const ProductDetail = () => {
    const { productId } = useParams(); // Lấy productId từ URL
    const [product, setProduct] = useState(null); // State để lưu chi tiết sản phẩm
    const [selectedSize, setSelectedSize] = useState(null);
    const [selectedColor, setSelectedColor] = useState(null);

    useEffect(() => {
        // sản phẩm theo productId
        fetch(`/api/products/details-products/${productId}`)
            .then(response => response.json())
            .then(data => setProduct(data)) // Lưu chi tiết sản phẩm vào state
            .catch(error => console.error('Lỗi khi lấy chi tiết sản phẩm:', error));
    }, []);

    // dũ lieu chưa được tải
    if (!product) return <p>Đang tải dữ liệu...</p>;

    //  chọn kích cỡ
    const handleSizeSelect = (size) => setSelectedSize(size);

    //  lý chọn màu sắc
    const handleColorSelect = (color) => setSelectedColor(color);

    return (
        <>
            <div className="product-detail container mx-auto p-4">
                <div className="flex flex-wrap">
                    <div className="w-full md:w-1/2 p-4">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-auto object-cover rounded-lg shadow-lg"
                        />
                    </div>
                    <div className="w-full md:w-1/2 p-4">
                        <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
                        <p className="text-xl font-semibold text-gray-600 mb-2">
                            Giá: {product.price.toLocaleString('vi-VN')}₫
                        </p>
                        <p className="text-gray-700 mb-6">{product.description}</p>

                        {/* Kích cỡ */}
                        <div className="mb-4">
                            <label className="font-semibold">Chọn kích cỡ:</label>
                            <div className="flex space-x-2 mt-2">
                                {product.sizes && product.sizes.map((size) => (
                                    <button
                                        key={size}
                                        onClick={() => handleSizeSelect(size)}
                                        className={`border px-4 py-2 rounded ${selectedSize === size ? 'bg-blue-500 text-white' : 'border-gray-400 hover:bg-gray-200'
                                            } focus:outline-none`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Màu sắc */}
                        <div className="mb-4">
                            <label className="font-semibold">Chọn màu sắc:</label>
                            <div className="flex space-x-2 mt-2">
                                {product.colors && product.colors.map((color) => (
                                    <button
                                        key={color}
                                        onClick={() => handleColorSelect(color)}
                                        className={`border px-4 py-2 rounded ${selectedColor === color ? 'bg-blue-500 text-white' : 'border-gray-400 hover:bg-gray-200'
                                            } focus:outline-none`}
                                    >
                                        {color}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="my-4">
                            <p>Kích cỡ đã chọn: <strong>{selectedSize || "Chưa chọn"}</strong></p>
                            <p>Màu sắc đã chọn: <strong>{selectedColor || "Chưa chọn"}</strong></p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="row mb-9 align-items-center justify-content-between" style={{ marginTop: '50px' }}>
                <div className="col-md-6 mb-8 mb-md-0">
                    <h2 className="fs-4 mb-0">Product Variant</h2>
                </div>
                <div className="col-md-6 d-flex flex-wrap justify-content-md-end">
                    <a href="#" className="btn btn-primary">
                        Create new variant
                    </a>
                </div>
            </div>
            <div className="card-body px-0 pt-7 pb-0">
                <div className="table-responsive">
                    <table className="table table-hover align-middle table-nowrap mb-0">
                        <thead className="table-light">
                            <tr>
                                <th className="align-middle" scope="col">
                                </th>
                                <th className="align-middle" scope="col">Color
                                </th>
                                <th className="align-middle" scope="col">Size
                                </th>
                                <th className="align-middle" scope="col">Stock
                                </th>
                                <th className="align-middle" scope="col">Price
                                </th>
                                <th className="align-middle text-center" scope="col">Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="text-center">
                                    <div className="form-check">
                                        <input className="form-check-input rounded-0 ms-0" type="checkbox"
                                            id="transactionCheck-0" />
                                        <label className="form-check-label"
                                            htmlFor="transactionCheck-0"></label>
                                    </div>
                                </td>
                                <td>
                                    <div className="d-flex align-items-center flex-nowrap">
                                        <a href="../shop/product-details-v1.html"
                                            title="Flowers cotton dress">
                                            <img src="#"
                                                data-src="../assets/images/products/product-03-75x100.jpg"
                                                alt="Flowers cotton dress" className="lazy-image" width="60"
                                                height="80" />
                                        </a>
                                        <a href="../shop/product-details-v1.html"
                                            title="Flowers cotton dress" className="ms-6">
                                            <p className="fw-semibold text-body-emphasis mb-0">Yellow</p>
                                        </a>
                                    </div>
                                </td>
                                <td>29</td>
                                <td>10</td>
                                <td>100$</td>
                                <td className="text-center">
                                    <div className="d-flex flex-nowrap justify-content-center">
                                        <a href="add-product-1.html"
                                            className="btn btn-primary py-4 px-5 btn-xs fs-13px me-4"><i
                                                className="fa-solid fa-pen me-2"></i> Edit</a>
                                        <a href="#"
                                            className="btn btn-outline-primary btn-hover-bg-danger btn-hover-border-danger btn-hover-text-light py-4 px-5 fs-13px btn-xs me-4"><i
                                                className="fa-solid fa-trash me-2"></i> Delete</a>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td className="text-center">
                                    <div className="form-check">
                                        <input className="form-check-input rounded-0 ms-0" type="checkbox"
                                            id="transactionCheck-0" />
                                        <label className="form-check-label"
                                            htmlFor="transactionCheck-0"></label>
                                    </div>
                                </td>
                                <td>
                                    <div className="d-flex align-items-center flex-nowrap">
                                        <a href="../shop/product-details-v1.html"
                                            title="Flowers cotton dress">
                                            <img src="#"
                                                data-src="../assets/images/products/product-03-75x100.jpg"
                                                alt="Flowers cotton dress" className="lazy-image" width="60"
                                                height="80" />
                                        </a>
                                        <a href="../shop/product-details-v1.html"
                                            title="Flowers cotton dress" className="ms-6">
                                            <p className="fw-semibold text-body-emphasis mb-0">Yellow</p>
                                        </a>
                                    </div>
                                </td>
                                <td>29</td>
                                <td>10</td>
                                <td>100$</td>
                                <td className="text-center">
                                    <div className="d-flex flex-nowrap justify-content-center">
                                        <a href="add-product-1.html"
                                            className="btn btn-primary py-4 px-5 btn-xs fs-13px me-4"><i
                                                className="fa-solid fa-pen me-2"></i> Edit</a>
                                        <a href="#"
                                            className="btn btn-outline-primary btn-hover-bg-danger btn-hover-border-danger btn-hover-text-light py-4 px-5 fs-13px btn-xs me-4"><i
                                                className="fa-solid fa-trash me-2"></i> Delete</a>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td className="text-center">
                                    <div className="form-check">
                                        <input className="form-check-input rounded-0 ms-0" type="checkbox"
                                            id="transactionCheck-0" />
                                        <label className="form-check-label"
                                            htmlFor="transactionCheck-0"></label>
                                    </div>
                                </td>
                                <td>
                                    <div className="d-flex align-items-center flex-nowrap">
                                        <a href="../shop/product-details-v1.html"
                                            title="Flowers cotton dress">
                                            <img src="#"
                                                data-src="../assets/images/products/product-03-75x100.jpg"
                                                alt="Flowers cotton dress" className="lazy-image" width="60"
                                                height="80" />
                                        </a>
                                        <a href="../shop/product-details-v1.html"
                                            title="Flowers cotton dress" className="ms-6">
                                            <p className="fw-semibold text-body-emphasis mb-0">Yellow</p>
                                        </a>
                                    </div>
                                </td>
                                <td>29</td>
                                <td>10</td>
                                <td>100$</td>
                                <td className="text-center">
                                    <div className="d-flex flex-nowrap justify-content-center">
                                        <a href="add-product-1.html"
                                            className="btn btn-primary py-4 px-5 btn-xs fs-13px me-4"><i
                                                className="fa-solid fa-pen me-2"></i> Edit</a>
                                        <a href="#"
                                            className="btn btn-outline-primary btn-hover-bg-danger btn-hover-border-danger btn-hover-text-light py-4 px-5 fs-13px btn-xs me-4"><i
                                                className="fa-solid fa-trash me-2"></i> Delete</a>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
};

export default ProductDetail;