import { Popconfirm, Table, ConfigProvider } from "antd";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import './style.css'

function ListCate() {
    const nav = useNavigate();
    const [cates, setCates] = useState([]);

    const fetchCate = async () => {
        try {
            let { data } = await axios.get('/api/category');
            setCates(data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchCate();
    }, []);

    const columns = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'Slug',
            dataIndex: 'slug',
            key: 'slug',
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (text, cate) => (
                <div className="d-flex flex-nowrap justify-content-center">
                    <a role="button" onClick={() => nav(`${cate.id}`)} className="btn btn-primary py-4 px-5 btn-xs fs-13px me-4">
                        <i className="fa-solid fa-pen me-2"></i> Edit
                    </a>
                    <Popconfirm
                        title="Delete the task"
                        description="Are you sure to delete this task?"
                        onConfirm={async () => {
                            try {
                                await axios.delete(`/api/category/${cate.id}`);
                                setCates(cates.filter(item => item.id !== cate.id));
                            } catch (error) {
                                console.log(error);
                            }
                        }}
                        okText="Yes"
                        cancelText="No"
                    >
                        <button className="btn btn-outline-primary btn-hover-bg-danger btn-hover-border-danger btn-hover-text-light py-4 px-5 fs-13px btn-xs me-4">
                            <i className="fa-solid fa-trash me-2"></i> Delete
                        </button>
                    </Popconfirm>
                </div>
            ),
        },
    ];

    return (
        <>
            <div className="row mb-9 align-items-center justify-content-between">
                <div className="col-md-6 mb-8 mb-md-0">
                    <h2 className="fs-4 mb-0">List Category</h2>
                </div>
                <div className="col-md-6 d-flex flex-wrap justify-content-md-end">
                    <a role="button" onClick={() => nav("add")} className="btn btn-primary">
                        Create new
                    </a>
                </div>
            </div>
            <div className="card mb-4 rounded-4 p-7" style={{transform: "none"}}>
                <div className="card-body px-0 pt-7 pb-0" style={{ backgroundColor: '#1f261d' }}>
                    <ConfigProvider
                        theme={{
                            components: {
                                Table: {
                                    colorBgContainer: '#1f261d',
                                    colorText: '#ffffff',
                                }
                            }
                        }}
                    >
                        <Table
                            className="custom-table" // Thêm lớp CSS tùy chỉnh
                            dataSource={cates}
                            columns={columns}
                            rowKey="id"
                            pagination={false}
                        />
                    </ConfigProvider>
                </div>
            </div>
        </>
    );
}

export default ListCate;