import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Pie, Column } from '@ant-design/charts';
import { Skeleton } from 'antd';
import { DatePicker } from 'antd';
import dayjs from 'dayjs';

function index() {
  const [revenue, setRevenue] = useState();
  const [year, setYear] = useState(new Date().getFullYear());
  const [yearChart, setYearChart] = useState();
  const [saleInfo, setSaleInfo] = useState();
  const [loading, setLoading] = useState(true);

  const fetchStatic = async () => {
    try {
      const { data } = await axios.get('/api/orders/statisticss');

      // Lọc category_statistics
      const filteredCategoryStatistics = data.category_statistics
        .filter(item => item.total_quantity > 0)
        .map(item => ({
          name: item.name,
          'Sản phẩm đã bán': item.total_quantity, // Đổi tên ở đây
        }));

      // Lọc brand_statistics
      const filteredBrandStatistics = data.brand_statistics
        .filter(item => item.total_quantity > 0)
        .map(item => ({
          name: item.name,
          'Sản phẩm đã bán': item.total_quantity, // Đổi tên ở đây
        }));

      // Cập nhật state với dữ liệu đã lọc
      setSaleInfo({
        category_statistics: filteredCategoryStatistics,
        brand_statistics: filteredBrandStatistics
      });
    } catch (error) {
      console.log(error);
    }
  }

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
    fetchStatic();
    fetchRevenue();
  }, [])

  useEffect(() => {
    fetchChartByYear();
  }, [year]);

  const formatMonth = (month) => {
    const monthNames = [
      'Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4',
      'Tháng 5', 'Tháng 6', 'Tháng 7', 'Tháng 8',
      'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12',
    ];
    return monthNames[month - 1]; // Convert month number to month name
  };

  // Format yearChart data for the chart
  const formattedYearChart = yearChart?.map(item => ({
    month: formatMonth(item.month),
    total_revenue: item.total_revenue || 0,
  }));

  const config = (data) => {
    return ({
      data,
      angleField: 'Sản phẩm đã bán',
      colorField: 'name',
      label: {
        text: 'name',
        position: 'outside',
      },
      legend: {
        color: {
          title: false,
          position: 'top',
          rowPadding: 5,
        },
      },
    })
  }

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
                  <span className="fs-4 d-block font-weight-500 text-primary lh-12">{revenue?.orders} đơn</span>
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
                  <h6 className="mb-4 card-title">Tổng các sản phẩm hiện có:</h6>
                  <span className="fs-4 d-block font-weight-500 text-primary lh-12">{revenue?.product_count} sản phẩm</span>
                  <span className="fs-14px">Trong {revenue?.categories} danh mục</span>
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
      <div className='row'>
        <div className="col-6 mb-7">
          <div className="card rounded-4">
            <div className="card-body p-7">
              <Pie {...config(saleInfo?.category_statistics)} />
            </div>
          </div>
        </div>
        <div className="col-6 mb-7">
          <div className="card rounded-4">
            <div className="card-body p-7">
              <Pie {...config(saleInfo?.brand_statistics)} />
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
          <Column
            data={formattedYearChart}
            xField='month'
            yField='total_revenue'
            label={{
              style: {
                fill: '#FFFFFF', // Màu chữ
                opacity: 0.6, // Độ mờ
              },
            }}
            interaction={{
              tooltip: {
                render: (_, { title, items }) => {
                  const list = items.filter((item) => item.value);
                  return (
                    <div key={title}>
                      <h6>{title}</h6>
                      {list.map((item) => {
                        const { _, value, color } = item;
                        return (
                          <div key={value}>
                            <div style={{ margin: 0, display: 'flex', justifyContent: 'space-between' }}>
                              <div>
                                <span
                                  style={{
                                    display: 'inline-block',
                                    width: 6,
                                    height: 6,
                                    borderRadius: '50%',
                                    backgroundColor: color,
                                    marginRight: 6,
                                  }}
                                ></span>
                                <span>Doanh Thu: {`₫ ${Number(value).toLocaleString()}`}</span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                },
              },
            }}
          />
        </div>
      </div>
    </>
  )
}

export default index