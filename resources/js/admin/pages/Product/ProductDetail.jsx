import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

const ProductDetail = () => {
    const { productId } = useParams(); // Lấy productId từ URL
    const [product, setProduct] = useState(null); // State để lưu chi tiết sản phẩm
    const [selectedSize, setSelectedSize] = useState(null);
    const [selectedColor, setSelectedColor] = useState(null);

    useEffect(() => {
        // Giả lập gọi API để lấy chi tiết sản phẩm theo productId
        fetch(`/api/products/${productId}`)
            .then(response => response.json())
            .then(data =>console.log(data)) // Lưu chi tiết sản phẩm vào state
            .catch(error => console.error('Lỗi khi lấy chi tiết sản phẩm:', error));
    }, [productId]);

    // dũ lieu chưa được tải
    if (!product) return <p>Đang tải dữ liệu...</p>;

    //  chọn kích cỡ
    const handleSizeSelect = (size) => setSelectedSize(size);

    //  lý chọn màu sắc
    const handleColorSelect = (color) => setSelectedColor(color);

    return (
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
                            {product.sizes.map((size) => (
                                <button
                                    key={size}
                                    onClick={() => handleSizeSelect(size)}
                                    className={`border px-4 py-2 rounded ${
                                        selectedSize === size ? 'bg-blue-500 text-white' : 'border-gray-400 hover:bg-gray-200'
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
                            {product.colors.map((color) => (
                                <button
                                    key={color}
                                    onClick={() => handleColorSelect(color)}
                                    className={`border px-4 py-2 rounded ${
                                        selectedColor === color ? 'bg-blue-500 text-white' : 'border-gray-400 hover:bg-gray-200'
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
    );
};

export default ProductDetail;