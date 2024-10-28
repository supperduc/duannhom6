import React from 'react'

function Reviews() {
  return (
    <>
     <div className="dashboard-page-content">
        <div className="row mb-9 align-items-center justify-content-between">
          <div className="col-sm-6 mb-8 mb-sm-0">
            <h2 className="fs-4 mb-0">Reviews</h2>
            <p className="mb-0">Lorem ipsum dolor sit amet.</p>
          </div>
          <div className="col-sm-6 col-md-3 d-flex flex-wrap justify-content-sm-end">
            <input
              className="form-control border-primary w-100"
              type="text"
              placeholder="Search Categories"
            />
          </div>
        </div>

        <div className="card mb-4 rounded-4 p-7">
          <div className="card-header bg-transparent px-0 pt-0 pb-7">
            <div className="row align-items-center justify-content-between">
              <div className="col-md-4 col-12 mb-md-0 mb-6">
                <input
                  type="text"
                  placeholder="Search..."
                  className="form-control bg-input border-0"
                />
              </div>
              <div className="col-md-8">
                <div className="row justify-content-end flex-nowrap d-flex">
                  <div className="col-lg-3 col-md-6 col-6">
                    <select className="form-select">
                      <option>Status</option>
                      <option>Active</option>
                      <option>Disabled</option>
                      <option>Show all</option>
                    </select>
                  </div>
                  <div className="col-lg-3 col-md-6 col-6">
                    <select className="form-select">
                      <option>Show 20</option>
                      <option>Show 30</option>
                      <option>Show 40</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="card-body px-0 pt-7 pb-0">
            <div className="table-responsive">
              <table className="table table-hover align-middle table-nowrap mb-0 table-borderless">
                <thead className="table-light">
                  <tr>
                    <th className="align-middle" scope="col">#ID</th>
                    <th className="align-middle" scope="col">Product</th>
                    <th className="align-middle" scope="col">Name</th>
                    <th className="align-middle" scope="col">Rating</th>
                    <th className="align-middle" scope="col">Date</th>
                    <th className="align-middle text-center" scope="col">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {reviews.map((review) => (
                    <tr key={review.id}>
                      <td><a href="#">#{review.id}</a></td>
                      <td className="text-body-emphasis">{review.product}</td>
                      <td className="text-body-emphasis">{review.name}</td>
                      <td>
                        <div className="rating fs-12px">
                          <div className="empty-stars">
                            {[...Array(5)].map((_, i) => (
                              <span key={i} className="star">
                                <i className="fas fa-star"></i>
                              </span>
                            ))}
                          </div>
                          <div className="filled-stars" style={{ width: `${(review.rating / 5) * 100}%` }}>
                            {[...Array(review.rating)].map((_, i) => (
                              <span key={i} className="star">
                                <i className="fas fa-star"></i>
                              </span>
                            ))}
                          </div>
                        </div>
                      </td>
                      <td>{review.date}</td>
                      <td className="text-center">
                        <div className="d-flex flex-nowrap justify-content-center">
                          <a href="order-detail.html" className="btn btn-primary py-4 fs-13px btn-xs me-4">Detail</a>
                          <div className="dropdown no-caret">
                            <a href="#" data-bs-toggle="dropdown" className="dropdown-toggle btn btn-outline-primary btn-xs hover-white btn-hover-bg-primary py-4 px-5">
                              <i className="far fa-ellipsis-h"></i>
                            </a>
                            <div className="dropdown-menu dropdown-menu-end m-0">
                              <a className="dropdown-item" href="order-detail.html">View detail</a>
                              <a className="dropdown-item" href="#">Edit info</a>
                              <a className="dropdown-item text-danger" href="#">Delete</a>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Reviews;
