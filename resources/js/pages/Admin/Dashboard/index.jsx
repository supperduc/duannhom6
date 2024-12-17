import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Pie, Column } from '@ant-design/charts';
import { Skeleton, Table } from 'antd';
import { DatePicker } from 'antd';
import dayjs from 'dayjs';

function index() {
  const [revenue, setRevenue] = useState();
  const [yearChart, setYearChart] = useState();
  const [saleInfo, setSaleInfo] = useState();
  const [colType, setColType] = useState('monthly');
  const [loading, setLoading] = useState(true);
  const [productStatistics, setProductStatistics] = useState();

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

  const fetchProductStatistics = async () => {
    try {
      const { data } = await axios.get('/api/orders/getProductStatistics');
      setProductStatistics(data);
    } catch (error) {
      console.log(error)
    }
  }

  const fetchChartByYear = async (start_date = `${new Date().getFullYear()}-01-01`, end_date = `${new Date().getFullYear()}-12-31`, type = 'monthly') => {
    try {
      const { data } = await axios.post('/api/orders/RevenueByDate', {
        start_date,
        end_date
      });
      setYearChart(data[`${type}_revenue`]);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false); // Set loading to false after fetching
    }
  }

  useEffect(() => {
    fetchProductStatistics();
    fetchStatic();
    fetchRevenue();
    fetchChartByYear();
  }, [])

  const config = (data) => {
    return ({
      data,
      angleField: 'Sản phẩm đã bán',
      colorField: 'name',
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
                  <span className="fs-14px">Tổng tất cả các đơn hàng</span>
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
                    className="square d-flex align-items-center justify-content-center fs-5 badge rounded-circle text-danger bg-warning-light"
                    style={{ width: 48, height: 48 }}>
                    <i className="fa-solid fa-exclamation"></i>
                  </span>
                </div>
                <div className="media-body">
                  <h6 className="mb-4 card-title">Những đơn đang chưa xử lý</h6>
                  <span className="fs-4 d-block font-weight-500 text-primary lh-12">{revenue?.pending_orders} đơn</span>
                  <span className="fs-14px">Bao gồm các đơn hàng đã đặt và đang trả hàng</span>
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
                    <i className="fa-solid fa-dollar-sign"></i>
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
        <div className="col-sm-6 col-xxl-6 mb-7">
          <div className="card rounded-4">
            <div className="card-body p-7">
              <div className="d-flex">
                <div className="me-6">
                  <span
                    className="square d-flex align-items-center justify-content-center fs-5 badge rounded-circle text-warning bg-warning-light"
                    style={{ width: 48, height: 48 }}>
                    <i className="fas fa-truck-fast"></i>
                  </span>
                </div>
                <div className="media-body">
                  <h6 className="mb-4 card-title">Những đơn đang xử lý</h6>
                  <span className="fs-4 d-block font-weight-500 text-primary lh-12">{revenue?.processed_orders} đơn</span>
                  <span className="fs-14px">Các đơn hàng đang được vận chuyển</span>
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
                    <i className="fa-solid fa-percent"></i>
                  </span>
                </div>
                <div className="media-body">
                  <h6 className="mb-4 card-title">Tỷ lệ đơn hàng thành công</h6>
                  <span className="fs-4 d-block font-weight-500 text-primary lh-12">{Number(revenue?.success_rate)}%</span>
                  <span className="fs-14px">Số đơn hàng thành công trên tổng đơn hàng</span>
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
                    <i className="fa-solid fa-check"></i>
                  </span>
                </div>
                <div className="media-body">
                  <h6 className="mb-4 card-title">Những đơn đã hoàn thành</h6>
                  <span className="fs-4 d-block font-weight-500 text-primary lh-12">{revenue?.successful_orders} đơn</span>
                  <span className="fs-14px">Tổng số đơn đã giao thành công</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='row'>
        <div className="col-6 mb-7">
          <div className="card rounded-4 mb-7">
            <div className="card-body p-7">
              <h5 className="card-title fs-6 mb-8 d-flex justify-content-between">
                Sản phẩm đã bán theo danh mục
              </h5>
              <Pie {...config(saleInfo?.category_statistics)} />
            </div>
          </div>
        </div>
        <div className="col-6 mb-7">
          <div className="card rounded-4 mb-7">
            <div className="card-body p-7">
              <h5 className="card-title fs-6 mb-8 d-flex justify-content-between">
                Sản phẩm đã bán theo hãng
              </h5>
              <Pie {...config(saleInfo?.brand_statistics)} />
            </div>
          </div>
        </div>
      </div>
      <div className="card rounded-4 p-7 mb-7">
        <h5 className="card-title fs-6 mb-8 d-flex justify-content-between">
          <span>
            Tổng doanh thu theo {colType === 'daily' ? 'ngày' : colType === 'monthly' ? 'tháng' : 'năm'}
          </span>
          <DatePicker.RangePicker
            onChange={(value) => {
              if (value) {
                const startDate = dayjs(value[0]);
                const endDate = dayjs(value[1]);
                let type = '';

                const formattedStartDate = startDate.format('YYYY-MM-DD');
                const formattedEndDate = endDate.format('YYYY-MM-DD');

                if (startDate.isSame(endDate, 'month') && startDate.isSame(endDate, 'year')) {
                  type = 'daily'
                } else if (startDate.isSame(endDate, 'year')) {
                  type = 'monthly'
                } else {
                  type = 'yearly'
                }
                setColType(type)
                fetchChartByYear(formattedStartDate, formattedEndDate, type)
              }
            }}
            disabledDate={(current) => current > dayjs()}
          />
        </h5>
        <div className="card-body p-0">
          <Column
            data={yearChart}
            xField={colType === 'daily' ? 'date' : colType === 'monthly' ? 'month' : 'year'}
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
      <div className='row'>
        <div className="col-6 mb-7">
          <div className="card rounded-4">
            <div className="card-body p-7">
              <h5 className="card-title fs-6 mb-8">
                Số lượng còn tồn kho theo danh mục
              </h5>
              {productStatistics?.category_statistics.length > 0 ? (
                <Table columns={[
                  {
                    title: 'Tên danh mục',
                    dataIndex: 'name',
                    key: 'name',
                    align: 'center'
                  },
                  {
                    title: 'Số lượng sản phẩm',
                    dataIndex: 'product_count',
                    key: 'product_count',
                    align: 'center'
                  },
                  {
                    title: 'Tổng số lượng còn trong kho',
                    dataIndex: 'total_stock',
                    key: 'total_stock',
                    align: 'center'
                  }
                ]}
                  dataSource={[...productStatistics?.category_statistics]}
                  pagination={{ pageSize: 5, showSizeChanger: false }}
                  rowKey="id"
                  bordered
                />
              ) : ''}
            </div>
          </div>
        </div>
        <div className="col-6 mb-7">
          <div className="card rounded-4">
            <div className="card-body p-7">
              <h5 className="card-title fs-6 mb-8">
                Số lượng còn tồn kho theo hãng
              </h5>
              {productStatistics?.category_statistics.length > 0 ? (
                <Table columns={[
                  {
                    title: 'Tên hãng',
                    dataIndex: 'name',
                    key: 'name',
                    align: 'center'
                  },
                  {
                    title: 'Số lượng sản phẩm',
                    dataIndex: 'product_count',
                    key: 'product_count',
                    align: 'center'
                  },
                  {
                    title: 'Tổng số lượng còn trong kho',
                    dataIndex: 'total_stock',
                    key: 'total_stock',
                    align: 'center'
                  }
                ]}
                  dataSource={[...productStatistics?.brand_statistics]}
                  pagination={{ pageSize: 5, showSizeChanger: false }}
                  rowKey="id"
                  bordered
                />
              ) : ''}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default index