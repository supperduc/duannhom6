import React, { useEffect, useState } from "react";
import axios from "axios";
const { VITE_BASE_URL } = import.meta.env;

function CheckOut() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        (async () => {
            try {
                let { data } = await axios.get("/api/cart/user/{user_id}");
                setProducts(data);
            } catch (error) {
                console.log(error);
            }
        })();
    }, []);

    return (
        <div>
            <section className="z-index-2 position-relative pb-2 mb-12">
                <div className="bg-body-secondary mb-3">
                    <div className="container">
                        <nav className="py-4 lh-30px" aria-label="breadcrumb">
                            <ol className="breadcrumb justify-content-center py-1 mb-0">
                                <li className="breadcrumb-item">
                                    <a title="Home" href="../index.html">
                                        Home
                                    </a>
                                </li>
                                <li className="breadcrumb-item">
                                    <a title="Shop" href="shop-layout-v2.html">
                                        Shop
                                    </a>
                                </li>
                                <li
                                    className="breadcrumb-item active"
                                    aria-current="page"
                                >
                                    Check Out
                                </li>
                            </ol>
                        </nav>
                    </div>
                </div>
            </section>

            <section className="container pb-14 pb-lg-19">
                <div className="text-center">
                    <h2 className="mb-6">Check out</h2>
                </div>
                <form className="pt-12">
                    <div className="row">
                        <div className="col-lg-4 pb-lg-0 pb-14 order-lg-last">
                            <div className="card border-0 rounded-0 shadow">
                                <div className="card-header px-0 mx-10 bg-transparent py-8">
                                    <h4 className="fs-4 mb-8">Order Summary</h4>

                                    {products.map((product) => (
                                        <div
                                            key={product.id}
                                            className="d-flex w-100 mb-7"
                                        >
                                            <div className="me-6">
                                                <img
                                                    src={`${VITE_BASE_URL}/../storage/${product?.image}`}
                                                    className="lazy-image"
                                                    width="75"
                                                    height="100"
                                                    alt="Natural Coconut Cleansing Oil"
                                                />
                                            </div>
                                            <div className="d-flex flex-grow-1">
                                                <div className="pe-6">
                                                    <a href="#">
                                                        {product.name}{" "}
                                                        <span className="text-body">
                                                            {" "}
                                                            x1
                                                        </span>
                                                    </a>
                                                    <p className="fs-14px text-body-emphasis mb-0 mt-1">
                                                        Size:
                                                        <span className="text-body">
                                                            {product.size}
                                                        </span>
                                                    </p>
                                                    {product.color && (
                                                        <p className="fs-14px text-body-emphasis mb-0 mt-1">
                                                            Color:
                                                            <span className="text-body">
                                                                {product.color}
                                                            </span>
                                                        </p>
                                                    )}
                                                </div>
                                                <div className="ms-auto">
                                                    <p className="fs-14px text-body-emphasis mb-0 fw-bold">
                                                        {Number(
                                                            product?.price
                                                        ).toLocaleString()}{" "}
                                                        đ
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="card-body px-10 py-8">
                                    <div className="d-flex align-items-center mb-2">
                                        <span>Subtotal:</span>
                                        <span className="d-block ml-auto text-body-emphasis fw-bold">
                                            {products
                                                ?.reduce((total, item) => {
                                                    return (total += Number(
                                                        item?.total_price
                                                    ));
                                                }, 0)
                                                .toLocaleString()}{" "}
                                            đ
                                        </span>
                                    </div>
                                    <div className="d-flex align-items-center">
                                        <span>Shipping:</span>
                                        <span className="d-block ms-auto text-body-emphasis fw-bold">
                                            $0
                                        </span>
                                    </div>
                                </div>
                                <div className="card-footer bg-transparent py-5 px-0 mx-10">
                                    <div className="d-flex align-items-center fw-bold mb-6">
                                        <span className="text-body-emphasis p-0">
                                            Total price:
                                        </span>
                                        <span className="d-block ml-auto text-body-emphasis fs-4 fw-bold">
                                            {products
                                                ?.reduce((total, item) => {
                                                    return (total += Number(
                                                        item?.total_price
                                                    ));
                                                }, 0)
                                                .toLocaleString()}{" "}
                                            đ
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-8 order-lg-first pe-xl-20 pe-lg-6">
                            <div className="checkout">
                                <p className="mb-5">
                                    Returning customer?
                                    <a
                                        href="#"
                                        data-bs-toggle="modal"
                                        data-bs-target="#signInModal"
                                    >
                                        Click here to login
                                    </a>
                                </p>
                                <p>
                                    Have a coupon?
                                    <a
                                        data-bs-toggle="collapse"
                                        href="#collapsecoupon"
                                        role="button"
                                        aria-expanded="false"
                                        aria-controls="collapsecoupon"
                                    >
                                        Click here to enter your code
                                    </a>
                                </p>
                                <div className="collapse" id="collapsecoupon">
                                    <div className="card mw-60 border-0">
                                        <div className="card-body py-10 px-8 my-10 border">
                                            <p className="card-text text-body-emphasis mb-8">
                                                If you have a coupon code,
                                                please apply it below.
                                            </p>
                                            <div className="input-group position-relative">
                                                <input
                                                    type="email"
                                                    className="form-control bg-body rounded-end"
                                                    placeholder="Your Email*"
                                                />
                                                <button
                                                    type="submit"
                                                    className="btn btn-dark btn-hover-bg-primary btn-hover-border-primary"
                                                >
                                                    Apply Coupon
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/*  */}

                                <h4 className="fs-4 pt-4 mb-7">
                                    Shipping Information
                                </h4>

                                <div className="checkout-form">
            <div className="mb-7">
                <label className="mb-5 fs-13px letter-spacing-01 fw-semibold text-uppercase">Name</label>
                <div className="row">
                    <div className="col-md-6 mb-md-0 mb-7">
                        <input
                            type="text"
                            className="form-control"
                            id="first-name"
                            name="firstname"
                            placeholder="First Name"
                            value={formData.firstname}
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <input
                            type="text"
                            className="form-control"
                            id="last-name"
                            name="lastname"
                            placeholder="Last Name"
                            value={formData.lastname}
                            required
                        />
                    </div>
                </div>
            </div>

            {/* Additional fields... */}

            <div className="mb-7">
                <div className="row">
                    <div className="col-md-8 mb-md-0 mb-7">
                        <label htmlFor="street-address" className="mb-5 fs-13px letter-spacing-01 fw-semibold text-uppercase">
                            Street Address
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="street-address"
                            name="streetaddress"
                            value={formData.streetaddress}
                            required
                        />
                    </div>
                </div>
            </div>

                                <div className="mb-7">
                                    <div className="row">
                                        <div className="col-md-8 mb-md-0 mb-7">
                                            <label
                                                htmlFor="street-address"
                                                className="mb-5 fs-13px letter-spacing-01 fw-semibold text-uppercase"
                                            >
                                                Street Address
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                id="street-address"
                                                name="streetaddress"
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="mb-7">
                                    <label className="mb-5 fs-13px letter-spacing-01 fw-semibold text-uppercase">
                                        Info
                                    </label>
                                    <div className="row">
                                        <div className="col-md-6 mb-md-0 mb-7">
                                            <input
                                                type="email"
                                                className="form-control"
                                                id="email"
                                                name="email"
                                                placeholder="Email"
                                                required
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <input
                                                type="number"
                                                className="form-control"
                                                id="phone"
                                                name="phone"
                                                placeholder="Phone number"
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-6 mb-5 form-check">
                                    <input
                                        type="checkbox"
                                        className="form-check-input rounded-0 me-4"
                                        name="customCheck6"
                                        id="customCheck5"
                                    />
                                </div>

                                <div className="checkout mb-7">
                                    <div className="mb-7">
                                        <h4 className="fs-4 mb-8 mt-12 pt-lg-1">
                                            Payment Information
                                        </h4>
                                        <div className="nav nav-tabs border-0">
                                            <a
                                                className="btn btn-payment px-12 mx-2 py-6 me-7 my-3 nav-link"
                                                data-bs-toggle="tab"
                                                data-bs-target="#paypal-tab"
                                            >
                                                <svg className="icon icon-paylay fs-32px text-body-emphasis">
                                                    <use xlinkHref="#icon-paylay"></use>
                                                </svg>
                                                <span className="ms-3 text-body-emphasis fw-semibold fs-6">
                                                    Paypal
                                                </span>
                                            </a>
                                            <a
                                                className="btn btn-payment px-12 mx-2 py-6 me-7 my-3 nav-link active"
                                                data-bs-toggle="tab"
                                                data-bs-target="#credit-card-tab"
                                            >
                                                <svg className="icon icon-paylay fs-32px text-body-emphasis">
                                                    <use xlinkHref="#icon-card"></use>
                                                </svg>
                                                <span className="ms-3 text-body-emphasis fw-semibold fs-6">
                                                    Credit Card
                                                </span>
                                            </a>
                                        </div>
                                        <div className="tab-content mt-7">
                                            <div
                                                className="tab-pane fade"
                                                id="paypal-tab"
                                            >
                                                <div>
                                                    <div className="row">
                                                        <div className="col-md-6 mb-7">
                                                            <label
                                                                htmlFor="your-email"
                                                                className="mb-5 fs-13px letter-spacing-01 fw-bold text-uppercase"
                                                            >
                                                                Email
                                                            </label>
                                                            <input
                                                                name="paymentEmail"
                                                                type="email"
                                                                className="form-control"
                                                                id="your-email"
                                                                placeholder="Your email"
                                                                required
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="row">
                                                        <div className="col-md-6">
                                                            <label
                                                                htmlFor="password"
                                                                className="mb-5 fs-13px letter-spacing-01 fw-semibold text-uppercase"
                                                            >
                                                                Password
                                                            </label>
                                                            <input
                                                                name="paymentPassword"
                                                                type="password"
                                                                className="form-control"
                                                                id="password"
                                                                placeholder="******"
                                                                required
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div
                                                className="tab-pane active show fade"
                                                id="credit-card-tab"
                                            >
                                                <div>
                                                    <div className="mb-7">
                                                        <label className="mb-5 fs-13px letter-spacing-01 fw-semibold text-uppercase">
                                                            CREDIT CARD NUMBER
                                                        </label>
                                                        <div className="row align-items-center">
                                                            <div className="col-md-6 mb-md-0 mb-7">
                                                                <input
                                                                    name="creditCardText"
                                                                    type="text"
                                                                    className="form-control"
                                                                    placeholder="**** **** **** ****"
                                                                />
                                                            </div>
                                                            <div className="col-md-6">
                                                                <img
                                                                    src="../assets/images/others/Paypal.jpg"
                                                                    alt="Paypal"
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="mb-7">
                                                        <div className="row align-items-end">
                                                            <div className="col-md-8">
                                                                <div className="row align-items-end">
                                                                    <div className="col-md-6 mb-md-0 mb-7">
                                                                        <label className="mb-5 fs-13px letter-spacing-01 fw-semibold text-uppercase">
                                                                            EXPIRATION
                                                                            DATE
                                                                        </label>
                                                                        <select
                                                                            name="inputMonth"
                                                                            id="inputMonth"
                                                                            className="form-select px-6 border-0"
                                                                        >
                                                                            <option
                                                                                selected
                                                                            >
                                                                                Month
                                                                            </option>
                                                                            <option>
                                                                                January
                                                                            </option>
                                                                            <option>
                                                                                February
                                                                            </option>
                                                                            <option>
                                                                                March
                                                                            </option>
                                                                            <option>
                                                                                April
                                                                            </option>
                                                                            <option>
                                                                                May
                                                                            </option>
                                                                            <option>
                                                                                June
                                                                            </option>
                                                                            <option>
                                                                                July
                                                                            </option>
                                                                            <option>
                                                                                August
                                                                            </option>
                                                                            <option>
                                                                                September
                                                                            </option>
                                                                            <option>
                                                                                October
                                                                            </option>
                                                                            <option>
                                                                                November
                                                                            </option>
                                                                            <option>
                                                                                December
                                                                            </option>
                                                                        </select>
                                                                    </div>
                                                                    <div className="col-md-6 mb-md-0 mb-7">
                                                                        <label className="mb-5 fs-13px letter-spacing-01 fw-semibold text-uppercase opacity-0 d-md-block d-none">
                                                                            Year
                                                                        </label>
                                                                        <select
                                                                            name="inputYear"
                                                                            id="inputYear"
                                                                            className="form-select px-6 border-0"
                                                                        >
                                                                            <option
                                                                                selected
                                                                            >
                                                                                Year
                                                                            </option>
                                                                            <option>
                                                                                2020
                                                                            </option>
                                                                            <option>
                                                                                2021
                                                                            </option>
                                                                            <option>
                                                                                2022
                                                                            </option>
                                                                            <option>
                                                                                2023
                                                                            </option>
                                                                            <option>
                                                                                2024
                                                                            </option>
                                                                            <option>
                                                                                2025
                                                                            </option>
                                                                        </select>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="col-md-4">
                                                                <label className="mb-5 fs-13px letter-spacing-01 fw-semibold text-uppercase">
                                                                    CVV
                                                                </label>
                                                                <input
                                                                    type="text"
                                                                    className="form-control"
                                                                    placeholder="****"
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="mb-7">
                                                        <div className="row align-items-center">
                                                            <div className="col-md-6 mb-md-0 mb-7">
                                                                <label className="mb-5 fs-13px letter-spacing-01 fw-semibold text-uppercase">
                                                                    First Name
                                                                </label>
                                                                <input
                                                                    name="firstName"
                                                                    type="text"
                                                                    className="form-control"
                                                                    placeholder="First Name"
                                                                    required
                                                                />
                                                            </div>
                                                            <div className="col-md-6">
                                                                <label className="mb-5 fs-13px letter-spacing-01 fw-semibold text-uppercase">
                                                                    Last Name
                                                                </label>
                                                                <input
                                                                    name="lastName"
                                                                    type="text"
                                                                    className="form-control"
                                                                    placeholder="Last Name"
                                                                    required
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </section>
        </div>
    );
}

export default CheckOut;
import React, { useEffect, useState } from "react";
import axios from "axios";

function CheckoutForm() {
    const [formData, setFormData] = useState({
        firstname: "",
        lastname: "",
        streetaddress: "",
        email: "",
        phone: ""
    });

    useEffect(() => {
        // Call API to fetch checkout data
        axios.get("YOUR_API_ENDPOINT")
            .then(response => {
                // Populate form fields with API data
                setFormData({
                    firstname: response.data.firstname,
                    lastname: response.data.lastname,
                    streetaddress: response.data.streetaddress,
                    email: response.data.email,
                    phone: response.data.phone
                });
            })
            .catch(error => console.error("Error fetching checkout data:", error));
    }, []);

    return (
        <div className="checkout-form">
            <div className="mb-7">
                <label className="mb-5 fs-13px letter-spacing-01 fw-semibold text-uppercase">Name</label>
                <div className="row">
                    <div className="col-md-6 mb-md-0 mb-7">
                        <input
                            type="text"
                            className="form-control"
                            id="first-name"
                            name="firstname"
                            placeholder="First Name"
                            value={formData.firstname}
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <input
                            type="text"
                            className="form-control"
                            id="last-name"
                            name="lastname"
                            placeholder="Last Name"
                            value={formData.lastname}
                            required
                        />
                    </div>
                </div>
            </div>

            {/* Additional fields... */}

            <div className="mb-7">
                <div className="row">
                    <div className="col-md-8 mb-md-0 mb-7">
                        <label htmlFor="street-address" className="mb-5 fs-13px letter-spacing-01 fw-semibold text-uppercase">
                            Street Address
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="street-address"
                            name="streetaddress"
                            value={formData.streetaddress}
                            required
                        />
                    </div>
                </div>
            </div>

            {/* Remaining fields... */}

        </div>
    );
}

export default CheckoutForm;

