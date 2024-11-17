import React, { useEffect, useState } from "react";
import { Popconfirm } from "antd";

function Reviews() {
    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        fetch("/api/reviews")
            .then((response) => response.json())
            .then((data) => setReviews(data))
            .catch((error) => console.error("Error fetching data:", error));
    }, []);

    const handleDelete = (id) => {
        fetch(`/api/reviews/${id}`, {
            method: "DELETE",
        })
            .then((response) => {
                if (response.ok) {
                    // Update the state to remove the deleted review
                    setReviews(reviews.filter((review) => review.id !== id));
                } else {
                    console.error("Failed to delete review");
                }
            })
            .catch((error) => console.error("Error deleting review:", error));
    };

    return (
        <div className="dashboard-page-content">
            <div className="row mb-9 align-items-center justify-content-between">
                <div className="col-sm-6 mb-8 mb-sm-0">
                    <h2 className="fs-4 mb-0">Reviews</h2>
                    <p className="mb-0">Lorem ipsum dolor sit amet.</p>
                </div>
            </div>
            <div className="card mb-4 rounded-4 p-7">
                <div className="card-header bg-transparent px-0 pt-0 pb-7">
                    <div className="row align-items-center justify-content-between">
                        <div className="col-md-4 col-12 mr-auto mb-md-0 mb-6">
                            <input
                                type="text"
                                placeholder="Search..."
                                className="form-control bg-input border-0"
                            />
                        </div>
                    </div>
                </div>

                <div className="card-body px-0 pt-7 pb-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle table-nowrap mb-0 table-borderless">
                            <thead className="table-light">
                                <tr>
                                    <th className="align-middle" scope="col">
                                        #ID
                                    </th>
                                    <th className="align-middle" scope="col">
                                        Product
                                    </th>
                                    <th className="align-middle" scope="col">
                                        Name
                                    </th>
                                    <th className="align-middle" scope="col">
                                        Content
                                    </th>
                                    <th className="align-middle" scope="col">
                                        Rating
                                    </th>
                                    <th className="align-middle" scope="col">
                                        Date
                                    </th>
                                    <th
                                        className="align-middle text-center"
                                        scope="col"
                                    >
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {reviews.map((review) => (
                                    <tr key={review.id}>
                                        <td>
                                            <a href="#">{`#${review.id}`}</a>
                                        </td>
                                        <td className="text-body-emphasis">
                                            {review.product}
                                        </td>
                                        <td className="text-body-emphasis">
                                            {review.name}
                                        </td>
                                        <td>
                                            {review.content || "No content"}
                                        </td>
                                        <td>
                                            <div className="rating fs-12px">
                                                <div className="empty-stars">
                                                    {[...Array(5)].map(
                                                        (_, i) => (
                                                            <span
                                                                key={i}
                                                                className="star"
                                                            >
                                                                <i className="fa-solid fa-star"></i>
                                                            </span>
                                                        )
                                                    )}
                                                </div>
                                                <div
                                                    className="filled-stars"
                                                    style={{
                                                        width: `${
                                                            (review.rating /
                                                                5) *
                                                            100
                                                        }%`,
                                                    }}
                                                >
                                                    {[
                                                        ...Array(review.rating),
                                                    ].map((_, i) => (
                                                        <span
                                                            key={i}
                                                            className="star"
                                                        >
                                                            <i className="fa-solid fa-star"></i>
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </td>
                                        <td>{review.date}</td>
                                        <td className="text-center">
                                            <Popconfirm
                                                title="Delete the product"
                                                description="Are you sure to delete this product?"
                                                onConfirm={() =>
                                                    handleDelete(review.id)
                                                }
                                                okText="Yes"
                                                cancelText="No"
                                            >
                                                <button className="btn btn-outline-primary btn-hover-bg-danger btn-hover-border-danger btn-hover-text-light py-4 px-5 fs-13px btn-xs me-4">
                                                    <i className="fa-solid fa-trash me-2"></i>
                                                    Delete
                                                </button>
                                            </Popconfirm>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Reviews;
