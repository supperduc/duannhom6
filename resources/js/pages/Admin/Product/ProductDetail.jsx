import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ListVariant from '../Variant/ListVariant';

const ProductDetail = () => {
    const nav = useNavigate(0)
    const { productId } = useParams(); // Lấy productId từ URL
    const [product, setProduct] = useState(null); // State để lưu chi tiết sản phẩm

    const fetchProductDetail = async () => {
        let { data } = await axios.get(`/api/products/details/${productId}`)
        setProduct(data)
    }

    useEffect(() => {
        fetchProductDetail()
    }, []);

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
            <ListVariant productId={productId}/>
        </>
    );
};

export default ProductDetail;