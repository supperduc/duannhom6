import React, { useEffect, useState } from 'react';

function Reviews() {

  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetch('/api/reviews')
      .then(response => response.json())
      .then(data => setReviews(data))
      .catch(error => console.error('Error fetching data:', error));
  }, []);

  return (
    <div className="dashboard-page-content">
      {/* Rest of your JSX remains the same */}
      <div className="card-body px-0 pt-7 pb-0">
        <div className="table-responsive">
          <table className="table table-hover align-middle table-nowrap mb-0 table-borderless">
            <thead className="table-light">
              <tr>
                <th className="align-middle" scope="col">#ID</th>
                <th className="align-middle" scope="col">Product</th>
                <th className="align-middle" scope="col">Name</th>
                <th className="align-middle" scope="col">Content</th>
                <th className="align-middle" scope="col">Rating</th>
                <th className="align-middle" scope="col">Date</th>
                <th className="align-middle text-center" scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((review) => (
                <tr key={review.id}>
                  <td><a href="#">{`#${review.id}`}</a></td>
                  <td className="text-body-emphasis">{review.product}</td>
                  <td className="text-body-emphasis">{review.name}</td>
                  <td>{review.content || "No content"}</td>
                  <td>
                    <div className="rating fs-12px">
                      <div className="empty-stars">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className="star">
                            <i className="fa-solid fa-star"></i>
                          </span>
                        ))}
                      </div>
                      <div className="filled-stars" style={{ width: `${(review.rating / 5) * 100}%` }}>
                        {[...Array(review.rating)].map((_, i) => (
                          <span key={i} className="star">
                            <i className="fa-solid fa-star"></i>
                          </span>
                        ))}
                      </div>
                    </div>
                  </td>
                  <td>{review.date}</td>
                  <td className="text-center">
                    {/* Actions */}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Reviews;

