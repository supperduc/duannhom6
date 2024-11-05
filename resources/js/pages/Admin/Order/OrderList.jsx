import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function OrderList() {
  const nav = useNavigate();


  const handleOnclick = () => {
    nav("/admin/order-detail");
  };
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get('/api/orders')
      .then((response) => setOrders(response.data))
      .catch((error) => console.error('Error fetching data:', error));
  }, []);

  return (
    <>
      {
        <div className="dashboard-page-content">
          <div className="row mb-9 align-items-center justify-content-between">
            <div className="col-sm-6 mb-8 mb-sm-0">
              <h2 className="fs-4 mb-0">Order List</h2>
              <p className="mb-0">Lorem ipsum dolor sit amet.</p>
            </div>
            <div className="col-sm-6 col-md-3 d-flex flex-wrap justify-content-sm-end">
              <input className="form-control border-primary w-100" type="text" placeholder="Search Categories" />
            </div>
          </div>
          <div className="card mb-4 rounded-4 p-7">
            <div className="card-header bg-transparent px-0 pt-0 pb-7">
              <div className="row align-items-center justify-content-between">
                <div className="col-md-4 col-12 mr-auto mb-md-0 mb-6">
                  <input type="text" placeholder="Search..." className="form-control bg-input border-0" />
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
                      <th className="align-middle" scope="col">Name</th>
                      <th className="align-middle" scope="col">Email</th>
                      <th className="align-middle" scope="col">Total</th>
                      <th className="align-middle" scope="col">Status</th>
                      <th className="align-middle" scope="col">Date</th>
                      <th className="align-middle text-center" scope="col">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders?.map((order) => (
                      <tr key={order.id}>
                        <td><Link to={`/order-detail/${order.id}`}>#{order.id}</Link></td>
                        <td className="text-body-emphasis">{order.name}</td>
                        <td>{order.email}</td>
                        <td>${order.total}</td>
                        <td>
                          <span className={`badge rounded-lg rounded-pill alert py-3 px-4 mb-0 alert-${order.status === 'Pending' ? 'warning' : 'success'} border-0 text-capitalize fs-12`}>
                            {order.status}
                          </span>
                        </td>
                        <td>{order.date}</td>
                        <td className="text-center">
                          <div className="d-flex flex-nowrap justify-content-center">
                            <Link to={`/order-detail/${order.id}`} className="btn btn-primary py-4 fs-13px btn-xs me-4">Detail</Link>
                            {/* Dropdown Actions */}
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

      }


    </>
  );
}

export default OrderList;