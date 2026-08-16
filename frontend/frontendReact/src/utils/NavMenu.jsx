

import { useNavigate, useLocation } from 'react-router';
import { AuthContext } from "../context/AuthContext.jsx";
import { useState, useContext } from 'react';

function NavMenu() {
  const { username, handleLogout, role } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: "Home", icon: "🏠", path: "/dash", always: true },
    { label: "My Appointments", icon: "📅", path: "/my_appointment", always: true },
    { label: "Pending Invoice", icon: "🧾", path: "/invoice", always: true },
    { label: "AI Chat", icon: "🤖", path: "/ai_chat", always: true },
    { label: "Apply as Doctor", icon: "🩺", path: "/doctor_form", always: true },
    { label: "Appointment Approvals", icon: "✅", path: "/patient_appointment_approval", roles: ["doctor"] },
    { label: "All Appointments", icon: "📋", path: "/doctor_appointment_list", roles: ["admin"] },
  ];

  const visibleItems = navItems.filter(
    (item) => item.always || (item.roles && item.roles.includes(role))
  );

  return (
    <>
      <style>{`
        .nav-toggle-btn {
          position: fixed; top: 18px; left: 18px; z-index: 300;
          width: 42px; height: 42px; border-radius: 12px;
          background: rgba(255,255,255,0.15);
          border: 1.5px solid rgba(255,255,255,0.25);
          cursor: pointer; display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: 5px;
          backdrop-filter: blur(8px);
          transition: background 0.2s;
        }
        .nav-toggle-btn:hover { background: rgba(255,255,255,0.25); }
        .nav-toggle-btn.open { background: rgba(232,96,76,0.85); border-color: #E8604C; }
        .hamburger-bar {
          width: 18px; height: 2px; background: #fff; border-radius: 2px;
          transition: transform 0.25s, opacity 0.2s;
          transform-origin: center;
        }
        .nav-toggle-btn.open .bar1 { transform: translateY(7px) rotate(45deg); }
        .nav-toggle-btn.open .bar2 { opacity: 0; }
        .nav-toggle-btn.open .bar3 { transform: translateY(-7px) rotate(-45deg); }

        /* overlay */
        .nav-overlay {
          position: fixed; inset: 0; background: rgba(11,79,108,0.35);
          backdrop-filter: blur(2px);
          z-index: 200; opacity: 0; pointer-events: none;
          transition: opacity 0.25s;
        }
        .nav-overlay.visible { opacity: 1; pointer-events: all; }

        /* drawer */
        .nav-drawer {
          position: fixed; top: 0; left: 0; height: 100vh; width: 260px;
          background: linear-gradient(160deg, #0B4F6C 0%, #0d6e94 100%);
          z-index: 250; display: flex; flex-direction: column;
          transform: translateX(-100%);
          transition: transform 0.28s cubic-bezier(0.4,0,0.2,1);
          box-shadow: 4px 0 32px rgba(11,79,108,0.25);
          font-family: 'Inter', sans-serif;
        }
        .nav-drawer.open { transform: translateX(0); }

        /* drawer header */
        .nav-drawer-header {
          padding: 22px 20px 18px;
          border-bottom: 1px solid rgba(255,255,255,0.1);
          display: flex; align-items: center; gap: 10px;
        }
        .nav-logo-icon {
          width: 36px; height: 36px; background: #E8604C;
          border-radius: 10px; display: flex; align-items: center;
          justify-content: center; font-size: 18px; flex-shrink: 0;
        }
        .nav-logo-text {
          color: #fff; font-family: 'Playfair Display', serif;
          font-size: 18px; font-weight: 700;
        }

        /* user pill */
        .nav-user-pill {
          margin: 14px 16px;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 12px; padding: 10px 14px;
          display: flex; align-items: center; gap: 10px;
        }
        .nav-user-avatar {
          width: 34px; height: 34px; border-radius: 50%;
          background: linear-gradient(135deg, #d9eef5, #b4dae8);
          display: flex; align-items: center; justify-content: center;
          font-size: 14px; font-weight: 700; color: #0B4F6C; flex-shrink: 0;
        }
        .nav-username {
          color: #fff; font-size: 13px; font-weight: 600;
          overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        }
        .nav-role-badge {
          margin-left: auto; flex-shrink: 0;
          background: rgba(232,96,76,0.2); border: 1px solid rgba(232,96,76,0.35);
          color: #ffb3a7; border-radius: 6px;
          padding: 2px 8px; font-size: 10px; font-weight: 600;
          text-transform: uppercase; letter-spacing: 0.5px;
        }

        /* nav items */
        .nav-items { flex: 1; overflow-y: auto; padding: 8px 10px; }
        .nav-item {
          display: flex; align-items: center; gap: 11px;
          padding: 10px 12px; border-radius: 10px;
          color: rgba(255,255,255,0.75); font-size: 13px; font-weight: 500;
          cursor: pointer; transition: background 0.15s, color 0.15s;
          margin-bottom: 2px; border: none; background: none;
          width: 100%; text-align: left; font-family: 'Inter', sans-serif;
        }
        .nav-item:hover { background: rgba(255,255,255,0.1); color: #fff; }
        .nav-item.active {
          background: rgba(255,255,255,0.14); color: #fff; font-weight: 600;
        }
        .nav-item-icon { font-size: 16px; flex-shrink: 0; }

        /* divider */
        .nav-divider { height: 1px; background: rgba(255,255,255,0.08); margin: 8px 10px; }

        /* logout */
        .nav-footer { padding: 12px 10px 24px; }
        .nav-logout-btn {
          width: 100%; display: flex; align-items: center; gap: 11px;
          padding: 10px 12px; border-radius: 10px;
          background: rgba(236, 227, 226, 0.26); border: 1px solid rgba(232,96,76,0.22);
          color: #fff; font-size: 13px; font-weight: 600;
          cursor: pointer; transition: background 0.15s;
          font-family: 'Inter', sans-serif;
        }
        .nav-logout-btn:hover { background: rgba(232,96,76,0.25);  color:rgb(243, 50, 21); }
      `}</style>

      {/* Hamburger toggle */}
      <button
        className={`nav-toggle-btn ${isOpen ? "open" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation"
      >
        <span className="hamburger-bar bar1" />
        <span className="hamburger-bar bar2" />
        <span className="hamburger-bar bar3" />
      </button>

      {/* Backdrop */}
      <div
        className={`nav-overlay ${isOpen ? "visible" : ""}`}
        onClick={() => setIsOpen(false)}
      />

      {/* Drawer */}
      <nav className={`nav-drawer ${isOpen ? "open" : ""}`}>
        {/* Logo */}
        <div className="nav-drawer-header">
          <div className="nav-logo-icon"></div>
          <span className="nav-logo-text">Doctor Appointment System</span>
        </div>

        {/* User info */}
        <div className="nav-user-pill">
          <div className="nav-user-avatar">
            {username ? username[0].toUpperCase() : "U"}
          </div>
          <span className="nav-username">{username}</span>
          {role && <span className="nav-role-badge">{role}</span>}
        </div>

        {/* Nav links */}
        <div className="nav-items">
          {visibleItems.map((item) => (
           item.label!=="Pending Invoice" && <button
              key={item.path}
              className={`nav-item ${location.pathname === item.path ? "active" : ""}`}
              onClick={() => { navigate(item.path); setIsOpen(false); }}
            >
             
              {item.label}
            </button>
           
          ))}
        </div>

        <div className="nav-divider" />

        {/* Logout */}
        <div className="nav-footer">
          <button className="nav-logout-btn" onClick={handleLogout}>
             Sign out
          </button>
        </div>
      </nav>
    </>
  );
}

export default NavMenu;