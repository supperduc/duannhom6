import { removeCompareProductAction } from "@/js/redux/compare/compareActions";
import { Image } from "antd";
import { Button, Result } from "antd";
import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const CompareProducts = () => {
  const nav = useNavigate();
  const dispatch = useDispatch();
  const compareIds = useSelector(state => state.compare.compareProducts);
  const [showError, setShowError] = useState(false);
  const [products, setProducts] = useState();

  const fetchProduct = async () => {
    try {
      const { data } = await axios.post('/api/products/ids', {
        ids: compareIds
      })
      setProducts(data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    if (compareIds.length === 0 || compareIds.length === 1) {
      setShowError(true);
    } else {
      setShowError(false);
      fetchProduct();
    }
  }, [compareIds]);

  return showError ? (
    <Result
      status="404"
      title="Không có sản phẩm trong danh sách so sánh"
      subTitle="Vui lòng thêm sản phẩm vào danh sách so sánh của bạn"
      extra={[
        <Button type="primary" onClick={() => nav('/')}>
          Về trang chủ
        </Button>
      ]}
    />
  ) : (
    <>
      <main id="content" className="wrapper layout-page">
        <section className="z-index-2 position-relative pb-2 mb-12">
          <div className="bg-body-secondary mb-3">
            <div className="container">
              <nav className="py-4 lh-30px" aria-label="breadcrumb">
                <ol className="breadcrumb justify-content-center py-1 mb-0">
                  <li className="breadcrumb-item"><a title="Home" href="https://templates.g5plus.net/glowing-bootstrap-5/index.html">Home</a></li>
                  <li className="breadcrumb-item active" aria-current="page">Compare</li>
                </ol>
              </nav>
            </div>
          </div>
        </section>
        <section className="container container-xxl pb-15 pb-lg-17">
          <div className="text-center">
            <h2 className="my-12">Compare</h2>
          </div>
          <div className="table-responsive-xl">
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th scope="col" className="text-center align-middle bg-body-tertiary p-5">
                    <span className="fs-6 text-body-emphasis fw-500">Products</span>
                  </th>
                  {products?.map(product => (
                    <th scope="col" className="pb-9" key={product.id}>
                      <p className="fs-18px text-center mt-4 mb-6 text-body-emphasis fw-semibold">{product.name}</p>
                      <a href="#" className="text-center d-block">
                        <Image src={`/storage/${product.image}`} className="lazy-image" alt="Priming Moisturize" style={{ objectFit: 'cover' }} width={150} height={150} />
                      </a>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="col" className="text-center align-middle bg-body-tertiary p-5">
                    <span className="fs-6 text-body-emphasis fw-500">Customer Rattings</span>
                  </th>
                  {products?.map(product => (
                    <th scope="col" className="px-6 px-lg-9 align-middle" key={product.id}>
                      <div className="d-flex align-items-center">
                        <span className="fw-semibold text-body-emphasis me-6 fs-15px">{product.average_rating}</span>
                        <ul className="list-inline mb-0 lh-0 flex-shrink-0">
                          <li className="list-inline-item fs-12px text-primary me-0"><i className="fas fa-star" /></li>
                          <li className="list-inline-item fs-12px text-primary me-0"><i className="fas fa-star" /></li>
                          <li className="list-inline-item fs-12px text-primary me-0"><i className="fas fa-star" /></li>
                          <li className="list-inline-item fs-12px text-primary me-0"><i className="fas fa-star" /></li>
                          <li className="list-inline-item fs-12px text-primary me-0"><i className="fas fa-star" /></li>
                        </ul>
                        <span className="ms-4 fs-14px ps-4 lh-1 text-body border-start me-4 pe-2 fw-500">{product.total_reviews} reviews</span>
                      </div>
                    </th>
                  ))}
                </tr>
                <tr>
                  <th scope="col" className="text-center align-middle bg-body-tertiary p-5">
                    <span className="fs-6 text-body-emphasis fw-500">Price</span>
                  </th>
                  {products?.map(product => (
                    <th scope="col" className="px-6 px-lg-9 align-middle" key={product.id}>
                      <span className="pe-3 fs-18px font-weight-bold text-body-emphasis">₫ {Number(product.price).toLocaleString()}</span>
                    </th>
                  ))}
                </tr>
                <tr>
                  <th scope="col" className="text-center align-middle bg-body-tertiary p-5">
                    <span className="fs-6 text-body-emphasis fw-500">Stock Status</span>
                  </th>
                  {products?.map(product => {
                    const totalStock = product.variants.reduce((acc, variant) => acc + variant.stock, 0);
                    return (
                      <th scope="col" className="px-6 px-lg-9 align-middle" key={product.id}>
                        <i className={`fas ${totalStock > 0 ? 'fa-check' : 'fa-times'} fs-12px px-2 py-1 rounded-circle ${totalStock > 0 ? 'bg-primary' : 'bg-danger'} text-white d-inline-flex align-items-center justify-content-center`} />
                        <span className="fs-15px fw-500 ms-3">{totalStock > 0 ? 'In stock' : 'Out of stock'}</span>
                      </th>
                    );
                  })}
                </tr>
                <tr>
                  <th scope="col" className="text-center align-middle bg-body-tertiary p-5">
                    <span className="fs-6 text-body-emphasis fw-500">Sold</span>
                  </th>
                  {products?.map(product => {
                    const totalSell = product.order_items.reduce((acc, item) => acc + item.quantity, 0);
                    return (
                      <th scope="col" className="px-6 px-lg-9 align-middle fs-15px fw-500" key={product.id}>{totalSell}</th>
                    );
                  })}
                </tr>
                <tr>
                  <th scope="col" className="bg-body-tertiary">
                  </th>
                  {products?.map(product => (
                    <th scope="col" className="px-6 text-center align-middle py-7" key={product.id}>
                      <a className="btn btn-dark btn-hover-bg-primary border-0 py-4 cursor-pointer" onClick={() => {
                        dispatch(removeCompareProductAction(product.id))
                      }}>Xóa</a>
                    </th>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>

    </>
  );
};

export default CompareProducts;