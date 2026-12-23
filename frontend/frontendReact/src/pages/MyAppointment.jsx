import { useEffect,useState,useContext } from "react";
import axios from 'axios';
import {AuthContext} from '../context/AuthContext.jsx'
import NavMenu from "../utils/NavMenu.jsx";
 function MyAppointment(){
   const [appointments,setAppointments]=useState([]);
    const {userId} =useContext(AuthContext)
   useEffect(()=>{
    async function fetch(){
       try{
         let res= await axios.get(`https://doctor-appointment-system-df1w.onrender.com/api/v1/my-appointment/${userId}`)
         console.log(res)
         setAppointments([...res.data.appointments])
         console.log(appointments.length)
       }
       catch(e){
        console.log(e);
       }
    }
    fetch();
   },[userId])

  //   return (<>
  //       <NavMenu/>
  //  {


   
  // appointments.length>0 ? appointments.map(e=><div key={e._id} style={{color:"black",marginBottom:"3vw"}}>
  //   <p>DoctorId: {e.doctorId}</p>
  //   <p>Slot: {e.slot}</p>
  //   <p>Date:{e.date}</p>
  //   <p>Symptoms:{e.symptoms}</p>
  //   <p>status :{e.status}</p>
  //  </div>) 
   
  //  : <div style={{color:"black",marginBottom:"3vw"}}>No Appointments</div>
    
  //  }
  //   </>)

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <style>{`
        .appt-page { min-height: 100vh; background: #f0f7fa; font-family: 'Inter', sans-serif; }
  
        /* topbar */
        .appt-topbar {
          background: linear-gradient(135deg, #0B4F6C 0%, #1a8ab5 100%);
          padding: 14px 32px 14px 80px;
          box-shadow: 0 2px 16px rgba(11,79,108,0.18);
        }
        .appt-topbar-title {
          color: #fff; font-family: 'Playfair Display', serif;
          font-size: 20px; font-weight: 700;
        }
        .appt-topbar-sub { color: rgba(255,255,255,0.6); font-size: 12px; margin-top: 2px; }
  
        /* body */
        .appt-body { max-width: 720px; margin: 0 auto; padding: 36px 24px 60px; }
  
        .appt-section-header {
          display: flex; align-items: baseline; gap: 12px; margin-bottom: 24px;
        }
        .appt-section-title {
          font-family: 'Playfair Display', serif;
          font-size: 22px; font-weight: 700; color: #0B4F6C;
        }
        .appt-count-badge {
          background: rgba(11,79,108,0.1); border: 1px solid rgba(11,79,108,0.15);
          color: #0B4F6C; border-radius: 100px;
          padding: 3px 12px; font-size: 12px; font-weight: 700;
        }
  
        /* empty state */
        .appt-empty {
          text-align: center; padding: 64px 20px; color: #8FA3AE;
        }
        .appt-empty-icon { font-size: 48px; margin-bottom: 14px; }
        .appt-empty-msg { font-size: 15px; font-weight: 500; }
        .appt-empty-sub { font-size: 13px; margin-top: 6px; }
  
        /* appointment card */
        .appt-card {
          background: #fff; border-radius: 18px;
          border: 1.5px solid #e4eff5;
          box-shadow: 0 2px 8px rgba(11,79,108,0.05);
          margin-bottom: 16px; overflow: hidden;
          transition: box-shadow 0.18s;
        }
        .appt-card:hover { box-shadow: 0 8px 28px rgba(11,79,108,0.11); }
  
        /* coloured left stripe based on status */
        .appt-card-inner {
          display: flex;
        }
        .appt-stripe {
          width: 5px; flex-shrink: 0;
        }
        .appt-stripe.approved  { background: #22c55e; }
        .appt-stripe.pending   { background: #f59e0b; }
        .appt-stripe.rejected  { background: #E8604C; }
        .appt-stripe.completed { background: #0B4F6C; }
        .appt-stripe.default   { background: #d6eaf2; }
  
        .appt-card-body { flex: 1; padding: 20px 22px; }
  
        /* card top row */
        .appt-card-top {
          display: flex; align-items: center; gap: 14px; margin-bottom: 14px;
        }
        .appt-avatar {
          width: 46px; height: 46px; border-radius: 13px;
          background: linear-gradient(135deg, #d9eef5, #b4dae8);
          display: flex; align-items: center; justify-content: center;
          font-size: 20px; flex-shrink: 0;
        }
        .appt-doctor-label {
          font-size: 11px; font-weight: 600; color: #8FA3AE;
          text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 3px;
        }
        .appt-doctor-id {
          font-size: 14px; font-weight: 700; color: #0d2e3f;
          font-family: 'Inter', sans-serif;
        }
  
        /* status pill */
        .appt-status {
          margin-left: auto; flex-shrink: 0;
          border-radius: 100px; padding: 4px 12px;
          font-size: 11px; font-weight: 700;
          text-transform: uppercase; letter-spacing: 0.4px;
          display: flex; align-items: center; gap: 5px;
        }
        .appt-status-dot { width: 6px; height: 6px; border-radius: 50%; }
        .status-approved  { background: rgba(34,197,94,0.12);  color: #166534; }
        .status-approved  .appt-status-dot { background: #22c55e; }
        .status-pending   { background: rgba(245,158,11,0.12); color: #92400e; }
        .status-pending   .appt-status-dot { background: #f59e0b; }
        .status-rejected  { background: rgba(232,96,76,0.12);  color: #E8604C; }
        .status-rejected  .appt-status-dot { background: #E8604C; }
        .status-completed { background: rgba(11,79,108,0.1);   color: #0B4F6C; }
        .status-completed .appt-status-dot { background: #0B4F6C; }
  
        .appt-divider { height: 1px; background: #eef3f6; margin: 0 0 14px; }
  
        /* info grid */
        .appt-info-grid {
          display: grid; grid-template-columns: 1fr 1fr; gap: 12px;
          margin-bottom: 14px;
        }
        .appt-info-item { display: flex; flex-direction: column; gap: 3px; }
        .appt-info-label {
          font-size: 10px; font-weight: 700; color: #8FA3AE;
          text-transform: uppercase; letter-spacing: 0.5px;
          display: flex; align-items: center; gap: 4px;
        }
        .appt-info-value { font-size: 13px; font-weight: 600; color: #1a3a4a; }
  
        /* symptoms chip area */
        .appt-symptoms-wrap {
          background: #f7fbfe; border: 1px solid #e4eff5;
          border-radius: 10px; padding: 10px 14px;
        }
        .appt-symptoms-label {
          font-size: 10px; font-weight: 700; color: #8FA3AE;
          text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 5px;
          display: flex; align-items: center; gap: 4px;
        }
        .appt-symptoms-text { font-size: 13px; color: #334; line-height: 1.5; }
      `}</style>
  
      <NavMenu />
  
      <div className="appt-page">
        {/* Top bar */}
        <div className="appt-topbar">
          <div className="appt-topbar-title">My Appointments</div>
          <div className="appt-topbar-sub">Track and manage all your booked appointments</div>
        </div>
  
        <div className="appt-body">
          <div className="appt-section-header">
            <span className="appt-section-title">Your Appointments</span>
            {appointments.length > 0 && (
              <span className="appt-count-badge">{appointments.length} total</span>
            )}
          </div>
  
          {appointments.length === 0 ? (
            <div className="appt-empty">
            
              <p className="appt-empty-msg">No appointments yet</p>
              <p className="appt-empty-sub">Book a doctor from the dashboard to get started.</p>
            </div>
          ) : (
            appointments.map((e) => {
              const status = e.status?.toLowerCase() || "default";
              const statusClass = ["approved","pending","rejected","completed"].includes(status)
                ? status : "default";
  
              return (
                <div key={e._id} className="appt-card">
                  <div className="appt-card-inner">
                    <div className={`appt-stripe ${statusClass}`} />
                    <div className="appt-card-body">
  
                      {/* Top row — doctor + status */}
                      <div className="appt-card-top">
                       
                        <div>
                          <div className="appt-doctor-label">Doctor ID</div>
                          <div className="appt-doctor-id">{e.doctorId}</div>
                        </div>
                        <span className={`appt-status status-${statusClass}`}>
                          <span className="appt-status-dot" />
                          {e.status || "Unknown"}
                        </span>
                      </div>
  
                      <div className="appt-divider" />
  
                      {/* Info grid */}
                      <div className="appt-info-grid">
                        <div className="appt-info-item">
                          
                          <span className="appt-info-value">{e.date.split("T")[0] || "—"}</span>
                        </div>
                        <div className="appt-info-item">
                         
                          <span className="appt-info-value">{e.slot || "—"}</span>
                        </div>
                      </div>
  
                      {/* Symptoms */}
                      {e.symptoms && (
                        <div className="appt-symptoms-wrap">
                          
                          <div className="appt-symptoms-text">{e.symptoms}</div>
                        </div>
                      )}
  
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </>
  );



}

export default MyAppointment;



