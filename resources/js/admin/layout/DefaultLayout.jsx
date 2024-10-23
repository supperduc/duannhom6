import React from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import { Outlet } from 'react-router-dom'

function DefaultLayout() {
    return (
        <div className="wrapper dashboard-wrapper">
            <div className="d-flex flex-wrap flex-xl-nowrap">
                <Sidebar />
                <div className='page-content'>
                    <Header />
                    <main id="content" className="bg-body-tertiary-01 d-flex flex-column main-content">
                        <div className="dashboard-page-content">
                            {/* Content */}
                            <Outlet />
                            {/* /Content */}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    )
}

export default DefaultLayout
