import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

const ProductDetail = () => {
    const { productId } = useParams(); // Lấy productId từ URL
    const [product, setProduct] = useState(null); // State để lưu chi tiết sản phẩm

    const fetchProductDetail = async () => {
        let {data} = await axios.get(`/api/products/details/${productId}`)
        setProduct(data)
    }

    useEffect(() => {
        fetchProductDetail()
    }, []);

    // dũ lieu chưa được tải
    if (!product) return <p>Đang tải dữ liệu...</p>;

    //  chọn kích cỡ
    const handleSizeSelect = (size) => setSelectedSize(size);

    //  lý chọn màu sắc
    const handleColorSelect = (color) => setSelectedColor(color);

    return (
        <>
            <div className="row mb-9 align-items-center justify-content-between">
                <div className="col-sm-6 mb-8 mb-sm-0">
                    <h2 className="fs-4 mb-0">Variant</h2>
                </div>
                <div className="col-sm-6 d-flex flex-wrap justify-content-sm-end">
                    <button onClick={() => nav('add')} className="btn btn-primary">
                        <span className="d-inline-block ml-1">Create new</span>
                    </button>
                </div>
            </div>
            <div className="card mb-4 rounded-4 p-7">
                <div className="card-body px-0 pt-7 pb-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle table-nowrap mb-0 table-borderless">
                            <thead className="table-light">
                                <tr>
                                    <th className="align-middle" scope="col">Name
                                    </th>
                                    <th className="align-middle" scope="col">Percent Price
                                    </th>
                                    <th className="align-middle" scope="col">Stock
                                    </th>
                                    <th className="align-middle" scope="col">Color
                                    </th>
                                    <th className="align-middle" scope="col">Size
                                    </th>
                                    <th className="align-middle text-center" scope="col">Action
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ProductDetail;