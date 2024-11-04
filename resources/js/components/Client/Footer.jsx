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
                                <img className=" img-fluid light-mode-img" src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/others/logo.png" width={179} height={26} alt="Glowing - Bootstrap 5 HTML Templates" />
                                <img className=" dark-mode-img img-fluid" src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/others/logo-white.png" width={179} height={26} alt="Glowing - Bootstrap 5 HTML Templates" />
                            </a>
                        </div>
                        <div className="col-sm-12 col-md-6 col-lg-4 order-3 text-sm-start text-lg-end mt-8 mt-lg-0">
                            <img src="https://templates.g5plus.net/glowing-bootstrap-5/assets/images/footer/img_1.png" width={313} height={28} alt="Paypal" className="img-fluid " />
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer
