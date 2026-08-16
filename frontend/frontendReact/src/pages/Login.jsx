// import Button from '@mui/material/Button';
// import TextField from '@mui/material/TextField';
// import ButtonGroup from '@mui/material/ButtonGroup';

// import {AuthContext} from "../context/AuthContext.jsx";

// import { useState,useContext } from 'react';
// function Login(){
//     const [isLogin,setLogin] =useState(false);
//     const [username,setUsername]=useState("");
//      const [password,setPassword]=useState("");
//      const [email,setEmail]=useState("");
//      const {handleLogin,error,handleRegister}=useContext(AuthContext);

//     const toggleOnClick= ()=>{
//         setLogin(!isLogin);
//     } 

    

//     return (<>
//       <div>
//                <ButtonGroup  aria-label="Basic button group">
//                   <Button onClick={()=>toggleOnClick()} variant={isLogin ? "contained":"outlined"}>Login</Button>
//                   <Button  onClick={()=>toggleOnClick()} variant={isLogin ?"outlined": "contained"}>Register</Button>
                 
//                 </ButtonGroup><br/>

//        <TextField id="filled-basic" label="username" style={{color:"white",borderColor:"white"}} onChange={(e)=>{setUsername(e.target.value)}} variant="filled" /><br/>
//      <TextField id="filled-basic" label="Password"  type="password" onChange={(e)=>{setPassword(e.target.value)}} variant="filled" /><br/>
//   { !isLogin &&   <TextField id="filled-basic" label="email"  onChange={(e)=>{setEmail(e.target.value)}} variant="filled" />}<br/>
//        <Button variant='contained' onClick={isLogin?()=>{handleLogin(username,password)}:()=>handleRegister(username,password,email)}>{isLogin?"login":"Register"}</Button>
//       </div>
//      <p style={{color:"red"}}>{error}</p> 
//        </>)

   
// }

// export default Login;


import { useState, useContext } from 'react';
import { AuthContext } from "../context/AuthContext.jsx";

function Login() {
  const [isLogin, setLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { handleLogin, error, handleRegister } = useContext(AuthContext);

  const toggleOnClick = () => {
    setLogin(!isLogin);
  };

  const s = {
    page: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0B4F6C 0%, #0d6e94 50%, #1a8ab5 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Inter', sans-serif",
      position: "relative",
      overflow: "hidden",
      padding: "24px",
      boxSizing: "border-box",
    },
    bgCircle1: {
      position: "absolute", width: "500px", height: "500px",
      borderRadius: "50%", background: "rgba(255,255,255,0.04)",
      top: "-180px", left: "-120px", pointerEvents: "none",
    },
    bgCircle2: {
      position: "absolute", width: "350px", height: "350px",
      borderRadius: "50%", background: "rgba(232,96,76,0.08)",
      bottom: "-100px", right: "-80px", pointerEvents: "none",
    },
    card: {
      position: "relative",
      zIndex: 5,
      background: "rgba(255,255,255,0.07)",
      backdropFilter: "blur(24px)",
      border: "1px solid rgba(255,255,255,0.14)",
      borderRadius: "24px",
      padding: "44px 40px",
      width: "100%",
      maxWidth: "420px",
      boxSizing: "border-box",
      boxShadow: "0 24px 64px rgba(0,0,0,0.25)",
    },
    logoRow: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      marginBottom: "32px",
    },
    logoIcon: {
      width: "36px", height: "36px",
      background: "#E8604C",
      borderRadius: "10px",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: "18px",
    },
    logoText: {
      color: "#ffffff",
      fontSize: "18px",
      fontFamily: "'Playfair Display', serif",
      fontWeight: "700",
    },
    heading: {
      color: "#ffffff",
      fontSize: "26px",
      fontFamily: "'Playfair Display', serif",
      fontWeight: "700",
      marginBottom: "6px",
      letterSpacing: "-0.5px",
    },
    subheading: {
      color: "rgba(255,255,255,0.55)",
      fontSize: "14px",
      marginBottom: "32px",
      lineHeight: "1.5",
    },
    tabs: {
      display: "flex",
      background: "rgba(255,255,255,0.07)",
      borderRadius: "12px",
      padding: "4px",
      marginBottom: "28px",
      border: "1px solid rgba(255,255,255,0.1)",
    },
    tab: (active) => ({
      flex: 1,
      padding: "10px",
      borderRadius: "9px",
      border: "none",
      cursor: "pointer",
      fontSize: "14px",
      fontWeight: "600",
      fontFamily: "'Inter', sans-serif",
      transition: "all 0.2s",
      background: active ? "#ffffff" : "transparent",
      color: active ? "#0B4F6C" : "rgba(255,255,255,0.6)",
      boxShadow: active ? "0 2px 8px rgba(0,0,0,0.15)" : "none",
    }),
    fieldGroup: {
      display: "flex",
      flexDirection: "column",
      gap: "16px",
      marginBottom: "24px",
    },
    fieldWrap: {
      display: "flex",
      flexDirection: "column",
      gap: "6px",
    },
    label: {
      color: "rgba(255,255,255,0.7)",
      fontSize: "13px",
      fontWeight: "500",
      letterSpacing: "0.2px",
    },
    inputWrap: {
      position: "relative",
      display: "flex",
      alignItems: "center",
    },
    inputIcon: {
      position: "absolute",
      left: "14px",
      fontSize: "16px",
      color: "rgba(255,255,255,0.4)",
      pointerEvents: "none",
    },
    input: {
      width: "100%",
      background: "rgba(255,255,255,0.08)",
      border: "1px solid rgba(255,255,255,0.14)",
      borderRadius: "12px",
      padding: "12px 14px 12px 42px",
      color: "#ffffff",
      fontSize: "14px",
      fontFamily: "'Inter', sans-serif",
      outline: "none",
      boxSizing: "border-box",
      transition: "border-color 0.2s, background 0.2s",
    },
    eyeBtn: {
      position: "absolute",
      right: "14px",
      background: "none",
      border: "none",
      cursor: "pointer",
      color: "rgba(255,255,255,0.4)",
      fontSize: "16px",
      padding: "0",
      lineHeight: 1,
    },
    submitBtn: {
      width: "100%",
      padding: "14px",
      background: "#E8604C",
      color: "#ffffff",
      border: "none",
      borderRadius: "12px",
      fontSize: "15px",
      fontWeight: "700",
      fontFamily: "'Inter', sans-serif",
      cursor: "pointer",
      letterSpacing: "0.2px",
      boxShadow: "0 6px 24px rgba(232,96,76,0.4)",
      transition: "transform 0.15s, box-shadow 0.15s",
    },
    errorBox: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      background: "rgba(232,96,76,0.15)",
      border: "1px solid rgba(232,96,76,0.35)",
      borderRadius: "10px",
      padding: "10px 14px",
      marginTop: "16px",
    },
    errorText: {
      color: "#ffb3a7",
      fontSize: "13px",
      fontWeight: "500",
    },
    divider: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      margin: "20px 0",
    },
    dividerLine: {
      flex: 1,
      height: "1px",
      background: "rgba(255,255,255,0.1)",
    },
    dividerText: {
      color: "rgba(255,255,255,0.35)",
      fontSize: "12px",
      fontWeight: "500",
    },
    switchText: {
      textAlign: "center",
      color: "rgba(255,255,255,0.5)",
      fontSize: "13px",
      marginTop: "20px",
    },
    switchLink: {
      color: "#E8604C",
      fontWeight: "600",
      cursor: "pointer",
      background: "none",
      border: "none",
      fontSize: "13px",
      fontFamily: "'Inter', sans-serif",
      padding: "0",
      textDecoration: "underline",
      textUnderlineOffset: "2px",
    },
  };

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <style>{`
        .medibook-input:focus {
          border-color: rgba(232,96,76,0.6) !important;
          background: rgba(255,255,255,0.11) !important;
        }
        .medibook-input::placeholder { color: rgba(255,255,255,0.25); }
        .submit-btn:hover { transform: translateY(-1px); box-shadow: 0 10px 32px rgba(232,96,76,0.5) !important; }
        .submit-btn:active { transform: translateY(0); }
        .eye-btn:hover { color: rgba(255,255,255,0.75) !important; }
      `}</style>

      <div style={s.page}>
        <div style={s.bgCircle1} />
        <div style={s.bgCircle2} />

        <div style={s.card}>
          {/* Logo */}
          <div style={s.logoRow}>
            <div style={s.logoIcon}>⚕</div>
            <span style={s.logoText}>Doctor Appointment System</span>
          </div>

          {/* Heading */}
          <h1 style={s.heading}>
            {isLogin ? "Welcome back" : "Create account"}
          </h1>
          <p style={s.subheading}>
            {isLogin
              ? "Sign in to manage your appointments."
              : "Join MediBook and book your first appointment today."}
          </p>

          {/* Tab Toggle */}
          <div style={s.tabs}>
            <button style={s.tab(isLogin)} onClick={() => setLogin(true)}>
              Sign in
            </button>
            <button style={s.tab(!isLogin)} onClick={() => setLogin(false)}>
              Register
            </button>
          </div>

          {/* Fields */}
          <div style={s.fieldGroup}>
            <div style={s.fieldWrap}>
              <label style={s.label}>Username</label>
              <div style={s.inputWrap}>
                <span style={s.inputIcon}>👤</span>
                <input
                  className="medibook-input"
                  style={s.input}
                  type="text"
                  placeholder="e.g. john_doe"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            </div>

            {!isLogin && (
              <div style={s.fieldWrap}>
                <label style={s.label}>Email address</label>
                <div style={s.inputWrap}>
                  <span style={s.inputIcon}>✉</span>
                  <input
                    className="medibook-input"
                    style={s.input}
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
            )}

            <div style={s.fieldWrap}>
              <label style={s.label}>Password</label>
              <div style={s.inputWrap}>
                <span style={s.inputIcon}>🔒</span>
                <input
                  className="medibook-input"
                  style={{ ...s.input, paddingRight: "44px" }}
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  className="eye-btn"
                  style={s.eyeBtn}
                  onClick={() => setShowPassword(!showPassword)}
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "hide" : "show"}
                </button>
              </div>
            </div>
          </div>

          {/* Submit */}
          <button
            className="submit-btn"
            style={s.submitBtn}
            onClick={
              isLogin
                ? () => handleLogin(username, password)
                : () => handleRegister(username, password, email)
            }
          >
            {isLogin ? "Sign in →" : "Create account →"}
          </button>

          {/* Error */}
          {error && (
            <div style={s.errorBox}>
              <span>⚠️</span>
              <span style={s.errorText}>{error}</span>
            </div>
          )}

          {/* Switch mode */}
          <p style={s.switchText}>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button style={s.switchLink} onClick={toggleOnClick}>
              {isLogin ? "Register" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    </>
  );
}

export default Login;