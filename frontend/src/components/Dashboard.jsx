import React from 'react'
import SideNavBar from "./SideNavBar.jsx";

const Dashboard = () => {
    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <SideNavBar />

            {/* Main Content */}
            <div className="flex-1 p-8">
                <h2 className="text-2xl font-semibold text-gray-800">Welcome to Monash University Clubs</h2>
            </div>
        </div>
    );
};
export default Dashboard
