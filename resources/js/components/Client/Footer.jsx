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
                        <iframe className="col-lg-5 col-12 mb-11 mb-lg-0" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.8638060211506!2d105.74468151143319!3d21.038134787374556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x313455e940879933%3A0xcf10b34e9f1a03df!2zVHLGsOG7nW5nIENhbyDEkeG6s25nIEZQVCBQb2x5dGVjaG5pYw!5e0!3m2!1svi!2s!4v1734462132460!5m2!1svi!2s" width="400" height="300" style={{ border: 0 }} allowFullScreen={false} loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer
