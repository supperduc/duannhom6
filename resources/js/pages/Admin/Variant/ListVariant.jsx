import { Popconfirm } from 'antd';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function ListVariant({ productId }) {
  const nav = useNavigate()
  const [variants, setVariants] = useState();

  useEffect(() => {
    (async () => {
      try {
        let { data } = await axios.get(`/api/variants/product/${productId}`)
        setVariants(data)
      } catch (error) {
        console.log(error)
      }
    })();
  }, [])

  return (
    <div className="card mb-4 rounded-4 p-7">
      <div className="card-body px-0 pt-7 pb-0">
        <div className="table-responsive">
          <table className="table table-hover align-middle table-nowrap mb-0 table-borderless">
            <thead className="table-light">
              <tr>
                <th className="align-middle text-center" scope="col">Image
                </th>
                <th className="align-middle text-center" scope="col">Percent Price
                </th>
                <th className="align-middle text-center" scope="col">Stock
                </th>
                <th className="align-middle text-center" scope="col">Color
                </th>
                <th className="align-middle text-center" scope="col">Sizes
                </th>
                <th className="align-middle text-center" scope="col">Action
                </th>
              </tr>
            </thead>
            <tbody>
              {variants?.map(variant => (
                <tr key={variant.id}>
                  <td className='text-center'>{variant?.image ?? 'Null'}</td>
                  <td className='text-center'>{variant?.sale_price} %</td>
                  <td className='text-center'>{variant?.stock} left</td>
                  <td className='text-center'>{variant?.color.charAt(0).toUpperCase() + variant?.color.slice(1)}</td>
                  <td className='text-center'>{variant?.sizes.split(',').join(', ')}</td>
                  <td className='text-center'>
                    <div className='d-flex flex-nowrap justify-content-center gap-5'>
                      <button onClick={() => nav(`edit/${variant.id}`)}
                        className="btn btn-primary fs-13px btn-xs py-4"><i className="fa-solid fa-pen me-2"></i> Edit</button>
                      <Popconfirm
                        title="Delete the task"
                        description="Are you sure to delete this task?"
                        onConfirm={async () => {
                          try {
                            let res = await axios.delete(`/api/variants/${variant.id}`)
                            console.log(res)
                            if (res.status == 200) setVariants([...variants.filter(e => e.id != variant.id)])
                          } catch (error) {
                            console.log(error)
                          }
                        }}
                        okText="Yes"
                        cancelText="No"
                      >
                        <button className="btn btn-outline-primary btn-hover-bg-danger btn-hover-border-danger btn-hover-text-light py-4 px-5 fs-13px btn-xs me-4">
                          <i className="fa-solid fa-trash me-2"></i>
                          Delete
                        </button>
                      </Popconfirm>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default ListVariant
