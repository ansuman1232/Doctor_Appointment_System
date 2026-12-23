import React, { useEffect, useState,useContext } from 'react';
import axios from 'axios';

import NavMenu from "../utils/NavMenu";
import { io } from 'socket.io-client';
import { AuthContext } from '../context/AuthContext';
const socket = io('https://doctor-appointment-system-df1w.onrender.com');

function DoctorAppointmentList(){
    const {userId}=useContext(AuthContext)
    const [apps, setApps] = useState([]);
     
    useEffect(() => {
        
        axios.get('https://doctor-appointment-system-df1w.onrender.com/api/v1/admin/doctor-applications?status=pending')
          .then(res =>{ setApps([...res.data.arr]);});
      }, []);



  






      const handleDecision = async (id, decision) => {
        try {
          await axios.put(`https://doctor-appointment-system-df1w.onrender.com/api/v1/admin/doctor_applications/${id}`, { status: decision });
          
          setApps([...apps.filter(a => a._id !== id)]);
        } catch (err) {
          alert("Action failed");
        }
      };












    // return(
    // <>
    // <NavMenu/>
    // <div  className="p-6">
    //   <h2 className="text-xl font-bold mb-4">Doctor Applications</h2>
    //   {apps.map(app => (

    //      app.status==='pending' && (
    //     <div key={app._id} className="border p-4 mb-3 rounded shadow-sm bg-white">
    //       <h3 className="font-semibold">Specialization: {app.specialization}</h3>
    //       <p>Experience: {app.experience} years</p>
    //       <div className="mt-3 flex gap-2">
    //         <button 
    //           onClick={() => handleDecision(app._id, 'approved')}
    //           className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
    //           Approve
    //         </button>
    //         <button 
    //           onClick={() => handleDecision(app._id, 'rejected')}
    //           className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
    //           Reject
    //         </button>
    //       </div>
    //     </div>)
        
      
    //   ))}
    // </div>

    // </>)

      
    return (
      <>
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <style>{`
          .apps-page {
            min-height: 100vh;
            background: #f0f7fa;
            font-family: 'Inter', sans-serif;
          }
          .apps-topbar {
            background: linear-gradient(135deg, #0B4F6C 0%, #1a8ab5 100%);
            padding: 14px 32px 14px 80px;
            box-shadow: 0 2px 16px rgba(11,79,108,0.18);
          }
          .apps-topbar-title {
            color: #fff;
            font-family: 'Playfair Display', serif;
            font-size: 20px; font-weight: 700;
          }
          .apps-topbar-sub {
            color: rgba(255,255,255,0.6);
            font-size: 12px; margin-top: 2px;
          }
    
          .apps-body {
            max-width: 780px;
            margin: 0 auto;
            padding: 32px 24px 60px;
          }
    
          .apps-section-header {
            display: flex; align-items: center; gap: 12px;
            margin-bottom: 24px;
          }
          .apps-section-title {
            font-family: 'Playfair Display', serif;
            font-size: 22px; font-weight: 700; color: #0B4F6C;
          }
          .apps-pending-badge {
            background: rgba(232,96,76,0.12);
            border: 1px solid rgba(232,96,76,0.3);
            color: #E8604C;
            border-radius: 100px; padding: 3px 12px;
            font-size: 12px; font-weight: 700;
          }
    
          /* empty state */
          .apps-empty {
            text-align: center; padding: 60px 20px; color: #8FA3AE;
          }
          .apps-empty-icon { font-size: 44px; margin-bottom: 12px; }
          .apps-empty-msg { font-size: 14px; }
    
          /* application card */
          .app-card {
            background: #fff;
            border-radius: 18px;
            border: 1.5px solid #e4eff5;
            box-shadow: 0 2px 8px rgba(11,79,108,0.05);
            padding: 22px 24px;
            margin-bottom: 16px;
            position: relative; overflow: hidden;
            transition: box-shadow 0.18s;
          }
          .app-card::before {
            content: '';
            position: absolute; top: 0; left: 0; right: 0; height: 4px;
            background: linear-gradient(90deg, #0B4F6C, #1a8ab5);
          }
          .app-card:hover { box-shadow: 0 8px 28px rgba(11,79,108,0.11); }
    
          .app-card-top {
            display: flex; align-items: center; gap: 14px;
            margin-bottom: 16px;
          }
          .app-avatar {
            width: 48px; height: 48px; border-radius: 13px;
            background: linear-gradient(135deg, #d9eef5, #b4dae8);
            display: flex; align-items: center; justify-content: center;
            font-size: 22px; flex-shrink: 0;
          }
          .app-spec {
            font-size: 16px; font-weight: 700; color: #0d2e3f;
            margin-bottom: 3px;
          }
          .app-status-pill {
            display: inline-flex; align-items: center; gap: 5px;
            background: rgba(251,191,36,0.12);
            border: 1px solid rgba(251,191,36,0.3);
            color: #b45309;
            border-radius: 100px; padding: 3px 10px;
            font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.4px;
          }
          .app-status-dot {
            width: 6px; height: 6px; border-radius: 50%;
            background: #f59e0b;
          }
    
          .app-divider { height: 1px; background: #eef3f6; margin: 0 0 14px; }
    
          .app-info-row {
            display: flex; gap: 24px; flex-wrap: wrap; margin-bottom: 18px;
          }
          .app-info-item {
            display: flex; flex-direction: column; gap: 2px;
          }
          .app-info-label {
            font-size: 11px; font-weight: 600; color: #8FA3AE;
            text-transform: uppercase; letter-spacing: 0.5px;
          }
          .app-info-value {
            font-size: 14px; font-weight: 600; color: #1a3a4a;
          }
    
          .app-actions { display: flex; gap: 10px; }
    
          .btn-approve {
            flex: 1; padding: 11px 0;
            background: #0B4F6C; color: #fff;
            border: none; border-radius: 11px;
            font-size: 13px; font-weight: 700;
            font-family: 'Inter', sans-serif;
            cursor: pointer;
            display: flex; align-items: center; justify-content: center; gap: 6px;
            transition: background 0.15s, transform 0.15s;
            box-shadow: 0 4px 14px rgba(11,79,108,0.25);
          }
          .btn-approve:hover { background: #0d6e94; transform: translateY(-1px); }
    
          .btn-reject {
            flex: 1; padding: 11px 0;
            background: transparent; color: #E8604C;
            border: 1.5px solid #E8604C; border-radius: 11px;
            font-size: 13px; font-weight: 700;
            font-family: 'Inter', sans-serif;
            cursor: pointer;
            display: flex; align-items: center; justify-content: center; gap: 6px;
            transition: background 0.15s, color 0.15s, transform 0.15s;
          }
          .btn-reject:hover {
            background: rgba(232,96,76,0.08);
            transform: translateY(-1px);
          }
        `}</style>
    
        <NavMenu />
    
        <div className="apps-page">
          {/* Top bar */}
          <div className="apps-topbar">
            <div className="apps-topbar-title">Admin Panel</div>
            <div className="apps-topbar-sub">Review and manage doctor applications</div>
          </div>
    
          <div className="apps-body">
            <div className="apps-section-header">
              <span className="apps-section-title">Doctor Applications</span>
              <span className="apps-pending-badge">
                {apps.filter(a => a.status === 'pending').length} pending
              </span>
            </div>
    
            {apps.filter(a => a.status === 'pending').length === 0 ? (
              <div className="apps-empty">
               
                <p className="apps-empty-msg">No pending applications right now.</p>
              </div>
            ) : (
              apps.map(app => app.status === 'pending' && (
                <div key={app._id} className="app-card">
                  <div className="app-card-top">
                    <div className="app-avatar">🩺</div>
                    <div>
                      <div className="app-spec">{app.specialization}</div>
                      <span className="app-status-pill">
                        <span className="app-status-dot" />
                        Pending Review
                      </span>
                    </div>
                  </div>
    
                  <div className="app-divider" />
    
                  <div className="app-info-row">
                    <div className="app-info-item">
                      <span className="app-info-label">Experience</span>
                      <span className="app-info-value">{app.experience} years</span>
                    </div>
                    {app.qualification && (
                      <div className="app-info-item">
                        <span className="app-info-label">Qualification</span>
                        <span className="app-info-value">{app.qualification}</span>
                      </div>
                    )}
                    {app.contact && (
                      <div className="app-info-item">
                        <span className="app-info-label">Contact</span>
                        <span className="app-info-value">{app.contact}</span>
                      </div>
                    )}
                  </div>
    
                  <div className="app-actions">
                    <button className="btn-approve" onClick={() => handleDecision(app._id, 'approved')}>
                      ✓ Approve
                    </button>
                    <button className="btn-reject" onClick={() => handleDecision(app._id, 'rejected')}>
                      ✕ Reject
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </>
    );






}

export default DoctorAppointmentList;