import React from 'react'

function index() {
    return (
        <>
            <section className="z-index-2 position-relative pb-2 mb-12">
                <div className="bg-body-secondary mb-3">
                    <div className="container">
                        <nav className="py-4 lh-30px" aria-label="breadcrumb">
                            <ol className="breadcrumb justify-content-center py-1 mb-0">
                                <li className="breadcrumb-item"><a title="Home" href="../index.html">Home</a></li>
                                <li className="breadcrumb-item"><a title="Shop" href="shop-layout-v2.html">Shop</a></li>
                                <li className="breadcrumb-item active" aria-current="page">Shopping Cart</li>
                            </ol>
                        </nav>
                    </div>
                </div>
            </section>
            <section className="container">
                <div className="shopping-cart">
                    <h2 className="text-center fs-2 mt-12 mb-13">Shopping Cart</h2>
                    <form className="table-responsive-md pb-8 pb-lg-10">
                        <table className="table border">
                            <thead className="bg-body-secondary">
                                <tr className="fs-15px letter-spacing-01 fw-semibold text-uppercase text-body-emphasis">
                                    <th scope="col" className="fw-semibold border-1 ps-11">products</th>
                                    <th scope="col" className="fw-semibold border-1">quantity</th>
                                    <th colSpan={2} className="fw-semibold border-1">Price</th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* <tr className="position-relative">
                                    <th scope="row" className="pe-5 ps-8 py-7 shop-product">
                                        <div className="d-flex align-items-center">
                                            <div className="form-check">
                                                <input className="form-check-input rounded-0" type="checkbox"
                                                    name="check-product" value="checkbox" />
                                            </div>
                                            <div className="ms-6 me-7">
                                                <img src="#" data-src="../assets/images/products/product-03-75x100.jpg"
                                                    className="lazy-image" width="75" height="100"
                                                    alt="Natural Coconut Cleansing Oil" />
                                            </div>
                                            <div>
                                                <p className="fw-500 mb-1 text-body-emphasis">Natural Coconut Cleansing Oil</p>
                                                <p className="card-text">
                                                    <span
                                                        className="fs-13px fw-500 text-decoration-line-through pe-3">$39.00</span>
                                                    <span className="fs-15px fw-bold text-body-emphasis">$29.00</span>
                                                </p>
                                            </div>
                                        </div>
                                    </th>
                                    <td className="align-middle">
                                        <div className="input-group position-relative shop-quantity">
                                            <a href="#" className="shop-down position-absolute z-index-2"><i
                                                className="fa-solid fa-minus"></i></a>
                                            <input name="number[]" type="number"
                                                className="form-control form-control-sm px-10 py-4 fs-6 text-center border-0"
                                                value="1" required />
                                            <a href="#" className="shop-up position-absolute z-index-2"><i
                                                className="fa-solid fa-plus"></i>
                                            </a>
                                        </div>
                                    </td>
                                    <td className="align-middle">
                                        <p className="mb-0 text-body-emphasis fw-bold mr-xl-11">$48.00</p>
                                    </td>
                                    <td className="align-middle text-end pe-8">
                                        <a href="#" className="d-block text-secondary">
                                            <i className="fa fa-times"></i>
                                        </a>
                                    </td>
                                </tr>
                                <tr className="position-relative">
                                    <th scope="row" className="pe-5 ps-8 py-7 shop-product">
                                        <div className="d-flex align-items-center">
                                            <div className="form-check">
                                                <input className="form-check-input rounded-0" type="checkbox"
                                                    name="check-product" value="checkbox" />
                                            </div>
                                            <div className="ms-6 me-7">
                                                <img src="#" data-src="../assets/images/products/product-06-75x100.jpg"
                                                    className="lazy-image" width="75" height="100"
                                                    alt="Natural Coconut Cleansing Oil" />
                                            </div>
                                            <div>
                                                <p className="fw-500 mb-1 text-body-emphasis">Super Pure</p>
                                                <p className="card-text">
                                                    <span
                                                        className="fs-13px fw-500 text-decoration-line-through pe-3">$39.00</span>
                                                    <span className="fs-15px fw-bold text-body-emphasis">$29.00</span>
                                                </p>
                                            </div>
                                        </div>
                                    </th>
                                    <td className="align-middle">
                                        <div className="input-group position-relative shop-quantity">
                                            <a href="#" className="shop-down position-absolute z-index-2"><i
                                                className="fa-solid fa-minus"></i></a>
                                            <input name="number[]" type="number"
                                                className="form-control form-control-sm px-10 py-4 fs-6 text-center border-0"
                                                value="1" required />
                                            <a href="#" className="shop-up position-absolute z-index-2"><i
                                                className="fa-solid fa-plus"></i>
                                            </a>
                                        </div>
                                    </td>
                                    <td className="align-middle">
                                        <p className="mb-0 text-body-emphasis fw-bold mr-xl-11">$48.00</p>
                                    </td>
                                    <td className="align-middle text-end pe-8">
                                        <a href="#" className="d-block text-secondary">
                                            <i className="fa fa-times"></i>
                                        </a>
                                    </td>
                                </tr>
                                <tr className="position-relative opacity-50">
                                    <th scope="row" className="pe-5 ps-8 py-7 shop-product">
                                        <div className="d-flex align-items-center">
                                            <div className="form-check">
                                                <input className="form-check-input rounded-0" type="checkbox"
                                                    name="check-product" value="checkbox" disabled />
                                            </div>
                                            <div className="ms-6 me-7">
                                                <img src="#" data-src="../assets/images/products/product-04-75x100.jpg"
                                                    className="lazy-image" width="75" height="100"
                                                    alt="Natural Coconut Cleansing Oil" />
                                            </div>
                                            <div>
                                                <p className="fw-500 mb-1 text-body-emphasis">Cleansing Balm</p>
                                                <p className="card-text">
                                                    <span
                                                        className="fs-13px fw-500 text-decoration-line-through pe-3">$39.00</span>
                                                    <span className="fs-15px fw-bold text-body-emphasis">$29.00</span>
                                                </p>
                                            </div>
                                        </div>
                                        <div className="position-absolute top-0 start-0">
                                            <span
                                                className="badge rounded-0 text-uppercase fs-14px px-5 py-4 product-stock ls-1 fw-semibold p-0">out
                                                of stock</span>
                                        </div>
                                    </th>
                                    <td className="align-middle">
                                        <div className="input-group position-relative shop-quantity">
                                            <a href="#" className="shop-down position-absolute z-index-2"><i
                                                className="fa-solid fa-minus"></i></a>
                                            <input name="number[]" type="number"
                                                className="form-control form-control-sm px-10 py-4 fs-6 text-center border-0"
                                                value="1" required disabled />
                                            <a href="#" className="shop-up position-absolute z-index-2"><i
                                                className="fa-solid fa-plus"></i>
                                            </a>
                                        </div>
                                    </td>
                                    <td className="align-middle">
                                        <p className="mb-0 text-body-emphasis fw-bold mr-xl-11">$48.00</p>
                                    </td>
                                    <td className="align-middle text-end pe-8">
                                        <a href="#" className="d-block text-secondary">
                                            <i className="fa fa-times"></i>
                                        </a>
                                    </td>
                                </tr>
                                <tr className="position-relative">
                                    <th scope="row" className="pe-5 ps-8 py-7 shop-product">
                                        <div className="d-flex align-items-center">
                                            <div className="form-check">
                                                <input className="form-check-input rounded-0" type="checkbox"
                                                    name="check-product" value="checkbox" />
                                            </div>
                                            <div className="ms-6 me-7">
                                                <img src="#" data-src="../assets/images/products/product-09-75x100.jpg"
                                                    className="lazy-image" width="75" height="100"
                                                    alt="Natural Coconut Cleansing Oil" />
                                            </div>
                                            <div>
                                                <p className="fw-500 mb-1 text-body-emphasis">Cleansing Balm</p>
                                                <p className="card-text">
                                                    <span
                                                        className="fs-13px fw-500 text-decoration-line-through pe-3">$39.00</span>
                                                    <span className="fs-15px fw-bold text-body-emphasis">$29.00</span>
                                                </p>
                                            </div>
                                        </div>
                                    </th>
                                    <td className="align-middle">
                                        <div className="input-group position-relative shop-quantity">
                                            <a href="#" className="shop-down position-absolute z-index-2"><i
                                                className="fa-solid fa-minus"></i></a>
                                            <input name="number[]" type="number"
                                                className="form-control form-control-sm px-10 py-4 fs-6 text-center border-0"
                                                value="1" required />
                                            <a href="#" className="shop-up position-absolute z-index-2"><i
                                                className="fa-solid fa-plus"></i>
                                            </a>
                                        </div>
                                    </td>
                                    <td className="align-middle">
                                        <p className="mb-0 text-body-emphasis fw-bold mr-xl-11">$48.00</p>
                                    </td>
                                    <td className="align-middle text-end pe-8">
                                        <a href="#" className="d-block text-secondary">
                                            <i className="fa fa-times"></i>
                                        </a>
                                    </td>
                                </tr> */}
                                <tr>
                                    <td className="pt-5 pb-10 position-relative bg-body ps-0 left">
                                        <a href="shop-layout-v1.html" title="Countinue Shopping"
                                            className="btn btn-outline-dark me-8 text-nowrap my-5">
                                            Countinue Shopping
                                        </a>
                                        <button type="submit" value="Clear Shopping Cart"
                                            className="btn btn-link p-0 border-0 border-bottom border-secondary text-decoration-none rounded-0 my-5 fw-semibold ">
                                            <i className="fa fa-times me-3"></i>
                                            Clear Shopping Cart
                                        </button>
                                    </td>
                                    <td colSpan={3} className="text-end pt-5 pb-10 position-relative bg-body right pe-0">
                                        <button type="submit" value="Update Cart" className="btn btn-outline-dark my-5">Update
                                            Cart
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </form>
                    <div className="row pt-8 pt-lg-11 pb-16 pb-lg-18">
                        <div className="col-lg-4 pt-2">
                            <h4 className="fs-24 mb-6">Coupon Discount</h4>
                            <p className="mb-7">Enter you coupon code if you have one.</p>
                            <form>
                                <input type="text" className="form-control mb-7" placeholder="Enter coupon code here" />
                                <button type="submit" className="btn btn-dark btn-hover-bg-primary btn-hover-border-primary">
                                    Apply coupon
                                </button>
                            </form>
                        </div>
                        <div className="col-lg-4 pt-lg-2 pt-10">
                            <h4 className="fs-24 mb-6">Shipping Caculator</h4>
                            {/* <form>
                                <div className="d-flex mb-5">
                                    <div className="form-check me-6 me-lg-9">
                                        <input className="form-check-input form-check-input-body-emphasis" type="radio"
                                            name="flexRadioDefault" id="flexRadioDefault1" />
                                        <label className="form-check-label" htmlFor="flexRadioDefault1">
                                            Free shipping
                                        </label>
                                    </div>
                                    <div className="form-check">
                                        <input className="form-check-input form-check-input-body-emphasis" type="radio"
                                            name="flexRadioDefault" id="flexRadioDefault2" checked />
                                        <label className="form-check-label" htmlFor="flexRadioDefault2">
                                            Flat rate: $75
                                        </label>
                                    </div>
                                </div>
                                <div className="dropdown bg-body-secondary rounded mb-7">
                                    <a href="#"
                                        className="form-select text-body-emphasis dropdown-toggle d-flex justify-content-between align-items-center text-decoration-none text-secondary position-relative d-block"
                                        role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                        Viet Nam
                                    </a>
                                    <div className="dropdown-menu w-100 px-0 py-4">
                                        <a className="dropdown-item px-6 py-4" href="#">Andorra</a>
                                        <a className="dropdown-item px-6 py-4" href="#">San Marino</a>
                                        <a className="dropdown-item px-6 py-4" href="#">Tunisia</a>
                                        <a className="dropdown-item px-6 py-4" href="#">Micronesia</a>
                                        <a className="dropdown-item px-6 py-4" href="#">Solomon Islands</a>
                                        <a className="dropdown-item px-6 py-4" href="#">Macedonia</a>
                                    </div>
                                </div>
                                <input type="text" className="form-control mb-7" placeholder="State / County" required />
                                <input type="text" className="form-control mb-7" placeholder="City" required />
                                <input type="text" className="form-control mb-7" placeholder="Postcode / Zip" />
                                <button type="submit" className="btn btn-dark btn-hover-bg-primary btn-hover-border-primary">
                                    Update total
                                </button>
                            </form> */}
                        </div>
                        <div className="col-lg-4 pt-lg-0 pt-11">
                            <div className="card border-0" style={{ boxShadow: "0 0 10px 0 rgba(0,0,0,0.1)" }}>
                                <div className="card-body px-9 pt-6">
                                    <div className="d-flex align-items-center justify-content-between mb-5">
                                        <span>Subtotal:</span>
                                        <span className="d-block ml-auto text-body-emphasis fw-bold">$99.00</span>
                                    </div>
                                    <div className="d-flex align-items-center justify-content-between">
                                        <span>Shipping:</span>
                                        <span className="d-block ml-auto text-body-emphasis fw-bold">$0</span>
                                    </div>
                                </div>
                                <div className="card-footer bg-transparent px-0 pt-5 pb-7 mx-9">
                                    <div className="d-flex align-items-center justify-content-between fw-bold mb-7">
                                        <span className="text-secondary text-body-emphasis">Total pricre:</span>
                                        <span className="d-block ml-auto text-body-emphasis fs-4 fw-bold">$99.00</span>
                                    </div>
                                    <a href="checkout.html"
                                        className="btn w-100 btn-dark btn-hover-bg-primary btn-hover-border-primary"
                                        title="Check Out">Check Out</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default index
