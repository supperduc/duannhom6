import { setCart } from '@/js/redux/cart';
import { setNotification } from '@/js/redux/notification';
import { Button, Image, Result } from 'antd';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

function WishList() {
  const nav = useNavigate();
  const dispatch = useDispatch();
  const userInfo = useSelector(state => state.user.user)
  const [wishList, setWistList] = useState();

  const fetchWishList = async () => {
    try {
      const { data } = await axios.get(`/api/favourites?user_id=${userInfo.id}`)
      setWistList(data.data)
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
                  {wishList?.map(item => (
                    <tr className="border" key={item.id}>
                      <th scope="row" className="ps-xl-10 py-6 d-flex align-items-center border-0">
                        <a className="d-block text-muted fw-lighter cursor-pointer" onClick={async () => {
                          try {
                            console.log({
                              user_id: userInfo.id,
                              variant_products_id: item.variant_products_id
                            })
                            const { statusText } = await axios.post('/api/favourites/delete', {
                              user_id: userInfo.id,
                              variant_products_id: item.variant_products_id
                            })
                            if (statusText === 'OK') {
                              dispatch(setNotification({
                                type: 'success',
                                message: 'Thành công',
                                description: 'Xóa sản phẩm khỏi mục yêu thích thành công!',
                              }))
                            }
                          } catch (error) {
                            dispatch(setNotification({
                              type: 'error',
                              message: 'Lỗi',
                              description: error.response?.data.error || 'Lỗi khi xóa sản phẩm vào mục yêu thích!',
                            }))
                          }
                        }}><i className="fas fa-times" /></a>
                        <div className="d-flex align-items-center">
                          <div className="ms-6 me-7">
                            <Image src={`/storage/${item.product.image[0]}`} className="img-fluid lazy-image" height={100} width={100} />
                          </div>
                          <div>
                            <p className=" text-body-emphasis fw-semibold mb-5">{item.product.name}</p>
                            <p className="fw-bold fs-14px mb-4 text-body-emphasis">
                              <span>₫ {Number(item.product.price).toLocaleString()}</span>
                            </p>
                            <p className=" mb-0 text-secondary fw-normal" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                              <span>Màu:</span>
                              <span style={{
                                border: '1px solid black',
                                width: '50px',
                                display: 'inline-block',
                                height: '15px',
                                background: `#${item?.variant_product.color}`
                              }}></span>
                            </p>
                            <p className=" mb-0 text-secondary fw-normal">Cỡ: {item.variant_product.size}</p>
                          </div>
                        </div>
                      </th>
                      <td className=" align-middle text-end pe-10">
                        <span className="me-6" style={{ color: item.variant_product.stock > 0 ? 'green' : 'red' }}>{item.variant_product.stock > 0 ? 'Còn hàng' : 'Hết hàng'}</span>
                        <Button
                          size='large'
                          disabled={!item.variant_product.stock > 0}
                          onClick={async () => {
                            try {
                              let { data } = await axios.post('/api/cart/add', {
                                user_id: userInfo.id,
                                product_id: item.product.id,
                                quantity: 1,
                                price: Number(item.product?.price) + Number(item.variant_product.sale_price),
                                color: item.variant_product.color,
                                size: item.variant_product.size
                              })
                              dispatch(setNotification({
                                type: 'success',
                                message: 'Thành công',
                                description: 'Thêm sản phẩm vào giỏ hàng thành công!',
                              }));
                              dispatch(setCart([...data]))
                            } catch (error) {
                              dispatch(setNotification({
                                type: 'error',
                                message: 'Lỗi',
                                description: error.response?.data.error || 'Lỗi khi thêm sản phẩm vào giỏ hàng!',
                              }));
                            }
                          }}
                        >Thêm vào giỏ hàng</Button>
                      </td>
                    </tr>
                  ))}
                  <tr>
                    <td className="border-0 py-8 px-0">
                      <button className="btn px-9 btn-outline-dark" onClick={() => nav('/')}>
                        Về trang chủ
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
