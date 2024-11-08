import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Brands() {
    const navigate = useNavigate();
  const [brands, setBrands] = useState([]);

  useEffect(() => {
    fetch("/api/brands")
      .then(response => response.json())
      .then(data => setBrands(data))
      .catch(error => console.error('Error fetching brand data:', error));
  }, []);

  const handleBrands = () => {
    navigate(`/admin/brands/add`);
  }

  return (
    <div>
      <div className="dashboard-page-content">
        <div className="row mb-9 align-items-center">
          <div className="col-sm-6 mb-8 mb-sm-0">
            <h2 className="fs-4 mb-0">Brands</h2>
            <p className="mb-0">Brand and vendor management</p>
          </div>
          <div className="col-sm-6 d-flex flex-wrap justify-content-sm-end">
          <button
                                                onClick={() =>
                                                    handleBrands()
                                                }
                                                className="btn btn-sm btn-primary"
                                            >
                                                <i className="fa-solid fa-pen me-1"></i>
                                                Add new Brands
                                            </button>
          </div>
        </div>

        <div className="card mb-4 rounded-4 p-7">
          <div className="card-body pt-7 pb-0 px-0">
            <div className="row mx-n5">
              {brands.map(brand => (
                <div className="col-6 col-sm-4 col-lg-3 col-xl-2 px-5 mb-8" key={brand.id}>
                  <div className="card rounded-4">
                    <div className="card-header p-7 bg-transparent">
                      <img src={brand.image}
                       alt={brand.name} width="166" height="84" />
                    </div>
                    <div className="card-body text-center p-7">
                      <h6 className="card-title m-0 fs-15px fw-600">
                        {brand.name}
                        </h6>
                      <a href="#" className="text-primary text-decoration-none fs-14px">
                        {brand.items_count} items
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Brands;
