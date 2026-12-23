import { useState, useEffect, useContext } from 'react';
import { AuthContext } from "../context/AuthContext.jsx";
import {useNavigate,useLocation} from "react-router";

import axios from 'axios';

import NavMenu from '../utils/NavMenu.jsx';

function PatientAppointmentForm(){
    const {state} = useLocation();
const { doctorId } = state;
 const {userId} =useContext(AuthContext);
 const [date,setDate]=useState(null);
 const[slot,setSlot]=useState();
 const[reason ,setReason]=useState('');
 const[res,setRes]=useState();
 const[error,setError]=useState();
 useEffect(()=>{setTimeout(()=>{setError("");setRes("")},4000)},[error,res])

 async function  clickHandler(){

    try{
        let response=await axios.post("https://doctor-appointment-system-df1w.onrender.com/api/v1/create_appointment", {doctorId,patientId:userId,date,slot, symptoms:reason})
       setRes(response.data.message)
       console.log(response.data.message)
      }
        catch(e){
          setError(e.response.data.error)
          console.log(e.response.data.error);
        }


 }



   

    return (
      <>
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <style>{`
          .req-page { min-height: 100vh; background: #f0f7fa; font-family: 'Inter', sans-serif; }
    
          /* topbar */
          .req-topbar {
            background: linear-gradient(135deg, #0B4F6C 0%, #1a8ab5 100%);
            padding: 14px 32px 14px 80px;
            box-shadow: 0 2px 16px rgba(11,79,108,0.18);
          }
          .req-topbar-title {
            color: #fff; font-family: 'Playfair Display', serif;
            font-size: 20px; font-weight: 700;
          }
          .req-topbar-sub { color: rgba(255,255,255,0.6); font-size: 12px; margin-top: 2px; }
    
          /* body */
          .req-body { max-width: 560px; margin: 0 auto; padding: 36px 24px 60px; }
          .req-section-title {
            font-family: 'Playfair Display', serif;
            font-size: 22px; font-weight: 700; color: #0B4F6C; margin-bottom: 6px;
          }
          .req-section-sub { font-size: 13px; color: #8FA3AE; margin-bottom: 28px; }
    
          /* card */
          .req-card {
            background: #fff; border-radius: 18px;
            border: 1.5px solid #e4eff5;
            box-shadow: 0 2px 8px rgba(11,79,108,0.05);
            padding: 28px; position: relative; overflow: hidden;
          }
          .req-card::before {
            content: ''; position: absolute; top: 0; left: 0; right: 0; height: 4px;
            background: linear-gradient(90deg, #0B4F6C, #1a8ab5);
          }
    
          /* fields */
          .req-fields { display: flex; flex-direction: column; gap: 20px; }
    
          .req-field { display: flex; flex-direction: column; gap: 6px; }
          .req-label {
            font-size: 12px; font-weight: 700; color: #8FA3AE;
            text-transform: uppercase; letter-spacing: 0.5px;
          }
          .req-label span { color: #E8604C; margin-left: 2px; }
    
          /* native date input */
          .req-date-input, .req-select, .req-textarea {
            background: #f7fbfe;
            border: 1.5px solid #d6eaf2;
            border-radius: 11px;
            padding: 11px 14px;
            font-size: 14px; color: #1a3a4a;
            font-family: 'Inter', sans-serif;
            outline: none; width: 100%; box-sizing: border-box;
            transition: border-color 0.18s, background 0.18s;
          }
          .req-date-input:focus, .req-select:focus, .req-textarea:focus {
            border-color: #0B4F6C; background: #fff;
          }
          .req-date-input::placeholder,
          .req-textarea::placeholder { color: #b0c4cf; }
    
          /* select custom arrow */
          .req-select-wrap { position: relative; }
          .req-select-wrap::after {
            content: '▾'; position: absolute; right: 13px; top: 50%;
            transform: translateY(-50%); color: #8FA3AE;
            font-size: 13px; pointer-events: none;
          }
          .req-select { appearance: none; cursor: pointer; }
    
          /* date display chip */
          .req-date-chip {
            display: inline-flex; align-items: center; gap: 6px;
            background: rgba(11,79,108,0.08); border: 1px solid rgba(11,79,108,0.15);
            border-radius: 8px; padding: 5px 12px;
            font-size: 12px; font-weight: 600; color: #0B4F6C;
            margin-top: 8px;
          }
    
          .req-textarea { resize: vertical; min-height: 110px; line-height: 1.6; }
    
          /* submit */
          .req-submit {
            width: 100%; padding: 14px;
            background: #E8604C; color: #fff;
            border: none; border-radius: 13px;
            font-size: 15px; font-weight: 700;
            font-family: 'Inter', sans-serif; cursor: pointer;
            box-shadow: 0 6px 24px rgba(232,96,76,0.35);
            transition: background 0.15s, transform 0.15s;
            margin-top: 8px;
          }
          .req-submit:hover { background: #d4503d; transform: translateY(-1px); }
    
          /* feedback */
          .req-feedback {
            display: flex; align-items: center; gap: 8px;
            padding: 12px 16px; border-radius: 11px;
            font-size: 13px; font-weight: 500; margin-top: 16px;
          }
          .req-feedback.success {
            background: rgba(34,197,94,0.1); border: 1px solid rgba(34,197,94,0.25); color: #166534;
          }
          .req-feedback.error {
            background: rgba(232,96,76,0.1); border: 1px solid rgba(232,96,76,0.25); color: #E8604C;
          }
        `}</style>
    
        <NavMenu />
    
        <div className="req-page">
          <div className="req-topbar">
            <div className="req-topbar-title">Book Appointment</div>
            <div className="req-topbar-sub">Send your appointment request to the doctor</div>
          </div>
    
          <div className="req-body">
            <div className="req-section-title">Request an Appointment</div>
            <p className="req-section-sub">Fill in your preferred date, time slot, and describe your symptoms.</p>
    
            <div className="req-card">
              <div className="req-fields">
    
                {/* Date */}
                <div className="req-field">
                  <label className="req-label">Preferred Date <span>*</span></label>
                  <input
                    type="date"
                    className="req-date-input"
                    value={date}
                    min={new Date().toISOString().split("T")[0]}
                    onChange={(e) => setDate(e.target.value)}
                  />
                  {date && (
                    <span className="req-date-chip">
                      Selected: {date.format ? date.format('YYYY-MM-DD') : date}
                    </span>
                  )}
                </div>
    
                {/* Slot */}
                <div className="req-field">
                  <label className="req-label">Time Slot <span>*</span></label>
                  <div className="req-select-wrap">
                    <select
                      className="req-select"
                      value={slot}
                      onChange={(e) => setSlot(e.target.value)}
                    >
                      <option value="">Select a time slot</option>
                      {Array.from({ length: 24 }, (_, i) => (
                        <option key={i} value={String(i)}>
                          {String(i).padStart(2, "0")}:00 — {String(i + 1).padStart(2, "0")}:00
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
    
                {/* Reason / Symptoms */}
                <div className="req-field">
                  <label className="req-label">Symptoms / Reason <span>*</span></label>
                  <textarea
                    className="req-textarea"
                    value={reason}
                    placeholder="Describe your symptoms or reason for the visit..."
                    onChange={(e) => setReason(e.target.value)}
                  />
                </div>
    
                {/* Submit */}
                <button
                  className="req-submit"
                  onClick={() => clickHandler()}
                >
                  Send Request
                </button>
    
              </div>
            </div>
    
            {res && <div className="req-feedback success">✓ {res}</div>}
            {error && <div className="req-feedback error">⚠ {error}</div>}
          </div>
        </div>
      </>
    );





}


export default PatientAppointmentForm;