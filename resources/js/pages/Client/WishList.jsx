import { Button, Result } from 'antd';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

function WishList() {
  const nav = useNavigate();
  const userInfo = useSelector(state => state.user.user)
  const [wishList, setWistList] = useState();

  const fetchWishList = async () => {
    try {
      const { data } = await axios.get(`/api/favourites?user_id=${userInfo.id}`)
      setWistList(data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchWishList()
  }, [])

  return (
    <>
      {wishList && wishList.length > 0 ? (
        <main id="content" className="wrapper layout-page">
          <section className="z-index-2 position-relative pb-2 mb-12">
            <div className="bg-body-secondary mb-3">
              <div className="container">
                <nav className="py-4 lh-30px" aria-label="breadcrumb">
                  <ol className="breadcrumb justify-content-center py-1 mb-0">
                    <li className="breadcrumb-item"><a title="Home" href="https://templates.g5plus.net/glowing-bootstrap-5/index.html">Home</a></li>
                    <li className="breadcrumb-item active" aria-current="page">Wishlist</li>
                  </ol>
                </nav>
              </div>
            </div>
          </section>
          <section className="container container-xxl mb-13 mb-lg-15">
            <div className="text-center">
              <h2 className="mb-13">Wishlist</h2>
            </div>
            <form className="table-responsive-md">
              <table className="table" style={{ minWidth: 710 }}>
                <tbody>
                  <tr className="border">
                    <th scope="row" className=" ps-xl-10 py-6 d-flex align-items-center border-0">
                      <a href="#" className=" d-block text-muted fw-lighter"><i className="fas fa-times" /></a>
                      <div className="d-flex align-items-center">
                        <div className="ms-6 me-7">
                          <img src="#" data-src="../assets/images/products/product-03-75x100.jpg" className="img-fluid lazy-image" height={100} width={75} />
                        </div>
                        <div>
                          <p className=" text-body-emphasis fw-semibold mb-5">Natural Coconut Cleansing Oil</p>
                          <p className="fw-bold fs-14px mb-4 text-body-emphasis">
                            <span className=" fw-normal fs-13px text-decoration-line-through text-secondary pe-3">$39.00</span>
                            <span>$29.00</span>
                          </p>
                          <p className=" mb-0 text-secondary fw-normal">August 14, 2021</p>
                        </div>
                      </div>
                    </th>
                    <td className=" align-middle text-end pe-10">
                      <span className="me-6">In stock</span>
                      <a href="#" className="btn fs-15px px-9 lh-sm btn-outline-dark">Add To Cart</a>
                    </td>
                  </tr>
                  <tr className="border">
                    <th scope="row" className=" ps-xl-10 py-6 d-flex align-items-center border-0">
                      <a href="#" className=" d-block text-muted fw-lighter"><i className="fas fa-times" /></a>
                      <div className="d-flex align-items-center">
                        <div className="ms-6 me-7">
                          <img src="#" data-src="../assets/images/products/product-09-75x100.jpg" className="img-fluid lazy-image" height={100} width={75} />
                        </div>
                        <div>
                          <p className=" text-body-emphasis fw-semibold mb-5">Cleansing Balm</p>
                          <p className="fw-bold fs-14px mb-4 text-body-emphasis">
                            <span className=" fw-normal fs-13px text-decoration-line-through text-secondary pe-3">$39.00</span>
                            <span>$29.00</span>
                          </p>
                          <p className=" mb-0 text-secondary fw-normal">August 14, 2021</p>
                        </div>
                      </div>
                    </th>
                    <td className=" align-middle text-end pe-10">
                      <span className="me-6">In stock</span>
                      <a href="#" className="btn fs-15px px-9 lh-sm btn-outline-dark">Select Options</a>
                    </td>
                  </tr>
                  <tr className="border">
                    <th scope="row" className=" ps-xl-10 py-6 d-flex align-items-center border-0">
                      <a href="#" className=" d-block text-muted fw-lighter"><i className="fas fa-times" /></a>
                      <div className="d-flex align-items-center">
                        <div className="ms-6 me-7">
                          <img src="#" data-src="../assets/images/products/product-06-75x100.jpg" className="img-fluid lazy-image" height={100} width={75} />
                        </div>
                        <div>
                          <p className=" text-body-emphasis fw-semibold mb-5">Super Pure</p>
                          <p className="fw-bold fs-14px mb-4 text-body-emphasis">
                            <span className=" fw-normal fs-13px text-decoration-line-through text-secondary pe-3">$39.00</span>
                            <span>$29.00</span>
                          </p>
                          <p className=" mb-0 text-secondary fw-normal">August 14, 2021</p>
                        </div>
                      </div>
                    </th>
                    <td className=" align-middle text-end pe-10">
                      <span className="me-6">In stock</span>
                      <a href="#" className="btn fs-15px px-9 lh-sm btn-outline-dark">Add To Cart</a>
                    </td>
                  </tr>
                  <tr>
                    <td className="border-0 py-8 px-0">
                      <button className="btn px-9 btn-outline-dark" onClick={() => nav('/')}>
                        Countinue Shopping
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </form>
          </section>
        </main>
      ) : (
        // Hiển thị kết quả lỗi
        <Result
          status="404"
          title="Không có sản phẩm trong danh sách yêu thích"
          subTitle="Vui lòng thêm sản phẩm vào danh sách yêu thích của bạn"
          extra={[
            <Button type="primary" onClick={() => nav('/')}>
              Về trang chủ
            </Button>
          ]}
        />
      )}
    </>
  )
}

export default WishList
