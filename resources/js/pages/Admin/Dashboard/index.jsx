import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Line, Column } from '@ant-design/charts';
import { Skeleton } from 'antd';
import { DatePicker } from 'antd';
import dayjs from 'dayjs';

function index() {
  const [revenue, setRevenue] = useState();
  const [year, setYear] = useState(new Date().getFullYear());
  const [yearChart, setYearChart] = useState();
  const [loading, setLoading] = useState(true);

  const fetchRevenue = async () => {
    try {
      const { data } = await axios.get('/api/orders/statistics');
      setRevenue(data);
    } catch (error) {
      console.log(error)
    }
  }

  const fetchChartByYear = async () => {
    try {
      const { data } = await axios.post('/api/orders/RevenueByDate', {
        start_date: `${year}-01-01`,
        end_date: `${year}-12-31`
      });
      setYearChart(data.monthly_revenue);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false); // Set loading to false after fetching
    }
  }

  useEffect(() => {
    fetchRevenue();
  }, [])

  useEffect(() => {
    fetchChartByYear();
  }, [year])

  return loading ? <Skeleton active /> : (
    <>
      <div className="row">
        <div className="col-sm-6 col-xxl-6 mb-7">
          <div className="card rounded-4">
            <div className="card-body p-7">
              <div className="d-flex">
                <div className="me-6">
                  <span
                    className="square d-flex align-items-center justify-content-center fs-5 badge rounded-circle text-green bg-green-light"
                    style={{ width: 48, height: 48 }}>
                    <svg className="icon">
                      <use xlinkHref="#circle-dollar" />
                    </svg>
                  </span>
                </div>
                <div className="media-body">
                  <h6 className="mb-4 card-title">Doanh thu</h6>
                  <span className="fs-4 d-block font-weight-500 text-primary lh-12">₫ {Number(revenue?.revenue).toLocaleString()}</span>
                  <span className="fs-14px">Không tính phí vận chuyển</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-sm-6 col-xxl-6 mb-7">
          <div className="card rounded-4">
            <div className="card-body p-7">
              <div className="d-flex">
                <div className="me-6">
                  <span
                    className="square d-flex align-items-center justify-content-center fs-5 badge rounded-circle text-success bg-success-light"
                    style={{ width: 48, height: 48 }}>
                    <i className="fas fa-truck"></i>
                  </span>
                </div>
                <div className="media-body">
                  <h6 className="mb-4 card-title">Đơn hàng</h6>
                  <span className="fs-4 d-block font-weight-500 text-primary lh-12">{revenue?.orders}</span>
                  <span className="fs-14px">Không tính các đơn hàng đang vận chuyển</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-sm-6 col-xxl-6 mb-7">
          <div className="card rounded-4">
            <div className="card-body p-7">
              <div className="d-flex">
                <div className="me-6">
                  <span
                    className="square d-flex align-items-center justify-content-center fs-5 badge rounded-circle text-warning bg-warning-light"
                    style={{ width: 48, height: 48 }}>
                    <i className="fas fa-qrcode"></i>
                  </span>
                </div>
                <div className="media-body">
                  <h6 className="mb-4 card-title">Sản phẩm</h6>
                  <span className="fs-4 d-block font-weight-500 text-primary lh-12">9.856</span>
                  <span className="fs-14px">Trong 19 danh mục</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-sm-6 col-xxl-6 mb-7">
          <div className="card rounded-4">
            <div className="card-body p-7">
              <div className="d-flex">
                <div className="me-6">
                  <span
                    className="square d-flex align-items-center justify-content-center fs-5 badge rounded-circle text-info bg-info-light"
                    style={{ width: 48, height: 48 }}>
                    <i className="fas fa-shopping-bag"></i>
                  </span>
                </div>
                <div className="media-body">
                  <h6 className="mb-4 card-title">Thu nhập hàng tháng</h6>
                  <span className="fs-4 d-block font-weight-500 text-primary lh-12">₫ {Number(revenue?.monthly_earning).toLocaleString()}</span>
                  <span className="fs-14px">Theo dữ liệu trong 1 tháng</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="card rounded-4 p-7 mb-7">
        <h5 className="card-title fs-6 mb-8 d-flex justify-content-between">
          <span>
            Tổng doanh thu theo tháng trong năm {year}
          </span>
          <DatePicker
            picker="year"
            onChange={(value) => setYear(value.year())}
            value={year ? dayjs(`${year}-01-01`) : null}
            disabledDate={(current) => current > dayjs().endOf('year')}
          />
        </h5>
        <div className="card-body p-0">
          {/* <Line
            data={yearChart}
            xField='month'
            yField='total_revenue'
            point={{
              shapeField: 'square',
              sizeField: 4,
            }}
            interaction={{
              tooltip: {
                marker: false,
              },
            }}
            style={{
              lineWidth: 2,
            }}
          /> */}
          <Column
            data={yearChart}
            xField='month'
            yField='total_revenue'
            label={{
              style: {
                fill: '#FFFFFF', // Màu chữ
                opacity: 0.6, // Độ mờ
              },
            }}
            interactions={[
              { type: 'element-active' },
            ]}
          />
        </div>
      </div>
    </>
  )
}

export default index