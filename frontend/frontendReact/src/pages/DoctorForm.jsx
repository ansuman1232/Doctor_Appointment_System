import NavMenu from "../utils/NavMenu";
import axios from 'axios'
import { AuthContext } from "../context/AuthContext";
import { useContext,useState,useEffect } from "react";


function DoctorForm(){
  const {userId}=useContext(AuthContext)
  const [spec,setSpec]=useState("");
  const [exp,setExp]=useState(0);
  const [cost,setCost]=useState(0);
  const [quali,setQuali]=useState('');
  const [error,setError]=useState('');
  const [res,setRes]=useState('');
  const [day,setDay]=useState('');
  const [slotStart,setSlotStart]=useState('');
  const [slotEnd,setSlotEnd]=useState('');
const[contact,setContact]=useState('');
   useEffect(()=>{setTimeout(()=>{setError("");setRes("")},4000)},[error,res])


  const [avail, setAvail] = useState({
   'Monday': {   slots: [] },
  'Tuesday' : {   slots: [] },
     'Wednesday': {   slots: [] },
   'Thrusday': {   slots: [] },
   'Friday': {   slots: [] },
   'Saturday': {   slots: [] },
   'Sunday': {   slots: [] }
  
});
  const handleClick= async ()=>{

    try{
    let response=await axios.post("https://doctor-appointment-system-df1w.onrender.com/api/v1/create-doctor-application", {contact,userId,spec,cost,exp,quali,avail})
   setRes(response.data.message)
   console.log(response.data.message)
  }
    catch(e){
      setError(e.response.data.error)
      console.log(e.response.data.error);
    }
  }


  const addSlot = () => {
    const updated = {...avail};
    let slot=`${slotStart}-${slotEnd}`
    updated[day].slots.push(slot);
    
    setAvail(updated);
    console.log(avail)
  };

  
 
  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <style>{`
        .dform-page {
          min-height: 100vh;
          background: #f0f7fa;
          font-family: 'Inter', sans-serif;
        }
        .dform-topbar {
          background: linear-gradient(135deg, #0B4F6C 0%, #1a8ab5 100%);
          padding: 14px 32px 14px 80px;
          box-shadow: 0 2px 16px rgba(11,79,108,0.18);
        }
        .dform-topbar-title {
          color: #fff; font-family: 'Playfair Display', serif;
          font-size: 20px; font-weight: 700;
        }
        .dform-topbar-sub { color: rgba(255,255,255,0.6); font-size: 12px; margin-top: 2px; }
  
        .dform-body {
          max-width: 680px; margin: 0 auto; padding: 36px 24px 60px;
        }
  
        /* section title */
        .dform-section-title {
          font-family: 'Playfair Display', serif;
          font-size: 22px; font-weight: 700; color: #0B4F6C;
          margin-bottom: 6px;
        }
        .dform-section-sub { font-size: 13px; color: #8FA3AE; margin-bottom: 28px; }
  
        /* card */
        .dform-card {
          background: #fff; border-radius: 18px;
          border: 1.5px solid #e4eff5;
          box-shadow: 0 2px 8px rgba(11,79,108,0.05);
          padding: 28px; margin-bottom: 20px;
          position: relative; overflow: hidden;
        }
        .dform-card::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 4px;
          background: linear-gradient(90deg, #0B4F6C, #1a8ab5);
        }
        .dform-card-title {
          font-size: 13px; font-weight: 700; color: #0B4F6C;
          text-transform: uppercase; letter-spacing: 0.6px;
          margin-bottom: 18px; display: flex; align-items: center; gap: 8px;
        }
  
        /* field grid */
        .dform-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .dform-grid.single { grid-template-columns: 1fr; }
  
        .dform-field { display: flex; flex-direction: column; gap: 6px; }
        .dform-label {
          font-size: 12px; font-weight: 600; color: #8FA3AE;
          text-transform: uppercase; letter-spacing: 0.5px;
        }
        .dform-label span { color: #E8604C; margin-left: 2px; }
  
        .dform-input, .dform-select {
          background: #f7fbfe;
          border: 1.5px solid #d6eaf2;
          border-radius: 11px;
          padding: 11px 14px;
          font-size: 14px; color: #1a3a4a;
          font-family: 'Inter', sans-serif;
          outline: none;
          transition: border-color 0.18s, background 0.18s;
          width: 100%; box-sizing: border-box;
          appearance: none;
        }
        .dform-input:focus, .dform-select:focus {
          border-color: #0B4F6C; background: #fff;
        }
        .dform-input::placeholder { color: #b0c4cf; }
  
        /* select wrapper for custom arrow */
        .dform-select-wrap { position: relative; }
        .dform-select-wrap::after {
          content: '▾'; position: absolute; right: 13px; top: 50%;
          transform: translateY(-50%); color: #8FA3AE;
          font-size: 13px; pointer-events: none;
        }
  
        /* availability section */
        .avail-row {
          display: grid; grid-template-columns: 2fr 1fr 1fr auto;
          gap: 12px; align-items: end;
        }
        .btn-add-slot {
          padding: 11px 18px;
          background: #0B4F6C; color: #fff;
          border: none; border-radius: 11px;
          font-size: 13px; font-weight: 700;
          font-family: 'Inter', sans-serif;
          cursor: pointer; white-space: nowrap;
          transition: background 0.15s, transform 0.15s;
          display: flex; align-items: center; gap: 6px;
        }
        .btn-add-slot:hover { background: #0d6e94; transform: translateY(-1px); }
  
        /* added slots preview */
        .slots-preview { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
        .slot-tag {
          background: #eef6fb; border: 1px solid #cde5f0;
          color: #0B4F6C; border-radius: 8px;
          padding: 5px 12px; font-size: 12px; font-weight: 600;
          display: flex; align-items: center; gap: 6px;
        }
  
        /* submit btn */
        .dform-submit {
          width: 100%; padding: 14px;
          background: #E8604C; color: #fff;
          border: none; border-radius: 13px;
          font-size: 15px; font-weight: 700;
          font-family: 'Inter', sans-serif;
          cursor: pointer;
          box-shadow: 0 6px 24px rgba(232,96,76,0.35);
          transition: background 0.15s, transform 0.15s;
          margin-top: 4px;
        }
        .dform-submit:hover { background: #d4503d; transform: translateY(-1px); }
  
        /* feedback */
        .dform-feedback {
          display: flex; align-items: center; gap: 8px;
          padding: 12px 16px; border-radius: 11px;
          font-size: 13px; font-weight: 500; margin-top: 16px;
        }
        .dform-feedback.success {
          background: rgba(34,197,94,0.1); border: 1px solid rgba(34,197,94,0.25); color: #166534;
        }
        .dform-feedback.error {
          background: rgba(232,96,76,0.1); border: 1px solid rgba(232,96,76,0.25); color: #E8604C;
        }
      `}</style>
  
      <NavMenu />
  
      <div className="dform-page">
        {/* Top bar */}
        <div className="dform-topbar">
          <div className="dform-topbar-title">Doctor Application</div>
          <div className="dform-topbar-sub">Fill in your details to apply as a doctor on MediBook</div>
        </div>
  
        <div className="dform-body">
          <div className="dform-section-title">Apply as a Doctor</div>
          <p className="dform-section-sub">Your application will be reviewed by an admin before approval.</p>
  
          {/* Professional Details */}
          <div className="dform-card">
            <div className="dform-card-title">Professional Details</div>
            <div className="dform-grid">
              <div className="dform-field">
                <label className="dform-label">Specialization <span>*</span></label>
                <input
                  className="dform-input"
                  placeholder="e.g. Cardiologist"
                  value={spec}
                  onChange={(e) => setSpec(e.target.value)}
                />
              </div>
              <div className="dform-field">
                <label className="dform-label">Experience (years) <span>*</span></label>
                <input
                  className="dform-input"
                  placeholder="e.g. 5"
                  type="number"
                  value={exp}
                  onChange={(e) => setExp(e.target.value)}
                />
              </div>
              <div className="dform-field">
                <label className="dform-label">Contact Number <span>*</span></label>
                <input
                  className="dform-input"
                  placeholder="e.g. 9876543210"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                />
              </div>
              <div className="dform-field">
                <label className="dform-label">Consultation Cost <span>*</span></label>
                <input
                  className="dform-input"
                  placeholder="e.g. 500"
                  type="number"
                  value={cost}
                  onChange={(e) => setCost(e.target.value)}
                />
              </div>
              <div className="dform-field" style={{ gridColumn: "1 / -1" }}>
                <label className="dform-label">Qualification / Resume Link</label>
                <input
                  className="dform-input"
                  placeholder="Paste a link to your resume or degree"
                  value={quali}
                  onChange={(e) => setQuali(e.target.value)}
                />
              </div>
            </div>
          </div>
  
          {/* Availability */}
          <div className="dform-card">
            <div className="dform-card-title"> Set Availability</div>
            <div className="avail-row">
              {/* Day */}
              <div className="dform-field">
                <label className="dform-label">Day</label>
                <div className="dform-select-wrap">
                  <select className="dform-select" value={day} onChange={(e) => setDay(e.target.value)}>
                    <option value="">Select day</option>
                    {["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
              </div>
  
              {/* Start slot */}
              <div className="dform-field">
                <label className="dform-label">Start (hr)</label>
                <div className="dform-select-wrap">
                  <select className="dform-select" value={slotStart} onChange={(e) => setSlotStart(e.target.value)}>
                    <option value="">--</option>
                    {Array.from({length: 24}, (_, i) => (
                      <option key={i} value={String(i)}>
                        {String(i).padStart(2,"0")}:00
                      </option>
                    ))}
                  </select>
                </div>
              </div>
  
              {/* End slot */}
              <div className="dform-field">
                <label className="dform-label">End (hr)</label>
                <div className="dform-select-wrap">
                  <select className="dform-select" value={slotEnd} onChange={(e) => setSlotEnd(e.target.value)}>
                    <option value="">--</option>
                    {Array.from({length: 24}, (_, i) => (
                      <option key={i} value={String(i)}>
                        {String(i).padStart(2,"0")}:00
                      </option>
                    ))}
                  </select>
                </div>
              </div>
  
              <button className="btn-add-slot" onClick={() => addSlot()}>
                + Add
              </button>
            </div>
  
            {/* Slots preview — render if you have a `slots` or similar state to show added slots */}
            {Object.entries(avail).some(([_, v]) => v.slots.length > 0) && (
  <div style={{ marginTop: "18px" }}>
    <div className="dform-label" style={{ marginBottom: "10px" }}>Added Slots</div>
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      {Object.entries(avail).map(([dayName, { slots }]) =>
        slots.length > 0 && (
          <div key={dayName} style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            <span style={{
              fontSize: "12px", fontWeight: "700", color: "#0B4F6C",
              background: "#d9eef5", borderRadius: "7px",
              padding: "4px 10px", minWidth: "90px", textAlign: "center"
            }}>
              {dayName}
            </span>
            <div className="slots-preview" style={{ margin: 0 }}>
              {slots.map((slot, i) => (
                <span key={i} className="slot-tag">
                 {slot}
                </span>
              ))}
            </div>
          </div>
        )
      )}
    </div>
  </div>
)}
          </div>
  
          {/* Submit */}
          <button className="dform-submit" onClick={() => handleClick()}>
            Submit Application →
          </button>
  
          {res && (
            <div className="dform-feedback success">
              ✓ {res}
            </div>
          )}
          {error && (
            <div className="dform-feedback error">
              ⚠ {error}
            </div>
          )}
        </div>
      </div>
    </>
  );







}

export default DoctorForm;