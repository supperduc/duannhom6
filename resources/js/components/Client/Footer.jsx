import { useNavigate } from 'react-router-dom'

function Footer() {
    const nav = useNavigate()
    return (
        <>
            <footer className="pt-15 pt-lg-20 pb-16 footer bg-section-4">
                <div className="container container-xxl pt-4">
                    <div className="row">
                        <div className="col-lg col-md-4 col-12 mb-11 mb-lg-0 fs-14px">
                            <h3 className="fs-5 mb-6 ">Theo dõi chúng tôi</h3>
                            <p className="pe-xl-18 lh-2">
                                Về chúng tôi <a ><u className="fw-medium"></u></a>
                            </p>
                            <p className="pe-xl-18 lh-2">+84 25684593
                                <br />
                            </p>
                            <p className="pe-xl-18 lh-2">Nhóm WD-33
                                <br />
                                
                            </p>
                        </div>
                        <div className="col-lg col-md-4 col-12 mb-11 mb-lg-0">
                            <h3 className="fs-5 mb-6 ">Dịch vụ khách hàng</h3>
                            <ul className="list-unstyled mb-0 fw-medium ">
                                <li className="pt-3 mb-4">
                                    <a  title="New Products" className="text-body">Điều khoản</a>
                                </li>
                                <li className="pt-3 mb-4">
                                    <a  title="Best Sellers" className="text-body">Chính Sách</a>
                                </li>
                                
                                <li className="pt-3 mb-4">
                                    <a  title="Online Gift Card" className="text-body">Hưỡng dẫn mua hàng</a>
                                </li>
                            </ul>
                        </div>
                        <div className="col-lg col-md-4 col-12 mb-11 mb-lg-0">
                            <h3 className="fs-5 mb-6 ">Quy trình mua hàng </h3>
                            <ul className="list-unstyled mb-0 fw-medium ">
                                <li className="pt-3 mb-4">
                                    <a  title="Start a Return" className="text-body">Liên hệ</a>
                                </li>
                                <li className="pt-3 mb-4">
                                    <a  title="Contact Us" className="text-body">Chính sách mua hàng</a>
                                </li>
                                <li className="pt-3 mb-4">
                                    <a  title="Shipping FAQ" className="text-body">Chính sách đổi trả</a>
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
