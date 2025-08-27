import React from 'react'

const SideNavBar = () => {
    return (
        <div className="w-64 bg-white shadow-md">

            {/* Navigation */}
            <nav className="mt-6">
                <div className="active-dashboard-item">
                    Dashboard
                </div>
                <div className="dashboard-item">
                    Projects
                </div>
                <div className="dashboard-item">
                    My Task
                </div>
                <div className="dashboard-item">
                    Events
                </div>
                <div className="dashboard-item">
                    Inbox
                </div>
                <div className="dashboard-item">
                    Settings
                </div>

                {/* Logout at bottom */}
                <div className="absolute bottom-0 w-64 px-6 py-4 border-t border-gray-200">
                    <button className="flex items-center text-gray-700 hover:text-gray-900">
                        <span>Logout</span>
                    </button>
                </div>
            </nav>
        </div>
    )
}
export default SideNavBar
