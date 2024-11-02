import { useNavigate } from 'react-router-dom'

function Footer() {
    const nav = useNavigate()
    return (
        <>
            <footer className="pt-15 pt-lg-20 pb-16 footer bg-section-4">
                <div className="container container-xxl pt-4">
                    <div className="row">
                        <div className="col-lg col-md-4 col-12 mb-11 mb-lg-0 fs-14px">
                            <h3 className="fs-5 mb-6 ">Company</h3>
                            <p className="pe-xl-18 lh-2">
                                Find a location nearest you. See <a href="#"><u className="fw-medium">Our Stores</u></a>
                            </p>
                            <p className="mb-0 lh-2"><strong className="text-body-emphasis">+391 (0)35 2568 4593</strong>
                                <br />
                                hello@domain.com
                            </p>
                        </div>
                        <div className="col-lg col-md-4 col-12 mb-11 mb-lg-0">
                            <h3 className="fs-5 mb-6 ">Useful links</h3>
                            <ul className="list-unstyled mb-0 fw-medium ">
                                <li className="pt-3 mb-4">
                                    <a href="#" title="New Products" className="text-body">New Products</a>
                                </li>
                                <li className="pt-3 mb-4">
                                    <a href="#" title="Best Sellers" className="text-body">Best Sellers</a>
                                </li>
                                <li className="pt-3 mb-4">
                                    <a href="#" title="Bundle & Save" className="text-body">Bundle &amp; Save</a>
                                </li>
                                <li className="pt-3 mb-4">
                                    <a href="#" title="Online Gift Card" className="text-body">Online Gift Card</a>
                                </li>
                            </ul>
                        </div>
                        <div className="col-lg col-md-4 col-12 mb-11 mb-lg-0">
                            <h3 className="fs-5 mb-6 ">Information</h3>
                            <ul className="list-unstyled mb-0 fw-medium ">
                                <li className="pt-3 mb-4">
                                    <a href="#" title="Start a Return" className="text-body">Start a Return</a>
                                </li>
                                <li className="pt-3 mb-4">
                                    <a href="#" title="Contact Us" className="text-body">Contact Us</a>
                                </li>
                                <li className="pt-3 mb-4">
                                    <a href="#" title="Shipping FAQ" className="text-body">Shipping FAQ</a>
                                </li>
                                <li className="pt-3 mb-4">
                                    <a href="#" title="Terms & Conditions" className="text-body">Terms &amp; Conditions</a>
                                </li>
                                <li className="pt-3 mb-4">
                                    <a href="#" title="Privacy Policy" className="text-body">Privacy Policy</a>
                                </li>
                            </ul>
                        </div>
                        <div className="col-lg-5 col-12 mb-11 mb-lg-0">
                            <h3 className="mb-4 ">Good emails.</h3>
                            <p className="lh-2 ">Enter your email below to be the first to know about new collections and product
                                launches.</p>
                            <form className=" pt-8">
                                <div className="input-group position-relative">
                                    <input type="email" className="form-control bg-body rounded-left" placeholder="Enter your email address" />
                                    <button type="submit" className="btn btn-dark btn-hover-bg-primary btn-hover-border-primary ms-0">
                                        Subscribe
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                    <div className="row align-items-center mt-0 mt-lg-20 pt-lg-4">
                        <div className="col-sm-12 col-md-6 col-lg-4 d-flex align-items-center order-2 order-lg-1 fs-6 mt-8 mt-lg-0">
                            <p className="mb-0">© Glowing 2023</p>
                            <ul className="list-inline fs-18px ms-6 mb-0">
                                <li className="list-inline-item me-8">
                                    <a href="#"><i className="fab fa-twitter" /></a>
                                </li>
                                <li className="list-inline-item me-8">
                                    <a href="#"><i className="fab fa-facebook-f" /></a>
                                </li>
                                <li className="list-inline-item me-8">
                                    <a href="#"><i className="fab fa-instagram" /></a>
                                </li>
                                <li className="list-inline-item">
                                    <a href="#"><i className="fab fa-youtube" /></a>
                                </li>
                            </ul>
                        </div>
                        <div className="col-sm-12 col-lg-4 text-md-center order-1 order-lg-2 ">
                            <a className="d-inline-block" href="index-2.html">
                                <img className="lazy-image img-fluid light-mode-img" src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/others/logo.png" width={179} height={26} alt="Glowing - Bootstrap 5 HTML Templates" />
                                <img className="lazy-image dark-mode-img img-fluid" src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/others/logo-white.png" width={179} height={26} alt="Glowing - Bootstrap 5 HTML Templates" />
                            </a>
                        </div>
                        <div className="col-sm-12 col-md-6 col-lg-4 order-3 text-sm-start text-lg-end mt-8 mt-lg-0">
                            <img src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/footer/img_1.png" width={313} height={28} alt="Paypal" className="img-fluid lazy-image" />
                        </div>
                    </div>
                </div>
            </footer>
            <div id="shoppingCart" data-bs-scroll="false" className="offcanvas offcanvas-end">
                <div className="offcanvas-header fs-4">
                    <h4 className="offcanvas-title fw-semibold">Shopping Bag</h4>
                    <button id='btnCloseCart' type="button" className="btn-close btn-close-bg-none" data-bs-dismiss="offcanvas" aria-label="Close">
                        <i className="fa-solid fa-times"></i>
                    </button>
                </div>
                <div className="offcanvas-body me-xl-auto pt-0 mb-2 mb-xl-0">
                    <form className="table-responsive-md shopping-cart pb-8 pb-lg-10">
                        <table className="table table-borderless">
                            <thead>
                                <tr className="fw-500">
                                    <td colSpan={3} className="border-bottom pb-6"><i
                                        className="fa-solid fa-check fs-12px border me-4 px-2 py-1 text-body-emphasis border-dark rounded-circle"></i>
                                        Your cart is saved for the next <span className="text-body-emphasis">4m34s</span></td>
                                </tr>
                            </thead>
                            <tbody>
                                {/* <tr className="position-relative">
                                    <td className="align-middle text-center">
                                        <a href="#" className="d-block clear-product">
                                            <i className="fa-solid fa-times"></i>
                                        </a>
                                    </td>
                                    <td className="shop-product">
                                        <div className="d-flex align-items-center">
                                            <div className="me-6">
                                                <img src="assets/images/products/product-03-75x100.jpg" width="60" height="80"
                                                    alt="natural coconut cleansing oil" />
                                            </div>
                                            <div>
                                                <p className="card-text mb-1">
                                                    <span className="fs-13px fw-500 text-decoration-line-through pe-3">$39.00</span>
                                                    <span className="fs-15px fw-bold text-body-emphasis">$29.00</span>
                                                </p>
                                                <p className="fw-500 text-body-emphasis">Natural Coconut Cleansing Oil</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="align-middle p-0">
                                        <div className="input-group position-relative shop-quantity">
                                            <a href="#" className="shop-down position-absolute z-index-2"><i
                                                className="fa-solid fa-minus"></i></a>
                                            <input name="number[]" type="number"
                                                className="form-control form-control-sm px-6 py-4 fs-6 text-center border-0"
                                                value="1" required />
                                            <a href="#" className="shop-up position-absolute z-index-2"><i className="fa-solid fa-plus"></i>
                                            </a>
                                        </div>
                                    </td>
                                </tr>
                                <tr className="position-relative">
                                    <td className="align-middle text-center">
                                        <a href="#" className="d-block clear-product">
                                            <i className="fa-solid fa-times"></i>
                                        </a>
                                    </td>
                                    <td className="shop-product">
                                        <div className="d-flex align-items-center">
                                            <div className="me-6">
                                                <img src="assets/images/products/product-09-75x100.jpg" width="60" height="80"
                                                    alt="natural coconut cleansing oil" />
                                            </div>
                                            <div>
                                                <p className="card-text mb-1">
                                                    <span className="fs-13px fw-500 text-decoration-line-through pe-3">$39.00</span>
                                                    <span className="fs-15px fw-bold text-body-emphasis">$29.00</span>
                                                </p>
                                                <p className="fw-500 text-body-emphasis">Cleansing Balm</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="align-middle p-0">
                                        <div className="input-group position-relative shop-quantity">
                                            <a href="#" className="shop-down position-absolute z-index-2"><i
                                                className="fa-solid fa-minus"></i></a>
                                            <input name="number[]" type="number"
                                                className="form-control form-control-sm px-6 py-4 fs-6 text-center border-0"
                                                value="1" required />
                                            <a href="#" className="shop-up position-absolute z-index-2"><i className="fa-solid fa-plus"></i>
                                            </a>
                                        </div>
                                    </td>
                                </tr> */}
                            </tbody>
                        </table>
                    </form>
                </div>
                <div className="offcanvas-footer flex-wrap">
                    <div className="d-flex align-items-center justify-content-between w-100 mb-5">
                        <span className="text-body-emphasis">Total price:</span>
                        <span className="cart-total fw-bold text-body-emphasis">$106.00</span>
                    </div>
                    <a href="https://templates.g5plus.net/shop/checkout.html" className="btn btn-dark w-100 mb-7"
                        title="Check Out">Check Out</a>
                    <span role='button' onClick={() => {
                        nav('/cart')
                        document.getElementById('btnCloseCart').click()
                    }} className="btn btn-outline-dark w-100"
                        title="View shopping cart">View shopping cart</span>
                </div>
            </div>
        </>
    )
}

export default Footer
