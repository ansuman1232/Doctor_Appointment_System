
import { Link } from 'react-router';

function LandingPage() {
  const styles = {
    page: {
      fontFamily: "'Inter', sans-serif",
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0B4F6C 0%, #0d6e94 50%, #1a8ab5 100%)",
      position: "relative",
      overflow: "hidden",
    },
    bgCircle1: {
      position: "absolute",
      width: "600px",
      height: "600px",
      borderRadius: "50%",
      background: "rgba(255,255,255,0.04)",
      top: "-150px",
      left: "-150px",
      pointerEvents: "none",
    },
    bgCircle2: {
      position: "absolute",
      width: "400px",
      height: "400px",
      borderRadius: "50%",
      background: "rgba(232,96,76,0.08)",
      bottom: "-100px",
      right: "10%",
      pointerEvents: "none",
    },
    bgCircle3: {
      position: "absolute",
      width: "250px",
      height: "250px",
      borderRadius: "50%",
      background: "rgba(255,255,255,0.05)",
      top: "40%",
      left: "30%",
      pointerEvents: "none",
    },
    nav: {
      position: "relative",
      zIndex: 10,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "24px 48px",
    },
    logo: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      textDecoration: "none",
    },
    logoIcon: {
      width: "38px",
      height: "38px",
      background: "#E8604C",
      borderRadius: "10px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "20px",
    },
    logoText: {
      color: "#ffffff",
      fontSize: "20px",
      fontFamily: "'Playfair Display', serif",
      fontWeight: "700",
      letterSpacing: "-0.3px",
    },
    navLinks: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    navLink: {
      color: "rgba(255,255,255,0.8)",
      textDecoration: "none",
      fontSize: "14px",
      fontWeight: "500",
      padding: "8px 20px",
      borderRadius: "8px",
      transition: "all 0.2s",
      letterSpacing: "0.2px",
    },
    navLinkPrimary: {
      color: "#ffffff",
      textDecoration: "none",
      fontSize: "14px",
      fontWeight: "600",
      padding: "9px 22px",
      borderRadius: "8px",
      background: "rgba(255,255,255,0.15)",
      border: "1px solid rgba(255,255,255,0.25)",
      backdropFilter: "blur(8px)",
      letterSpacing: "0.2px",
    },
    hero: {
      position: "relative",
      zIndex: 5,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "48px 48px 64px",
      gap: "40px",
      minHeight: "calc(100vh - 90px)",
    },
    heroLeft: {
      flex: "1",
      maxWidth: "560px",
    },
    eyebrow: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      background: "rgba(232,96,76,0.15)",
      border: "1px solid rgba(232,96,76,0.3)",
      borderRadius: "100px",
      padding: "6px 16px",
      marginBottom: "28px",
    },
    eyebrowDot: {
      width: "7px",
      height: "7px",
      borderRadius: "50%",
      background: "#E8604C",
    },
    eyebrowText: {
      color: "#ffc5bb",
      fontSize: "12px",
      fontWeight: "600",
      letterSpacing: "0.8px",
      textTransform: "uppercase",
    },
    headline: {
      fontFamily: "'Playfair Display', serif",
      fontSize: "clamp(40px, 5.5vw, 68px)",
      fontWeight: "700",
      lineHeight: "1.1",
      marginBottom: "24px",
      letterSpacing: "-1px",
    },
    headlineTeal: {
      color: "#ffffff",
      display: "block",
    },
    headlineCoral: {
      color: "#E8604C",
      display: "block",
    },
    subtext: {
      color: "rgba(255,255,255,0.7)",
      fontSize: "17px",
      lineHeight: "1.7",
      marginBottom: "44px",
      maxWidth: "480px",
      fontWeight: "400",
    },
    ctaGroup: {
      display: "flex",
      alignItems: "center",
      gap: "16px",
      flexWrap: "wrap",
    },
    ctaPrimary: {
      display: "inline-flex",
      alignItems: "center",
      gap: "10px",
      background: "#E8604C",
      color: "#ffffff",
      textDecoration: "none",
      fontSize: "15px",
      fontWeight: "600",
      padding: "14px 30px",
      borderRadius: "12px",
      letterSpacing: "0.2px",
      boxShadow: "0 8px 32px rgba(232,96,76,0.4)",
      transition: "transform 0.2s, box-shadow 0.2s",
    },
    ctaSecondary: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      color: "rgba(255,255,255,0.85)",
      textDecoration: "none",
      fontSize: "14px",
      fontWeight: "500",
      padding: "14px 24px",
      borderRadius: "12px",
      border: "1px solid rgba(255,255,255,0.2)",
      transition: "background 0.2s",
    },
    trustRow: {
      display: "flex",
      alignItems: "center",
      gap: "24px",
      marginTop: "52px",
      flexWrap: "wrap",
    },
    trustItem: {
      display: "flex",
      flexDirection: "column",
      gap: "2px",
    },
    trustNum: {
      color: "#ffffff",
      fontSize: "22px",
      fontWeight: "700",
      fontFamily: "'Playfair Display', serif",
      letterSpacing: "-0.5px",
    },
    trustLabel: {
      color: "rgba(255,255,255,0.55)",
      fontSize: "12px",
      fontWeight: "500",
      textTransform: "uppercase",
      letterSpacing: "0.6px",
    },
    trustDivider: {
      width: "1px",
      height: "36px",
      background: "rgba(255,255,255,0.15)",
    },
    heroRight: {
      flex: "0 0 auto",
      width: "clamp(300px, 35vw, 420px)",
    },
    card: {
      background: "rgba(255,255,255,0.08)",
      backdropFilter: "blur(20px)",
      border: "1px solid rgba(255,255,255,0.14)",
      borderRadius: "24px",
      padding: "32px",
      boxShadow: "0 24px 64px rgba(0,0,0,0.2)",
    },
    cardHeader: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      marginBottom: "24px",
      paddingBottom: "20px",
      borderBottom: "1px solid rgba(255,255,255,0.1)",
    },
    cardAvatarWrap: {
      width: "48px",
      height: "48px",
      borderRadius: "14px",
      background: "linear-gradient(135deg, #D9EEF5, #b4dae8)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "22px",
      flexShrink: 0,
    },
    cardDoctorName: {
      color: "#ffffff",
      fontWeight: "600",
      fontSize: "15px",
      marginBottom: "2px",
    },
    cardDoctorSpec: {
      color: "rgba(255,255,255,0.55)",
      fontSize: "12px",
    },
    cardRating: {
      marginLeft: "auto",
      display: "flex",
      alignItems: "center",
      gap: "4px",
      background: "rgba(255,196,0,0.12)",
      border: "1px solid rgba(255,196,0,0.25)",
      borderRadius: "8px",
      padding: "4px 10px",
    },
    cardRatingText: {
      color: "#ffc400",
      fontSize: "12px",
      fontWeight: "600",
    },
    cardSectionLabel: {
      color: "rgba(255,255,255,0.45)",
      fontSize: "11px",
      fontWeight: "600",
      textTransform: "uppercase",
      letterSpacing: "0.8px",
      marginBottom: "12px",
    },
    timeSlotsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "8px",
      marginBottom: "24px",
    },
    timeSlot: (active) => ({
      padding: "10px 4px",
      borderRadius: "10px",
      textAlign: "center",
      fontSize: "13px",
      fontWeight: "500",
      cursor: "pointer",
      background: active ? "#E8604C" : "rgba(255,255,255,0.07)",
      color: active ? "#ffffff" : "rgba(255,255,255,0.65)",
      border: active ? "1px solid #E8604C" : "1px solid rgba(255,255,255,0.1)",
      transition: "all 0.15s",
    }),
    bookBtn: {
      display: "block",
      width: "100%",
      textAlign: "center",
      background: "#ffffff",
      color: "#0B4F6C",
      textDecoration: "none",
      fontSize: "14px",
      fontWeight: "700",
      padding: "14px",
      borderRadius: "12px",
      letterSpacing: "0.2px",
      boxSizing: "border-box",
    },
    featurePills: {
      display: "flex",
      gap: "8px",
      flexWrap: "wrap",
      marginTop: "20px",
    },
    pill: {
      display: "flex",
      alignItems: "center",
      gap: "6px",
      background: "rgba(255,255,255,0.06)",
      border: "1px solid rgba(255,255,255,0.1)",
      borderRadius: "100px",
      padding: "6px 14px",
      fontSize: "12px",
      color: "rgba(255,255,255,0.7)",
      fontWeight: "500",
    },
    pillDot: (color) => ({
      width: "6px",
      height: "6px",
      borderRadius: "50%",
      background: color,
      flexShrink: 0,
    }),
  };

  const timeSlots = ["9:00 AM", "10:30 AM", "11:00 AM", "2:00 PM", "3:30 PM", "4:00 PM"];

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <style>{`
        @keyframes pulse-ring {
          0% { box-shadow: 0 8px 32px rgba(232,96,76,0.4); }
          50% { box-shadow: 0 8px 48px rgba(232,96,76,0.65); }
          100% { box-shadow: 0 8px 32px rgba(232,96,76,0.4); }
        }
        .cta-primary { animation: pulse-ring 2.8s ease-in-out infinite; }
        .cta-primary:hover { transform: translateY(-2px) !important; }
        .nav-link:hover { background: rgba(255,255,255,0.1); color: #fff !important; }
        .cta-secondary:hover { background: rgba(255,255,255,0.08); }
        .time-slot-item:hover { background: rgba(232,96,76,0.25) !important; color: #fff !important; }
      `}</style>

      <div style={styles.page}>
        {/* Background decorative circles */}
        <div style={styles.bgCircle1} />
        <div style={styles.bgCircle2} />
        <div style={styles.bgCircle3} />

        {/* Navbar */}
        <nav style={styles.nav}>
          <a href="/" style={styles.logo}>
            <div style={styles.logoIcon}>⚕</div>
            <span style={styles.logoText}> Doctor Appointment System</span>
          </a>
          <div style={styles.navLinks}>
            <Link to="/dash" className="nav-link" style={styles.navLink}>Home</Link>
            <Link to="/login" className="nav-link" style={styles.navLinkPrimary}>Sign in</Link>
          </div>
        </nav>

        {/* Hero */}
        <main style={styles.hero}>
          {/* Left — headline & CTA */}
          <div style={styles.heroLeft}>
            <div style={styles.eyebrow}>
              <div style={styles.eyebrowDot} />
              <span style={styles.eyebrowText}>Trusted by 50,000+ patients</span>
            </div>

            <h1 style={styles.headline}>
              <span style={styles.headlineTeal}>Your Health,</span>
              <span style={styles.headlineCoral}>Our Priority.</span>
            </h1>

            <p style={styles.subtext}>
              Book appointments with top-rated doctors in minutes. Skip the wait,
              choose your specialist, and take control of your healthcare journey — all in one place.
            </p>

            <div style={styles.ctaGroup}>
              <Link to="/dash" className="cta-primary" style={styles.ctaPrimary}>
                Book an Appointment
                <span>→</span>
              </Link>
              <Link to="/dash" className="cta-secondary" style={styles.ctaSecondary}>
                <span>▶</span> How it works
              </Link>
            </div>

         
          </div>

          {/* Right — appointment preview card */}
          <div style={styles.heroRight}>
            <div style={styles.card}>
              <div style={styles.cardHeader}>
                
                <div>
                  <div style={styles.cardDoctorName}>Dr. Anika Sharma</div>
                  <div style={styles.cardDoctorSpec}>Cardiologist · AIIMS Delhi</div>
                </div>
               
              </div>

              <div style={styles.cardSectionLabel}>Available Today</div>
              <div style={styles.timeSlotsGrid}>
                {timeSlots.map((slot, i) => (
                  <div
                    key={slot}
                    className="time-slot-item"
                    style={styles.timeSlot(i === 1)}
                  >
                    {slot}
                  </div>
                ))}
              </div>

              <Link to="/dash" style={styles.bookBtn}>
                Confirm Appointment
              </Link>

              
            </div>
          </div>
        </main>
      </div>
    </>
  );
}

export default LandingPage;