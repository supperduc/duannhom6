import React from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'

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

                            {/* /Content */}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    )
}

export default DefaultLayout
