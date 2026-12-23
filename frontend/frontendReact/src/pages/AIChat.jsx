import NavMenu from "../utils/NavMenu";
import TextareaAutosize from '@mui/material/TextareaAutosize';
import {useState,useEffect} from 'react';
import axios from "axios";
import Button from "@mui/material/Button";

function AIChat(){
  const [userInput,setUserInput]=useState("");
   const [res, setRes] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
   
    useEffect(()=>{setTimeout(()=>setError(""),3000)},[error])


   async function onSubmit(){
    try{
      setLoading(true)
       let response=await axios.post("https://doctor-appointment-system-df1w.onrender.com/api/v1/chatbot", {userInput})
       console.log(response);
       setLoading(false)
       setRes(response.data)
    }
    catch(e){
      
      setError(e.response.data.message)
      setLoading(false)
    }
   }



//   return(
//     <>
//     <NavMenu/>
//     <div style={{postion:"relative",left:"10vh"}}>
//     <h1>AIChat</h1>
//     <TextareaAutosize
//   aria-label="minimum height"
//   minRows={4}
//   placeholder="Please enter your symptoms"
//   onChange={(e)=>setUserInput(e.target.value)}
//   value={userInput}
//   style={{ width: "70vw" }}
// /><br/>
//  <Button variant="contained" onClick={()=>{onSubmit()}}>Send</Button>
//   {loading && <h2>Analysing...</h2>}
//  {error && <h3 style={{color:"red"}}>{error}</h3>}
//  {res &&
 
//  <div style={{color:"white"}}>
//  <p>{`emergency: ${res.is_emergency}`}</p>
//  <p>{`detected symptoms: ${res.detected_symptoms}`}</p>
//  <p>{`predicted condition: ${res.predicted_condition}`}</p>
//  <p>{`detected symptoms: ${res.detected_symptoms}`}</p>
//  <p>{`confidence level: ${res.confidence_level}`}</p>
//  <p>{`recommended specialist: ${res.recommended_specialist}`}</p>
//  <p>{`next steps: ${res.next_steps}`}</p>
// <p>{`disclaimer: ${res.medical_disclaimer}`}</p>
//  <Button variant="contained" onClick={()=>{setRes()}}>Reset</Button>
//  </div>
//  }
//     </div>
//     </>
//   )

return (
  <>
    <link
      href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
    <style>{`
      .ai-page {
        min-height: 100vh;
        background: #f0f7fa;
        font-family: 'Inter', sans-serif;
      }

      /* ── topbar ── */
      .ai-topbar {
        background: linear-gradient(135deg, #0B4F6C 0%, #1a8ab5 100%);
        padding: 14px 32px 14px 80px;
        box-shadow: 0 2px 16px rgba(11,79,108,0.18);
      }
      .ai-topbar-title {
        color: #fff; font-family: 'Playfair Display', serif;
        font-size: 20px; font-weight: 700;
        display: flex; align-items: center; gap: 10px;
      }
      .ai-topbar-sub { color: rgba(255,255,255,0.6); font-size: 12px; margin-top: 2px; }

      /* ── body ── */
      .ai-body { max-width: 760px; margin: 0 auto; padding: 36px 24px 60px; }

      /* ── input card ── */
      .ai-input-card {
        background: #fff; border-radius: 18px;
        border: 1.5px solid #e4eff5;
        box-shadow: 0 2px 8px rgba(11,79,108,0.05);
        padding: 26px; margin-bottom: 24px;
        position: relative; overflow: hidden;
      }
      .ai-input-card::before {
        content: ''; position: absolute; top: 0; left: 0; right: 0; height: 4px;
        background: linear-gradient(90deg, #0B4F6C, #1a8ab5);
      }
      .ai-card-label {
        font-size: 12px; font-weight: 700; color: #8FA3AE;
        text-transform: uppercase; letter-spacing: 0.6px;
        margin-bottom: 12px; display: flex; align-items: center; gap: 6px;
      }
      .ai-textarea {
        width: 100%; box-sizing: border-box;
        background: #f7fbfe;
        border: 1.5px solid #d6eaf2;
        border-radius: 12px;
        padding: 14px 16px;
        font-size: 14px; color: #1a3a4a;
        font-family: 'Inter', sans-serif;
        resize: vertical; min-height: 110px;
        outline: none;
        transition: border-color 0.18s, background 0.18s;
        line-height: 1.6;
      }
      .ai-textarea:focus { border-color: #0B4F6C; background: #fff; }
      .ai-textarea::placeholder { color: #b0c4cf; }

      .ai-input-footer {
        display: flex; align-items: center; justify-content: space-between;
        margin-top: 14px; flex-wrap: wrap; gap: 10px;
      }
      .ai-hint {
        font-size: 12px; color: #8FA3AE;
        display: flex; align-items: center; gap: 5px;
      }
      .ai-send-btn {
        padding: 11px 28px;
        background: #E8604C; color: #fff;
        border: none; border-radius: 11px;
        font-size: 14px; font-weight: 700;
        font-family: 'Inter', sans-serif;
        cursor: pointer;
        box-shadow: 0 4px 16px rgba(232,96,76,0.35);
        transition: background 0.15s, transform 0.15s;
        display: flex; align-items: center; gap: 8px;
      }
      .ai-send-btn:hover { background: #d4503d; transform: translateY(-1px); }
      .ai-send-btn:disabled {
        background: #c7d8e0; box-shadow: none; cursor: not-allowed; transform: none;
      }

      /* ── loading ── */
      .ai-loading {
        display: flex; align-items: center; gap: 12px;
        background: #fff; border-radius: 14px;
        border: 1.5px solid #e4eff5;
        padding: 18px 22px; margin-bottom: 20px;
        color: #0B4F6C; font-size: 14px; font-weight: 600;
      }
      .ai-spinner {
        width: 20px; height: 20px; border-radius: 50%;
        border: 2.5px solid #d6eaf2;
        border-top-color: #0B4F6C;
        animation: spin 0.8s linear infinite; flex-shrink: 0;
      }
      @keyframes spin { to { transform: rotate(360deg); } }

      /* ── error ── */
      .ai-error {
        display: flex; align-items: center; gap: 8px;
        background: rgba(232,96,76,0.08);
        border: 1px solid rgba(232,96,76,0.25);
        border-radius: 12px; padding: 13px 16px;
        color: #E8604C; font-size: 13px; font-weight: 500;
        margin-bottom: 20px;
      }

      /* ── result card ── */
      .ai-result-card {
        background: #fff; border-radius: 18px;
        border: 1.5px solid #e4eff5;
        box-shadow: 0 4px 18px rgba(11,79,108,0.08);
        overflow: hidden;
      }
      .ai-result-header {
        background: linear-gradient(135deg, #0B4F6C, #1a8ab5);
        padding: 18px 24px;
        display: flex; align-items: center; justify-content: space-between;
        flex-wrap: wrap; gap: 10px;
      }
      .ai-result-header-title {
        color: #fff; font-family: 'Playfair Display', serif;
        font-size: 18px; font-weight: 700;
        display: flex; align-items: center; gap: 8px;
      }
      .ai-reset-btn {
        background: rgba(255,255,255,0.15);
        border: 1px solid rgba(255,255,255,0.25);
        color: #fff; border-radius: 9px;
        padding: 7px 16px; font-size: 12px; font-weight: 600;
        font-family: 'Inter', sans-serif;
        cursor: pointer; transition: background 0.15s;
      }
      .ai-reset-btn:hover { background: rgba(255,255,255,0.25); }

      /* emergency banner */
      .ai-emergency {
        background: rgba(220,38,38,0.08);
        border-bottom: 1px solid rgba(220,38,38,0.2);
        padding: 12px 24px;
        display: flex; align-items: center; gap: 10px;
        color: #b91c1c; font-size: 13px; font-weight: 700;
      }
      .ai-emergency-icon { font-size: 18px; }
      .ai-safe {
        background: rgba(34,197,94,0.07);
        border-bottom: 1px solid rgba(34,197,94,0.15);
        padding: 12px 24px;
        display: flex; align-items: center; gap: 10px;
        color: #166534; font-size: 13px; font-weight: 600;
      }

      /* result grid */
      .ai-result-body { padding: 22px 24px; }
      .ai-result-grid {
        display: grid; grid-template-columns: 1fr 1fr; gap: 14px;
        margin-bottom: 16px;
      }
      .ai-result-item {
        background: #f7fbfe; border-radius: 12px;
        border: 1px solid #e4eff5; padding: 14px 16px;
      }
      .ai-result-item.full { grid-column: 1 / -1; }
      .ai-result-label {
        font-size: 10px; font-weight: 700; color: #8FA3AE;
        text-transform: uppercase; letter-spacing: 0.6px;
        margin-bottom: 6px; display: flex; align-items: center; gap: 5px;
      }
      .ai-result-value {
        font-size: 14px; font-weight: 600; color: #1a3a4a; line-height: 1.5;
      }

      /* confidence bar */
      .confidence-bar-wrap {
        background: #e4eff5; border-radius: 100px;
        height: 6px; margin-top: 8px; overflow: hidden;
      }
      .confidence-bar {
        height: 100%; border-radius: 100px;
        background: linear-gradient(90deg, #0B4F6C, #1a8ab5);
        transition: width 0.6s ease;
      }

      /* disclaimer */
      .ai-disclaimer {
        background: rgba(251,191,36,0.08);
        border: 1px solid rgba(251,191,36,0.25);
        border-radius: 12px; padding: 13px 16px;
        display: flex; gap: 10px; align-items: flex-start;
        font-size: 12px; color: #92400e; line-height: 1.6;
        margin-top: 4px;
      }
      .ai-disclaimer-icon { font-size: 15px; flex-shrink: 0; margin-top: 1px; }
    `}</style>

    <NavMenu />

    <div className="ai-page">
      {/* Top bar */}
      <div className="ai-topbar">
        <div className="ai-topbar-title"> AI Symptom Checker</div>
        <div className="ai-topbar-sub">Describe your symptoms and get an instant analysis</div>
      </div>

      <div className="ai-body">

        {/* Input card — hide when result is shown */}
        {!res && (
          <div className="ai-input-card">
            <div className="ai-card-label"> Describe your symptoms</div>
            <textarea
              className="ai-textarea"
              placeholder="e.g. I have a severe headache, fever of 102°F, and stiff neck since yesterday..."
              onChange={(e) => setUserInput(e.target.value)}
              value={userInput}
            />
            <div className="ai-input-footer">
              <span className="ai-hint">
                 Your input is private and not stored
              </span>
              <button
                className="ai-send-btn"
                onClick={() => onSubmit()}
                disabled={!userInput?.trim() || loading}
              >
                {loading ? "Analysing..." : "Analyse Symptoms →"}
              </button>
            </div>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="ai-loading">
            <div className="ai-spinner" />
            Analysing your symptoms, please wait…
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="ai-error">
             {error}
          </div>
        )}

        {/* Result */}
        {res && (
          <div className="ai-result-card">
            {/* Header */}
            <div className="ai-result-header">
              <span className="ai-result-header-title"> Analysis Report</span>
              <button className="ai-reset-btn" onClick={() => setRes()}>
                ← New Analysis
              </button>
            </div>

            {/* Emergency banner */}
            {res.is_emergency ? (
              <div className="ai-emergency">
               
                Emergency detected — please seek immediate medical attention!
              </div>
            ) : (
              <div className="ai-safe">
                
                No emergency detected — follow the steps below
              </div>
            )}

            <div className="ai-result-body">
              <div className="ai-result-grid">

                {/* Detected symptoms */}
                <div className="ai-result-item">
                  <div className="ai-result-label"> Detected Symptoms</div>
                  <div className="ai-result-value">{res.detected_symptoms}</div>
                </div>

                {/* Predicted condition */}
                <div className="ai-result-item">
                  <div className="ai-result-label"> Predicted Condition</div>
                  <div className="ai-result-value">{res.predicted_condition}</div>
                </div>

                {/* Confidence */}
                <div className="ai-result-item">
                  <div className="ai-result-label"> Confidence Level</div>
                  <div className="ai-result-value">{res.confidence_level}</div>
                  <div className="confidence-bar-wrap">
                    <div
                      className="confidence-bar"
                      style={{
                        width: typeof res.confidence_level === "string"
                          ? res.confidence_level
                          : `${res.confidence_level}%`
                      }}
                    />
                  </div>
                </div>

                {/* Recommended specialist */}
                <div className="ai-result-item">
                  <div className="ai-result-label"> Recommended Specialist</div>
                  <div className="ai-result-value">{res.recommended_specialist}</div>
                </div>

                {/* Next steps — full width */}
                <div className="ai-result-item full">
                  <div className="ai-result-label">Next Steps</div>
                  <div className="ai-result-value">{res.next_steps}</div>
                </div>

              </div>

              {/* Disclaimer */}
              <div className="ai-disclaimer">
               
                <span>{res.medical_disclaimer}</span>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  </>
);






}

export default AIChat;