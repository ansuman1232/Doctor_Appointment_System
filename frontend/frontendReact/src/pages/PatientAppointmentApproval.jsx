import NavMenu from "../utils/NavMenu";
import axios from "axios";
import {useState,useEffect,useContext} from 'react';
import { AuthContext } from "../context/AuthContext";
import { io } from 'socket.io-client';
const socket = io('https://doctor-appointment-system-df1w.onrender.com');


function PatientAppointmentApproval(){
   const [appointments,setAppointments]=useState();
   const {userId} =useContext(AuthContext);
    useEffect(()=>{
        async function fetchAllPendingAppointment(){
            let res=await axios.get(`https://doctor-appointment-system-df1w.onrender.com/api/v1/get-all-pending-appointment/${userId}`)
     
            setAppointments(res.data.appointments);
            
        }
        fetchAllPendingAppointment();

    },[])


   useEffect(()=>{
         /*  Note:- here  socket.io is not required (can be done by moving logic of useEffect-socket.io of setAppointments() to handleDecision )


            When our frontend runs const socket = io('http://localhost:3000/'), it establishes a raw network connection. However, Socket.io does not automatically know who the logged-in user is or what room they belong to.
             If you do not call socket.emit("join_room", userId) from the frontend, your backend's connection listener block:
           "javascriptsocket.on('join_room', (userId) => {
           socket.join(userId); " // <--- This never executes!
         });
        Use code with caution....is never triggered. Because the client never joins the room, the backend's targeted .to(doctorId) message sails right past the client undetected
        
         */
    socket.emit("join_room", userId);
       socket.on("pending_patient_appointment_update",(id)=>{setAppointments((prevApps)=>{
        if(!prevApps)return [];
    
        return prevApps.filter(apps=>apps._id!=id)
       })})

      return ()=>{
       socket.off("pending_patient_appointment_update");
      }
    },[])

    const handleDecision=async (appId,status,patientId,symptoms)=>{
           try{
             let res=await axios.post(`https://doctor-appointment-system-df1w.onrender.com/api/v1/pending-appointment`,{appId,status,patientId,symptoms})
           

           }catch(e){
            alert("Action failed");
            console.log(e);
           }
    }

    

    return (
      <>
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <style>{`
          .approval-page { min-height: 100vh; background: #f0f7fa; font-family: 'Inter', sans-serif; }
    
          /* topbar */
          .approval-topbar {
            background: linear-gradient(135deg, #0B4F6C 0%, #1a8ab5 100%);
            padding: 14px 32px 14px 80px;
            box-shadow: 0 2px 16px rgba(11,79,108,0.18);
          }
          .approval-topbar-title {
            color: #fff; font-family: 'Playfair Display', serif;
            font-size: 20px; font-weight: 700;
          }
          .approval-topbar-sub { color: rgba(255,255,255,0.6); font-size: 12px; margin-top: 2px; }
    
          /* body */
          .approval-body { max-width: 720px; margin: 0 auto; padding: 36px 24px 60px; }
    
          .approval-section-header {
            display: flex; align-items: baseline; gap: 12px; margin-bottom: 24px;
          }
          .approval-section-title {
            font-family: 'Playfair Display', serif;
            font-size: 22px; font-weight: 700; color: #0B4F6C;
          }
          .approval-count-badge {
            background: rgba(232,96,76,0.1); border: 1px solid rgba(232,96,76,0.2);
            color: #E8604C; border-radius: 100px;
            padding: 3px 12px; font-size: 12px; font-weight: 700;
          }
    
          /* empty */
          .approval-empty {
            text-align: center; padding: 64px 20px; color: #8FA3AE;
          }
          .approval-empty-msg { font-size: 15px; font-weight: 500; }
          .approval-empty-sub { font-size: 13px; margin-top: 6px; }
    
          /* card */
          .approval-card {
            background: #fff; border-radius: 18px;
            border: 1.5px solid #e4eff5;
            box-shadow: 0 2px 8px rgba(11,79,108,0.05);
            margin-bottom: 16px; overflow: hidden;
            transition: box-shadow 0.18s;
          }
          .approval-card:hover { box-shadow: 0 8px 28px rgba(11,79,108,0.11); }
    
          .approval-card-inner { display: flex; }
          .approval-stripe { width: 5px; flex-shrink: 0; background: #f59e0b; }
          .approval-card-body { flex: 1; padding: 20px 22px; }
    
          /* card top */
          .approval-card-top {
            display: flex; align-items: center; justify-content: space-between;
            margin-bottom: 14px;
          }
          .approval-patient-label {
            font-size: 11px; font-weight: 600; color: #8FA3AE;
            text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 3px;
          }
          .approval-patient-id {
            font-size: 14px; font-weight: 700; color: #0d2e3f;
          }
          .approval-pending-pill {
            background: rgba(245,158,11,0.12); border: 1px solid rgba(245,158,11,0.25);
            color: #92400e; border-radius: 100px;
            padding: 4px 12px; font-size: 11px; font-weight: 700;
            text-transform: uppercase; letter-spacing: 0.4px;
          }
    
          .approval-divider { height: 1px; background: #eef3f6; margin: 0 0 14px; }
    
          /* info grid */
          .approval-info-grid {
            display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 14px;
          }
          .approval-info-item { display: flex; flex-direction: column; gap: 3px; }
          .approval-info-label {
            font-size: 10px; font-weight: 700; color: #8FA3AE;
            text-transform: uppercase; letter-spacing: 0.5px;
          }
          .approval-info-value { font-size: 13px; font-weight: 600; color: #1a3a4a; }
    
          /* symptoms */
          .approval-symptoms-wrap {
            background: #f7fbfe; border: 1px solid #e4eff5;
            border-radius: 10px; padding: 10px 14px; margin-bottom: 16px;
          }
          .approval-symptoms-label {
            font-size: 10px; font-weight: 700; color: #8FA3AE;
            text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 5px;
          }
          .approval-symptoms-text { font-size: 13px; color: #334; line-height: 1.5; }
    
          /* action buttons */
          .approval-actions { display: flex; gap: 10px; }
          .btn-confirm {
            flex: 1; padding: 11px 0;
            background: #0B4F6C; color: #fff;
            border: none; border-radius: 11px;
            font-size: 13px; font-weight: 700;
            font-family: 'Inter', sans-serif; cursor: pointer;
            transition: background 0.15s, transform 0.15s;
            box-shadow: 0 4px 14px rgba(11,79,108,0.2);
          }
          .btn-confirm:hover { background: #0d6e94; transform: translateY(-1px); }
    
          .btn-cancel {
            flex: 1; padding: 11px 0;
            background: transparent; color: #E8604C;
            border: 1.5px solid #E8604C; border-radius: 11px;
            font-size: 13px; font-weight: 700;
            font-family: 'Inter', sans-serif; cursor: pointer;
            transition: background 0.15s, transform 0.15s;
          }
          .btn-cancel:hover { background: rgba(232,96,76,0.07); transform: translateY(-1px); }
        `}</style>
    
        <NavMenu />
    
        <div className="approval-page">
          <div className="approval-topbar">
            <div className="approval-topbar-title">Appointment Approvals</div>
            <div className="approval-topbar-sub">Review and respond to patient appointment requests</div>
          </div>
    
          <div className="approval-body">
            <div className="approval-section-header">
              <span className="approval-section-title">Pending Requests</span>
              {appointments && appointments.length > 0 && (
                <span className="approval-count-badge">{appointments.length} pending</span>
              )}
            </div>
    
            {!appointments || appointments.length === 0 ? (
              <div className="approval-empty">
                <p className="approval-empty-msg">No pending requests</p>
                <p className="approval-empty-sub">New appointment requests from patients will appear here.</p>
              </div>
            ) : (
              appointments.map((apps) => (
                <div key={apps._id} className="approval-card">
                  <div className="approval-card-inner">
                    <div className="approval-stripe" />
                    <div className="approval-card-body">
    
                      <div className="approval-card-top">
                        <div>
                          <div className="approval-patient-label">Patient ID</div>
                          <div className="approval-patient-id">{apps.patientId}</div>
                        </div>
                        <span className="approval-pending-pill">Pending</span>
                      </div>
    
                      <div className="approval-divider" />
    
                      <div className="approval-info-grid">
                        <div className="approval-info-item">
                          <span className="approval-info-label">Date</span>
                          <span className="approval-info-value">{apps.date.split("T")[0]}</span>
                        </div>
                        <div className="approval-info-item">
                          <span className="approval-info-label">Slot</span>
                          <span className="approval-info-value">{apps.slot}</span>
                        </div>
                      </div>
    
                      {apps.symptoms && (
                        <div className="approval-symptoms-wrap">
                          <div className="approval-symptoms-label">Symptoms</div>
                          <div className="approval-symptoms-text">{apps.symptoms}</div>
                        </div>
                      )}
    
                      <div className="approval-actions">
                        <button
                          className="btn-confirm"
                          onClick={() => handleDecision(apps._id, 'confirmed', apps.patientId, apps.symptoms)}
                        >
                          Confirm
                        </button>
                        <button
                          className="btn-cancel"
                          onClick={() => handleDecision(apps._id, 'cancelled', apps.patientId, apps.symptoms)}
                        >
                          Cancel
                        </button>
                      </div>
    
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </>
    );





}

export default PatientAppointmentApproval;