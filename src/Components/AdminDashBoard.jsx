// import { useEffect,useRef } from "react";
// import { useNavigate } from "react-router-dom";
// function AdminDashBoard() {
//     const navigate=useNavigate();
//     const hasRedirected=useRef(false);

//     useEffect(()=>{
//         const role = localStorage.getItem('role');
//         if((!role || role!='admin')&& !hasRedirected.current){
//             hasRedirected.current=true;
//             alert('You do not have permission to access this page');
//             navigate('/');
//         }
//     },[navigate]);
//     return (
//         <>
//             <h2>welcome to admin dashboard page</h2>
//         </>
//     )
// }

// export default AdminDashBoard;

import React from 'react';
import './AdminDashBoard.css';

function AdminDashBoard() {
    return (
        <div className="admin-dashboard-container">
            <h2>Welcome to Admin Dashboard</h2>
            <div className="dashboard-actions">
                <button className="dashboard-button">Upload Video</button>
                <button className="dashboard-button">Manage System</button>
                <button className="dashboard-button">View Orders</button>
                <button className="dashboard-button">Add New Item</button>
            </div>
        </div>
    );
}

export default AdminDashBoard;
