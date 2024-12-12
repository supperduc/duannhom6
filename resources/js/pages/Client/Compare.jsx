import { Button, Result } from "antd";
import axios from "axios";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const CompareProducts = () => {
  const nav = useNavigate();
  const compareIds = useSelector(state => state.compare.compareProducts);
  const [showError, setShowError] = useState(false);
  const [products, setProducts] = useState();

  const fetchProduct = async () => {
    try {
      const { data } = await axios.post('/api/products/bulk', {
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
      status="error"
      title="Lỗi"
      subTitle="Sản phẩm trong mục so sánh của bạn đang quá ít, vui lòng thêm các sản phẩm khác để so sánh!"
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
                  <th scope="col" className="pb-9">
                    <p className="fs-18px text-center mt-4 mb-6 text-body-emphasis fw-semibold">Priming Moisturize</p>
                    <a href="#" className="text-center d-block">
                      <img src="#" data-src="../assets/images/products/product-01-210x280.jpg" className="lazy-image" alt="Priming Moisturize" style={{ maxWidth: 210 }} width={210} height={280} />
                    </a>
                  </th>
                  <th scope="col" className="pb-9">
                    <p className="fs-18px text-center mt-4 mb-6 text-body-emphasis fw-semibold">Priming Moisturizer Rich</p>
                    <a href="#" className="text-center d-block">
                      <img src="#" data-src="../assets/images/products/product-03-210x280.jpg" className="lazy-image" alt="Priming Moisturize" style={{ maxWidth: 210 }} width={210} height={280} />
                    </a>
                  </th>
                  <th scope="col" className="pb-9">
                    <p className="fs-18px text-center mt-4 mb-6 text-body-emphasis fw-semibold">Priming Moisturizer Balance</p>
                    <a href="#" className="text-center d-block">
                      <img src="#" data-src="../assets/images/products/product-10-210x280.jpg" className="lazy-image" alt="Priming Moisturize" style={{ maxWidth: 210 }} width={210} height={280} />
                    </a>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="col" className="text-center align-middle bg-body-tertiary p-5">
                    <span className="fs-6 text-body-emphasis fw-500">Customer Rattings</span>
                  </th>
                  <th scope="col" className="px-6 px-lg-9 align-middle">
                    <div className="d-flex align-items-center">
                      <span className="fw-semibold text-body-emphasis me-6 fs-15px">4.86</span>
                      <ul className="list-inline mb-0 lh-0 flex-shrink-0">
                        <li className="list-inline-item fs-12px text-primary me-0"><i className="fas fa-star" /></li>
                        <li className="list-inline-item fs-12px text-primary me-0"><i className="fas fa-star" /></li>
                        <li className="list-inline-item fs-12px text-primary me-0"><i className="fas fa-star" /></li>
                        <li className="list-inline-item fs-12px text-primary me-0"><i className="fas fa-star" /></li>
                        <li className="list-inline-item fs-12px text-primary me-0"><i className="fas fa-star" /></li>
                      </ul>
                      <span className="ms-4 fs-14px ps-4 lh-1 text-body border-start me-4 pe-2 fw-500">2947 reviews</span>
                    </div>
                  </th>
                  <th scope="col" className="px-6 px-lg-9 align-middle">
                    <div className="d-flex align-items-center">
                      <span className="fw-semibold text-body-emphasis me-6 fs-15px">4.75</span>
                      <ul className="list-inline mb-0 lh-0 flex-shrink-0">
                        <li className="list-inline-item fs-12px text-primary me-0"><i className="fas fa-star" /></li>
                        <li className="list-inline-item fs-12px text-primary me-0"><i className="fas fa-star" /></li>
                        <li className="list-inline-item fs-12px text-primary me-0"><i className="fas fa-star" /></li>
                        <li className="list-inline-item fs-12px text-primary me-0"><i className="fas fa-star" /></li>
                        <li className="list-inline-item fs-12px text-primary me-0"><i className="fas fa-star" /></li>
                      </ul>
                      <span className="ms-4 fs-14px ps-4 lh-1 text-body border-start me-4 pe-2 fw-500">47 reviews</span>
                    </div>
                  </th>
                  <th scope="col" className="px-6 px-lg-9 align-middle">
                    <div className="d-flex align-items-center">
                      <span className="fw-semibold text-body-emphasis me-6 fs-15px">4.91</span>
                      <ul className="list-inline mb-0 lh-0 flex-shrink-0">
                        <li className="list-inline-item fs-12px text-primary me-0"><i className="fas fa-star" /></li>
                        <li className="list-inline-item fs-12px text-primary me-0"><i className="fas fa-star" /></li>
                        <li className="list-inline-item fs-12px text-primary me-0"><i className="fas fa-star" /></li>
                        <li className="list-inline-item fs-12px text-primary me-0"><i className="fas fa-star" /></li>
                        <li className="list-inline-item fs-12px text-primary me-0"><i className="fas fa-star" /></li>
                      </ul>
                      <span className="ms-4 fs-14px ps-4 lh-1 text-body border-start me-4 pe-2 fw-500">296 reviews</span>
                    </div>
                  </th>
                </tr>
                <tr>
                  <th scope="col" className="text-center align-middle bg-body-tertiary p-5">
                    <span className="fs-6 text-body-emphasis fw-500">Price</span>
                  </th>
                  <th scope="col" className="px-6 px-lg-9 align-middle">
                    <span className="pe-3 fs-18px font-weight-bold text-body-emphasis">$29.00</span>
                    <span className="fs-15px fw-500 text-decoration-line-through text-body ">$39.00</span>
                    <span className="badge bg-primary ms-4 fs-6">-20%</span>
                  </th>
                  <th scope="col" className="px-6 px-lg-9 align-middle">
                    <span className="pe-3 fs-18px font-weight-bold text-body-emphasis">$24.00</span>
                    <span className="fs-15px fw-500 text-decoration-line-through text-body ">$39.00</span>
                    <span className="badge bg-primary ms-4 fs-6">-25%</span>
                  </th>
                  <th scope="col" className="px-6 px-lg-9 align-middle">
                    <span className="pe-3 fs-18px font-weight-bold text-body-emphasis">$27.00</span>
                  </th>
                </tr>
                <tr>
                  <th scope="col" className="text-center align-middle bg-body-tertiary p-5">
                    <span className="fs-6 text-body-emphasis fw-500">Stock Status</span>
                  </th>
                  <th scope="col" className="px-6 px-lg-9 align-middle">
                    <i className="fas fa-check fs-12px px-2 py-1 rounded-circle bg-primary text-white d-inline-flex align-items-center justify-content-center" />
                    <span className="fs-15px fw-500 ms-3">In stock</span>
                  </th>
                  <th scope="col" className="px-6 px-lg-9 align-middle">
                    <i className="fas fa-check fs-12px px-2 py-1 rounded-circle bg-primary text-white d-inline-flex align-items-center justify-content-center" />
                    <span className="fs-15px fw-500 ms-3">In stock</span>
                  </th>
                  <th scope="col" className="px-6 px-lg-9 align-middle">
                    <i className="fas fa-check fs-12px px-2 py-1 rounded-circle bg-primary text-white d-inline-flex align-items-center justify-content-center" />
                    <span className="fs-15px fw-500 ms-3">In stock</span>
                  </th>
                </tr>
                <tr>
                  <th scope="col" className="text-center align-middle bg-body-tertiary p-5">
                    <span className="fs-6 text-body-emphasis fw-500">Shipping</span>
                  </th>
                  <th scope="col" className="px-6 px-lg-9 align-middle fs-15px fw-500">Free shipping</th>
                  <th scope="col" className="px-6 px-lg-9 align-middle fs-15px fw-500">Free shipping</th>
                  <th scope="col" className="px-6 px-lg-9 align-middle fs-15px fw-500">Free shipping</th>
                </tr>
                <tr>
                  <th scope="col" className="text-center align-middle bg-body-tertiary p-5">
                    <span className="fs-6 text-body-emphasis fw-500">Sold</span>
                  </th>
                  <th scope="col" className="px-6 px-lg-9 align-middle fs-15px fw-500">12546</th>
                  <th scope="col" className="px-6 px-lg-9 align-middle fs-15px fw-500">3489</th>
                  <th scope="col" className="px-6 px-lg-9 align-middle fs-15px fw-500">2643</th>
                </tr>
                <tr>
                  <th scope="col" className="bg-body-tertiary">
                  </th>
                  <th scope="col" className="px-6 text-center align-middle py-7">
                    <a href="#" className="btn btn-dark btn-hover-bg-primary border-0 py-4">Add To Cart</a>
                  </th>
                  <th scope="col" className="px-6 text-center align-middle py-7">
                    <a href="#" className="btn btn-dark btn-hover-bg-primary border-0 py-4">Add To Cart</a>
                  </th>
                  <th scope="col" className="px-6 text-center align-middle py-7">
                    <a href="#" className="btn btn-dark btn-hover-bg-primary border-0 py-4">Add To Cart</a>
                  </th>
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