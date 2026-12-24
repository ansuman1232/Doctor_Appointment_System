

import NavMenu from "../utils/NavMenu";
import axios from 'axios';
import { useState, useEffect, useContext } from 'react';
import { useNotification } from '../utils/useNotification.jsx';
import NotificationImportantIcon from '@mui/icons-material/NotificationImportant';
import { AuthContext } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router";
export const api = axios.create({
    baseURL: "https://doctor-appointment-system-df1w.onrender.com/api/v1",
});

import { io } from 'socket.io-client';
const socket = io('https://doctor-appointment-system-df1w.onrender.com');

function DashBoard() {
  const [data, setData] = useState([]);
  const { userId } = useContext(AuthContext);
  



  const navigate = useNavigate();

  // NEW PANEL VISIBILITY STATE
  const [isOpen, setIsOpen] = useState(false);

  // Doctor List Retrieval
  useEffect(() => {
    async function fun() {
      try {
        const res = await api.get("/get_doctor");
        setData([...res.data.data]);
      } catch (e) {
        console.error(e);
      }
    }
    fun();
  }, []);

  // Notifications State Management
  const { notifications, setNotifications } = useNotification(userId);

  // DYNAMIC UNREAD COUNT CALCULATION
  const unreadCount = notifications.filter(n => !n.isRead).length;

  // Toggle dropdown and clear notifications counter instantly
  const toggleNotificationPanel = async () => {
    setIsOpen(!isOpen);

    // If opening panel and unread notifications exist, update status to read
    if (!isOpen && unreadCount > 0) {
      try {
        // Optimistic UI state cleanup update
        setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));

        // Send confirmation backend API call
        await api.post(`/notifications/mark-read`, { userId });
      } catch (err) {
        console.error("Could not update backend read markers", err);
      }
    }
  };

  // Real-time Doctor List Updates
  useEffect(() => {
    socket.on("doctor_list_updated", (updatedDoctor) => {
      setData((prevData) => 
        prevData.map((doctor) => doctor._id === updatedDoctor._id ? updatedDoctor : doctor)
      );
    });

    socket.on("new_doctor_added", (newDoctor) => {
      setData((prevData) => [...prevData, newDoctor]);
    });

    return () => {
      socket.off("doctor_list_updated");
      socket.off("new_doctor_added");
    };
  }, []);



  return (
    <>
     <NavMenu />
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <style>{`
        .dash-page { background: #f0f7fa; min-height: 100vh; font-family: 'Inter', sans-serif; }
  
        /* ── top bar ── */
        .dash-topbar {
          background: linear-gradient(135deg, #0B4F6C 0%, #1a8ab5 100%);
          padding: 14px 32px;
          display: flex; align-items: center; justify-content: space-around;
          position: sticky; top: 0; z-index: 50;
          box-shadow: 0 2px 16px rgba(11,79,108,0.18);
        }
        .dash-logo { display: flex; align-items: center; gap: 10px; postion:relative;left:2vw; }
        .dash-logo-icon {
          width: 34px; height: 34px; background: #E8604C;
          border-radius: 9px; display: flex; align-items: center;
          justify-content: center; font-size: 17px;
          
        }
        .dash-logo-text {
          color: #fff; font-family: 'Playfair Display', serif;
          font-size: 18px; font-weight: 700;
        }
  
        /* ── bell ── */
        .notif-wrap { position: relative; }
        .notif-bell-btn {
          width: 42px; height: 42px;
          background: rgba(255,255,255,0.12);
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; transition: background 0.2s; position: relative;
        }
        .notif-bell-btn:hover { background: rgba(255,255,255,0.22); }
        .notif-badge {
          position: absolute; top: -4px; right: -4px;
          background: #E8604C; color: #fff;
          border-radius: 50%; min-width: 18px; height: 18px;
          font-size: 10px; font-weight: 700;
          display: flex; align-items: center; justify-content: center;
          padding: 0 4px; border: 2px solid #0B4F6C;
        }
  
        /* ── notification dropdown ── */
        .notif-dropdown {
          position: absolute; right: 0; top: 52px; width: 320px;
          background: #fff; border-radius: 16px;
          box-shadow: 0 12px 40px rgba(11,79,108,0.18);
          border: 1px solid rgba(11,79,108,0.08);
          overflow: scroll; z-index: 200;
          height:30vh;
        }
        .notif-header {
          padding: 14px 18px; border-bottom: 1px solid #eef3f6;
          display: flex; align-items: center; justify-content: space-between;
        }
        .notif-title { font-size: 14px; font-weight: 700; color: #0B4F6C; }
        .notif-count-pill {
          background: #E8604C; color: #fff;
          border-radius: 100px; padding: 2px 9px;
          font-size: 11px; font-weight: 700;
        }
        .notif-empty { padding: 28px 18px; text-align: center; color: #8FA3AE; font-size: 13px; }
        .notif-item {
          padding: 13px 18px; border-bottom: 1px solid #f4f8fa;
          font-size: 13px; color: #334; line-height: 1.5;
          display: flex; gap: 10px; align-items: flex-start;
          transition: background 0.15s;
        }
        .notif-item:hover { background: #f7fbfe; }
        .notif-item.unread { background: #eef6fb; }
        .notif-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: #E8604C; flex-shrink: 0; margin-top: 5px;
        }
        .notif-dot.read { background: #c7d8e0; }
  
        /* ── body ── */
        .dash-body { padding: 32px; max-width: 1100px; margin: 0 auto; }
        .section-header { display: flex; align-items: baseline; gap: 12px; margin-bottom: 24px; }
        .section-title { font-family: 'Playfair Display', serif; font-size: 24px; font-weight: 700; color: #0B4F6C; }
        .section-count { font-size: 13px; color: #8FA3AE; font-weight: 500; }
  
        /* ── doctor grid ── */
        .doctors-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 20px;
        }
  
        /* ── doctor card ── */
        .doctor-card {
          background: #fff; border-radius: 18px; padding: 22px;
          border: 1.5px solid #e4eff5; cursor: pointer;
          transition: transform 0.18s, box-shadow 0.18s, border-color 0.18s;
          box-shadow: 0 2px 8px rgba(11,79,108,0.05);
          position: relative; overflow: hidden;
        }
        .doctor-card::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 4px;
          background: linear-gradient(90deg, #0B4F6C, #1a8ab5); opacity: 0;
          transition: opacity 0.18s;
        }
        .doctor-card:hover { transform: translateY(-3px); box-shadow: 0 10px 32px rgba(11,79,108,0.13); border-color: #b8d9e8; }
        .doctor-card:hover::before { opacity: 1; }
  
        .card-top { display: flex; align-items: center; gap: 14px; margin-bottom: 14px; }
        .card-avatar {
          width: 50px; height: 50px; border-radius: 13px;
          background: linear-gradient(135deg, #d9eef5, #b4dae8);
          display: flex; align-items: center; justify-content: center;
          font-size: 22px; flex-shrink: 0;
        }
        .card-name { font-size: 15px; font-weight: 700; color: #0d2e3f; margin-bottom: 3px; }
        .card-spec { font-size: 11px; font-weight: 600; color: #E8604C; text-transform: uppercase; letter-spacing: 0.5px; }
        .card-arrow {
          margin-left: auto; width: 30px; height: 30px; border-radius: 50%;
          background: #f0f7fa; border: 1px solid #d6eaf2;
          display: flex; align-items: center; justify-content: center;
          font-size: 14px; color: #0B4F6C; transition: background 0.15s, color 0.15s;
        }
        .doctor-card:hover .card-arrow { background: #E8604C; color: #fff; border-color: #E8604C; }
  
        .card-divider { height: 1px; background: #eef3f6; margin: 0 0 12px; }
        .card-row { display: flex; align-items: center; gap: 7px; font-size: 13px; color: #556; margin-bottom: 6px; }
        .card-label { color: #8FA3AE; font-weight: 500; }
  
        .avail-title { font-size: 11px; font-weight: 600; color: #8FA3AE; text-transform: uppercase; letter-spacing: 0.6px; margin: 10px 0 8px; }
        .avail-day-name { font-size: 12px; font-weight: 600; color: #0B4F6C; margin-bottom: 4px; }
        .slots-wrap { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 8px; }
        .slot-chip {
          background: #eef6fb; color: #0B4F6C;
          border-radius: 6px; padding: 3px 9px;
          font-size: 11px; font-weight: 500; border: 1px solid #cde5f0;
        }
        .empty-state { grid-column: 1/-1; text-align: center; padding: 60px 20px; color: #8FA3AE; }
      `}</style>
  
      <div className="dash-page">
        {/* ── Top bar with NavMenu + Bell ── */}
        <header className="dash-topbar">
          <div className="dash-logo">
            
            <span className="dash-logo-text"> Doctor Appointment System</span>
          </div>
  
          {/* Bell */}
          <div className="notif-wrap">
            <button className="notif-bell-btn" onClick={toggleNotificationPanel} aria-label="Notifications">
              <NotificationImportantIcon sx={{ color: "#fff", fontSize: 20 }} />
              {unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
            </button>
  
            {isOpen && (
              <div className="notif-dropdown">
                <div className="notif-header">
                  <span className="notif-title">Notifications</span>
                  {unreadCount > 0 && <span className="notif-count-pill">{unreadCount} new</span>}
                </div>
  
                {notifications.length === 0 ? (
                  <div className="notif-empty">
                    <div style={{ fontSize: 28, marginBottom: 8 }}>🔔</div>
                    You're all caught up!
                  </div>
                ) : (
                  notifications.map((n) => (
                    <div key={n._id} className={`notif-item${n.isRead ? "" : " unread"}`}>
                      <div className={`notif-dot${n.isRead ? " read" : ""}`} />
                      <span>{n.message}</span>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </header>
  
        {/* ── Doctors grid ── */}
        <main className="dash-body">
          <div className="section-header">
            <span className="section-title">Find Your Doctor</span>
            <span className="section-count">
              {data.filter(e => e.role === "doctor").length} specialists available
            </span>
          </div>
  
          <div className="doctors-grid">
            {data.filter(e => e.role === "doctor").length === 0 ? (
              <div className="empty-state">
                <div style={{ fontSize: 40, marginBottom: 10 }}>🩺</div>
                <p>No doctors available right now.</p>
              </div>
            ) : (
              data.map((e) => {
                if (e.role !== "doctor") return null;
                return (
                  <div
                    key={e._id}
                    className="doctor-card"
                    onClick={() => navigate("/patient_appointment", { state: { doctorId: e._id } })}
                  >
                    <div className="card-top">
                      <div className="card-avatar">⚕</div>
                      <div>
                        <div className="card-name">{e.name}</div>
                        <div className="card-spec">{e.specialization}</div>
                      </div>
                      <div className="card-arrow">→</div>
                    </div>
  
                    <div className="card-divider" />
  
                    {e.contact && (
                      <div className="card-row">
                        <span>📞</span>
                        <span className="card-label">Contact:</span>
                        {e.contact}
                      </div>
                    )}
  
                    {e.availability && e.availability.length > 0 && (
                      <>
                        <div className="avail-title">Availability</div>
                        {e.availability.map((d, index) => (
                          <div key={index}>
                            <div className="avail-day-name">{d.day}</div>
                            <div className="slots-wrap">
                              {d.slots && d.slots.map((t, idx) => (
                                <span key={idx} className="slot-chip">{t}</span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </main>
      </div>
    </>
  );






}

export default DashBoard;
