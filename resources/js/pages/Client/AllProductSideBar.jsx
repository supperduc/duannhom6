import { Slider } from 'antd';
import axios from 'axios';
import { useEffect, useState } from 'react';

function AllProductSideBar({ searchParams, setSearchParams, priceRange, setPriceRange, color, setColor }) {
  const [categories, setCategories] = useState();
  const [brands, setBrands] = useState();
  const [filterVariant, setFilterVariant] = useState({
    colors: [],
    sizes: []
  })

  const fetchCate = async () => {
    try {
      let { data } = await axios.get('/api/category');
      setCategories(data)
    } catch (error) {
      console.log(error)
    }
  };

  const fetchBrand = async () => {
    try {
      let { data } = await axios.get('/api/brands');
      setBrands(data)
    } catch (error) {
      console.log(error)
    }
  };

  const fetchFilterVariant = async () => {
    try {
      const { data } = await axios.get('/api/variants/unique-values');
      setFilterVariant({
        colors: data.colors,
        sizes: data.sizes
      })
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchCate();
    fetchBrand();
    // fetchFilterVariant();
  }, [])

  return (
    <div className="col-lg-3 d-lg-block d-none">
      <div className="position-sticky top-0">
        <aside className="primary-sidebar pe-xl-9 me-xl-2 mt-12 pt-2 mt-lg-0 pt-lg-0">
          <div className="widget widget-product-category">
            <h4 className="widget-title fs-5 mb-6">Theo danh mục</h4>
            <ul className="navbar-nav navbar-nav-cate" id="widget_product_category">
              {categories?.map(cate => (
                <li key={cate?.id} className="nav-item">
                  <span
                    onClick={() => {
                      searchParams.set('category', cate?.id);
                      setSearchParams(searchParams)
                    }}
                    role='button'
                    title={cate?.slug}
                    className={`${searchParams.get('category') == cate?.id ? 'active' : ''} text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center text-uppercase fs-14px fw-semibold letter-spacing-5`}>
                    <span className="text-hover-underline">{cate?.name}</span>
                  </span>
                </li>
              ))}
              {searchParams.get('category') ? (
                <li className="nav-item">
                  <span
                    onClick={() => {
                      searchParams.delete('category')
                      setSearchParams(searchParams)
                    }}
                    role='button'
                    title=""
                    className={`text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center text-uppercase fs-14px fw-semibold letter-spacing-5`}>
                    <span className="text-hover-underline">
                      <i className="fa fa-times me-3"></i>Bỏ chọn
                    </span>
                  </span>
                </li>
              ) : ''}
            </ul>
          </div>
          <div className="widget widget-product-category">
            <h4 className="widget-title fs-5 mb-6">Theo hãng</h4>
            <ul className="navbar-nav navbar-nav-cate" id="widget_product_category">
              {brands?.map(brand => (
                <li key={brand?.id} className="nav-item">
                  <span
                    onClick={() => {
                      searchParams.set('brand', brand?.id);
                      setSearchParams(searchParams)
                    }}
                    role='button'
                    title={brand?.name}
                    className={`${searchParams.get('brand') == brand?.id ? 'active' : ''} text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center text-uppercase fs-14px fw-semibold letter-spacing-5`}>
                    <span className="text-hover-underline">{brand?.name}</span>
                  </span>
                </li>
              ))}
              {searchParams.get('brand') ? (
                <li className="nav-item">
                  <span
                    onClick={() => {
                      searchParams.delete('brand')
                      setSearchParams(searchParams)
                    }}
                    role='button'
                    title=""
                    className={`text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center text-uppercase fs-14px fw-semibold letter-spacing-5`}>
                    <span className="text-hover-underline">
                      <i className="fa fa-times me-3"></i>Bỏ chọn
                    </span>
                  </span>
                </li>
              ) : ''}
            </ul>
          </div>
          {/* <div className="widget widget-product-category">
            <h4 className="widget-title fs-5 mb-6">Theo màu sắc</h4>
            <div className='d-flex' style={{
              flexWrap: 'wrap',
              gap: 10,
              width: '50%'
            }}>
              {filterVariant?.colors.map((item, index) => {
                const isSelected = item === color; // Kiểm tra xem màu này có được chọn không
                return (
                  <span style={{
                    backgroundColor: `#${item}`,
                    width: 30,
                    height: 30,
                    display: 'inline-block',
                    borderRadius: 9999,
                    padding: 5,
                    border: isSelected ? '2px solid blue' : '1px solid gray', // Đổi màu viền nếu được chọn
                    cursor: 'pointer'
                  }}
                    key={index}
                    onClick={() => setColor(item)}
                  ></span>
                )
              })}
            </div>
            {color != '' ? (
              <span
                onClick={() => {
                  setColor('')
                }}
                role='button'
                title=""
                style={{ marginTop: 10 }}
                className={`text-reset position-relative d-block text-decoration-none text-body-emphasis-hover d-flex align-items-center text-uppercase fs-14px fw-semibold letter-spacing-5`}>
                <span className="text-hover-underline">
                  <i className="fa fa-times me-3"></i>Bỏ chọn
                </span>
              </span>
            ) : ''}
          </div> */}
          <div className="widget widget-product-category">
            <h4 className="widget-title fs-5 mb-6">Theo khoảng giá</h4>
            <Slider
              range
              step={50000}
              max={10000000}
              marks={{
                0: '₫0',
                5000000: '₫' + (5000000).toLocaleString(),
                10000000: '₫' + (10000000).toLocaleString()
              }}
              value={[priceRange.min, priceRange.max]}
              tooltip={{ formatter: (value) => `₫ ${value.toLocaleString()}` }}
              onChange={(value) => setPriceRange({
                min: value[0],
                max: value[1]
              })}
            />
          </div>
        </aside>
      </div>
    </div>
  )
}

export default AllProductSideBar
