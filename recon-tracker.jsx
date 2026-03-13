import { useState, useEffect, useCallback, useRef } from "react";

// === ROLES & PERMISSIONS ===
const ROLES = {
  admin: { id: "admin", label: "Administrator", color: "#f43f5e", icon: "🛡️" },
  manager: { id: "manager", label: "Manager", color: "#6366f1", icon: "👔" },
  salesperson: { id: "salesperson", label: "Salesperson", color: "#10b981", icon: "🤝" },
};

const PERMISSIONS = {
  admin:       { viewBoard: true, viewList: true, viewMetrics: true, viewSold: true, moveVehicles: true, addVehicles: true, markSold: true, deleteVehicles: true, moveOffRamp: true, manageUsers: true },
  manager:     { viewBoard: true, viewList: true, viewMetrics: true, viewSold: true, moveVehicles: true, addVehicles: true, markSold: true, deleteVehicles: false, moveOffRamp: true, manageUsers: false },
  salesperson: { viewBoard: true, viewList: true, viewMetrics: false, viewSold: false, moveVehicles: false, addVehicles: false, markSold: false, deleteVehicles: false, moveOffRamp: false, manageUsers: false },
};

const DEFAULT_USERS = [
  { id: "u1", username: "admin", password: "admin123", name: "Admin User", role: "admin" },
  { id: "u2", username: "manager", password: "manager123", name: "Mike Manager", role: "manager" },
  { id: "u3", username: "sales", password: "sales123", name: "Sam Sales", role: "salesperson" },
];

// === LOGIN SCREEN ===
function LoginScreen({ onLogin, users }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      onLogin(user);
    } else {
      setError("Invalid username or password");
      setTimeout(() => setError(""), 3000);
    }
  };

  const inputStyle = {
    width: "100%", padding: "12px 14px", borderRadius: "10px", border: "1px solid #262938",
    background: "#0f1117", color: "#e8eaf0", fontSize: "14px", fontFamily: "'JetBrains Mono', monospace",
    outline: "none", boxSizing: "border-box",
  };

  return (
    <div style={{
      minHeight: "100vh", background: "#0f1117", display: "flex", alignItems: "center",
      justifyContent: "center", fontFamily: "'Inter', -apple-system, sans-serif",
    }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800&display=swap');`}</style>
      <div style={{
        background: "#181a24", borderRadius: "20px", padding: "40px", width: "400px",
        maxWidth: "90vw", border: "1px solid #262938", boxShadow: "0 25px 60px rgba(0,0,0,0.5)",
      }}>
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{
            width: 56, height: 56, borderRadius: "16px",
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            fontSize: "28px", fontWeight: 800, color: "#fff",
            fontFamily: "'Space Grotesk', sans-serif", marginBottom: "16px",
          }}>∞</div>
          <h1 style={{ fontSize: "22px", fontWeight: 800, color: "#e8eaf0", fontFamily: "'Space Grotesk', sans-serif", margin: "0 0 4px", letterSpacing: "-0.5px" }}>
            INFINITI RECON TRACKER
          </h1>
          <p style={{ fontSize: "12px", color: "#6b6f85", margin: 0 }}>Sign in to continue</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div>
            <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#6b6f85", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.5px" }}>Username</label>
            <input
              style={inputStyle}
              placeholder="Enter username"
              value={username}
              onChange={e => setUsername(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleLogin()}
            />
          </div>
          <div>
            <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#6b6f85", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.5px" }}>Password</label>
            <input
              style={inputStyle}
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleLogin()}
            />
          </div>

          {error && (
            <div style={{ padding: "10px 14px", borderRadius: "8px", background: "#f43f5e15", border: "1px solid #f43f5e30", color: "#f43f5e", fontSize: "12px", fontWeight: 600, textAlign: "center" }}>
              {error}
            </div>
          )}

          <button onClick={handleLogin} style={{
            width: "100%", padding: "12px", borderRadius: "10px", border: "none",
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)", color: "#fff",
            fontSize: "14px", fontWeight: 700, cursor: "pointer", marginTop: "4px",
            transition: "all 0.2s",
          }}>
            Sign In
          </button>
        </div>

        <div style={{ marginTop: "24px", padding: "14px", borderRadius: "10px", background: "#0f1117", border: "1px solid #262938" }}>
          <div style={{ fontSize: "10px", fontWeight: 700, color: "#6b6f85", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "8px" }}>Demo Accounts</div>
          {users.map(u => (
            <div key={u.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "4px 0", fontSize: "11px" }}>
              <span style={{ color: "#a0a4b8" }}>{ROLES[u.role]?.icon} <strong>{u.username}</strong> / {u.password}</span>
              <span style={{ color: ROLES[u.role]?.color, fontWeight: 700, fontSize: "9px", textTransform: "uppercase" }}>{ROLES[u.role]?.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// === USER MANAGEMENT MODAL ===
function UserManagementModal({ onClose, users, setUsers }) {
  const [showAdd, setShowAdd] = useState(false);
  const [newUser, setNewUser] = useState({ username: "", password: "", name: "", role: "salesperson" });

  const handleAdd = () => {
    if (!newUser.username || !newUser.password || !newUser.name) return;
    setUsers(prev => [...prev, { ...newUser, id: "u" + Date.now() }]);
    setNewUser({ username: "", password: "", name: "", role: "salesperson" });
    setShowAdd(false);
  };

  const handleDelete = (userId) => {
    setUsers(prev => prev.filter(u => u.id !== userId));
  };

  const handleRoleChange = (userId, newRole) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
  };

  const inputStyle = {
    width: "100%", padding: "8px 10px", borderRadius: "6px", border: "1px solid var(--border)",
    background: "var(--bg)", color: "var(--text)", fontSize: "12px", fontFamily: "'JetBrains Mono', monospace",
    outline: "none", boxSizing: "border-box",
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}
      onClick={onClose}>
      <div style={{ background: "var(--card-bg)", borderRadius: "16px", padding: "28px", width: "520px", maxWidth: "90vw", maxHeight: "85vh", overflow: "auto", border: "1px solid var(--border)", boxShadow: "0 25px 50px rgba(0,0,0,0.3)" }}
        onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 800, color: "var(--text)", fontFamily: "'Space Grotesk', sans-serif" }}>
            🛡️ User Management
          </h2>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "var(--text-muted)", fontSize: "18px", cursor: "pointer" }}>✕</button>
        </div>

        {/* User list */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "16px" }}>
          {users.map(u => (
            <div key={u.id} style={{
              display: "flex", alignItems: "center", gap: "12px",
              padding: "10px 14px", borderRadius: "10px", background: "var(--bg)", border: "1px solid var(--border)",
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: "13px", fontWeight: 700, color: "var(--text)" }}>{u.name}</div>
                <div style={{ fontSize: "10px", color: "var(--text-muted)", fontFamily: "'JetBrains Mono', monospace" }}>@{u.username}</div>
              </div>
              <select
                value={u.role}
                onChange={e => handleRoleChange(u.id, e.target.value)}
                style={{
                  padding: "4px 8px", borderRadius: "6px", border: `1px solid ${ROLES[u.role]?.color}40`,
                  background: ROLES[u.role]?.color + "12", color: ROLES[u.role]?.color,
                  fontSize: "10px", fontWeight: 700, cursor: "pointer", outline: "none",
                }}
              >
                {Object.values(ROLES).map(r => <option key={r.id} value={r.id}>{r.label}</option>)}
              </select>
              <button onClick={() => handleDelete(u.id)} style={{
                padding: "4px 8px", borderRadius: "6px", border: "1px solid #f43f5e30",
                background: "transparent", color: "#f43f5e", fontSize: "10px", cursor: "pointer", fontWeight: 600,
              }}>Remove</button>
            </div>
          ))}
        </div>

        {/* Add new user */}
        {!showAdd ? (
          <button onClick={() => setShowAdd(true)} style={{
            width: "100%", padding: "10px", borderRadius: "8px", border: "1px dashed var(--border)",
            background: "transparent", color: "var(--text-muted)", fontSize: "12px", fontWeight: 600,
            cursor: "pointer",
          }}>+ Add New User</button>
        ) : (
          <div style={{ padding: "14px", borderRadius: "10px", background: "var(--bg)", border: "1px solid var(--border)" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "8px" }}>
              <input style={inputStyle} placeholder="Full name" value={newUser.name} onChange={e => setNewUser({ ...newUser, name: e.target.value })} />
              <select style={{ ...inputStyle, cursor: "pointer" }} value={newUser.role} onChange={e => setNewUser({ ...newUser, role: e.target.value })}>
                {Object.values(ROLES).map(r => <option key={r.id} value={r.id}>{r.label}</option>)}
              </select>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "10px" }}>
              <input style={inputStyle} placeholder="Username" value={newUser.username} onChange={e => setNewUser({ ...newUser, username: e.target.value })} />
              <input style={inputStyle} placeholder="Password" value={newUser.password} onChange={e => setNewUser({ ...newUser, password: e.target.value })} />
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              <button onClick={() => setShowAdd(false)} style={{ flex: 1, padding: "8px", borderRadius: "6px", border: "1px solid var(--border)", background: "transparent", color: "var(--text-muted)", fontSize: "11px", fontWeight: 600, cursor: "pointer" }}>Cancel</button>
              <button onClick={handleAdd} style={{
                flex: 1, padding: "8px", borderRadius: "6px", border: "none",
                background: "#6366f1", color: "#fff", fontSize: "11px", fontWeight: 700, cursor: "pointer",
                opacity: (!newUser.username || !newUser.password || !newUser.name) ? 0.4 : 1,
              }}>Add User</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const RECON_STEPS = [
  { id: "incoming", label: "Incoming", color: "#6366f1", icon: "📥" },
  { id: "detail", label: "Detail", color: "#8b5cf6", icon: "🧽" },
  { id: "inspection", label: "Inspection", color: "#a855f7", icon: "🔍" },
  { id: "photo", label: "Photo", color: "#d946ef", icon: "📸" },
  { id: "parts_pricing", label: "Parts Pricing", color: "#ec4899", icon: "💲" },
  { id: "approvals", label: "Approvals", color: "#f43f5e", icon: "✅" },
  { id: "parts_ordered", label: "Parts Ordered", color: "#f97316", icon: "📦" },
  { id: "repair", label: "Repair", color: "#eab308", icon: "🔧" },
  { id: "cosmetic", label: "Cosmetic", color: "#84cc16", icon: "🎨" },
  { id: "qc", label: "Quality Control", color: "#22c55e", icon: "🏆" },
  { id: "frontline", label: "Frontline Ready", color: "#10b981", icon: "🏁" },
  { id: "wholesale", label: "Wholesale", color: "#0ea5e9", icon: "🏷️", offRamp: true },
  { id: "arbitration", label: "Arbitration", color: "#f59e0b", icon: "⚖️", offRamp: true },
];

// Main pipeline steps (excludes off-ramps) — used for forward/back navigation
const PIPELINE_STEPS = RECON_STEPS.filter(s => !s.offRamp);

// Steps that get checkboxes in the list view (excludes incoming, parts_pricing, approvals, parts_ordered)
const CHECKBOX_STEPS = PIPELINE_STEPS.filter(s => !["incoming", "parts_pricing", "approvals", "parts_ordered"].includes(s.id));

const STOCK_TYPES = [
  { id: "P", label: "Purchase", color: "#6366f1" },
  { id: "A", label: "Trade-In", color: "#f59e0b" },
  { id: "R", label: "Retired Loaner", color: "#10b981" },
];

const SAMPLE_VEHICLES = [
  { id: "v1", vin: "5N1DR3CB1SC258434", stockNumber: "SC258434P", stockType: "P", year: 2025, make: "NISSAN", model: "PATHFINDER", keys: 1, dateAcquired: Date.now() - 86400000 * 3, currentStep: "incoming", stepHistory: [{ step: "incoming", enteredAt: Date.now() - 86400000 * 2 }] },
  { id: "v2", vin: "1FMJU1K81REA19315", stockNumber: "REA19315P", stockType: "P", year: 2024, make: "FORD", model: "EXPEDITION", keys: 1, dateAcquired: Date.now() - 86400000 * 5, currentStep: "detail", stepHistory: [{ step: "incoming", enteredAt: Date.now() - 86400000 * 4, exitedAt: Date.now() - 86400000 * 2 }, { step: "detail", enteredAt: Date.now() - 86400000 * 2 }] },
  { id: "v3", vin: "1FTEW3K82SKE69722", stockNumber: "SKE69722P", stockType: "P", year: 2025, make: "FORD", model: "F150", keys: 1, dateAcquired: Date.now() - 86400000 * 7, currentStep: "inspection", stepHistory: [{ step: "incoming", enteredAt: Date.now() - 86400000 * 6, exitedAt: Date.now() - 86400000 * 5 }, { step: "detail", enteredAt: Date.now() - 86400000 * 5, exitedAt: Date.now() - 86400000 * 3 }, { step: "inspection", enteredAt: Date.now() - 86400000 * 3 }] },
  { id: "v4", vin: "5N1AL1FS1TC343750", stockNumber: "TC343750R", stockType: "R", year: 2026, make: "INFINITI", model: "QX60", keys: 2, dateAcquired: Date.now() - 86400000 * 12, currentStep: "repair", stepHistory: [{ step: "incoming", enteredAt: Date.now() - 86400000 * 10, exitedAt: Date.now() - 86400000 * 9 }, { step: "detail", enteredAt: Date.now() - 86400000 * 9, exitedAt: Date.now() - 86400000 * 8 }, { step: "inspection", enteredAt: Date.now() - 86400000 * 8, exitedAt: Date.now() - 86400000 * 7 }, { step: "photo", enteredAt: Date.now() - 86400000 * 7, exitedAt: Date.now() - 86400000 * 6 }, { step: "parts_pricing", enteredAt: Date.now() - 86400000 * 6, exitedAt: Date.now() - 86400000 * 5 }, { step: "approvals", enteredAt: Date.now() - 86400000 * 5, exitedAt: Date.now() - 86400000 * 4 }, { step: "parts_ordered", enteredAt: Date.now() - 86400000 * 4, exitedAt: Date.now() - 86400000 * 2 }, { step: "repair", enteredAt: Date.now() - 86400000 * 2 }] },
  { id: "v5", vin: "5N1AL1FS6TC341332", stockNumber: "TC341332R", stockType: "R", year: 2026, make: "INFINITI", model: "QX60", keys: 2, dateAcquired: Date.now() - 86400000 * 8, currentStep: "parts_pricing", stepHistory: [{ step: "incoming", enteredAt: Date.now() - 86400000 * 7, exitedAt: Date.now() - 86400000 * 6 }, { step: "detail", enteredAt: Date.now() - 86400000 * 6, exitedAt: Date.now() - 86400000 * 5 }, { step: "inspection", enteredAt: Date.now() - 86400000 * 5, exitedAt: Date.now() - 86400000 * 4 }, { step: "photo", enteredAt: Date.now() - 86400000 * 4, exitedAt: Date.now() - 86400000 * 3 }, { step: "parts_pricing", enteredAt: Date.now() - 86400000 * 3 }] },
  { id: "v6", vin: "2C4RC1GG9SR539572", stockNumber: "SR539572P", stockType: "P", year: 2025, make: "CHRYSLER", model: "PACIFICA", keys: 1, dateAcquired: Date.now() - 86400000 * 10, currentStep: "photo", stepHistory: [{ step: "incoming", enteredAt: Date.now() - 86400000 * 8, exitedAt: Date.now() - 86400000 * 6 }, { step: "detail", enteredAt: Date.now() - 86400000 * 6, exitedAt: Date.now() - 86400000 * 4 }, { step: "inspection", enteredAt: Date.now() - 86400000 * 4, exitedAt: Date.now() - 86400000 * 2 }, { step: "photo", enteredAt: Date.now() - 86400000 * 2 }] },
  { id: "v7", vin: "WA1LCBF75SD001087", stockNumber: "SD001087A", stockType: "A", year: 2025, make: "AUDI", model: "Q7", keys: 1, dateAcquired: Date.now() - 86400000 * 16, currentStep: "frontline", stepHistory: [{ step: "incoming", enteredAt: Date.now() - 86400000 * 14, exitedAt: Date.now() - 86400000 * 13 }, { step: "detail", enteredAt: Date.now() - 86400000 * 13, exitedAt: Date.now() - 86400000 * 12 }, { step: "inspection", enteredAt: Date.now() - 86400000 * 12, exitedAt: Date.now() - 86400000 * 11 }, { step: "photo", enteredAt: Date.now() - 86400000 * 11, exitedAt: Date.now() - 86400000 * 10 }, { step: "parts_pricing", enteredAt: Date.now() - 86400000 * 10, exitedAt: Date.now() - 86400000 * 9 }, { step: "approvals", enteredAt: Date.now() - 86400000 * 9, exitedAt: Date.now() - 86400000 * 8 }, { step: "parts_ordered", enteredAt: Date.now() - 86400000 * 8, exitedAt: Date.now() - 86400000 * 6 }, { step: "repair", enteredAt: Date.now() - 86400000 * 6, exitedAt: Date.now() - 86400000 * 4 }, { step: "cosmetic", enteredAt: Date.now() - 86400000 * 4, exitedAt: Date.now() - 86400000 * 2 }, { step: "qc", enteredAt: Date.now() - 86400000 * 2, exitedAt: Date.now() - 86400000 * 1 }, { step: "frontline", enteredAt: Date.now() - 86400000 * 1 }] },
];

function formatDuration(ms) {
  if (!ms || ms < 0) return "—";
  const hours = Math.floor(ms / 3600000);
  const days = Math.floor(hours / 24);
  const remainingHours = hours % 24;
  if (days > 0) return `${days}d ${remainingHours}h`;
  if (hours > 0) return `${hours}h`;
  return "<1h";
}

function getTimeInCurrentStep(vehicle) {
  const current = vehicle.stepHistory?.find(h => h.step === vehicle.currentStep && !h.exitedAt);
  if (!current) return 0;
  return Date.now() - current.enteredAt;
}

function getTotalReconTime(vehicle) {
  if (!vehicle.stepHistory?.length) return 0;
  const first = vehicle.stepHistory[0].enteredAt;
  return Date.now() - first;
}

function getTimeToTradeWalk(vehicle) {
  // Time from dateAcquired to when the vehicle entered the "detail" step
  if (!vehicle.dateAcquired) return null;
  const detailEntry = vehicle.stepHistory?.find(h => h.step === "detail");
  if (!detailEntry) return null; // hasn't reached detail yet
  return detailEntry.enteredAt - vehicle.dateAcquired;
}

function StockBadge({ type }) {
  const st = STOCK_TYPES.find(s => s.id === type) || STOCK_TYPES[0];
  return (
    <span style={{
      display: "inline-block",
      padding: "2px 8px",
      borderRadius: "4px",
      fontSize: "10px",
      fontWeight: 700,
      letterSpacing: "0.5px",
      background: st.color + "18",
      color: st.color,
      border: `1px solid ${st.color}30`,
      textTransform: "uppercase",
      fontFamily: "'JetBrains Mono', monospace"
    }}>
      {st.label}
    </span>
  );
}

function VehicleCard({ vehicle, onMove, onEdit, stepIndex, canEdit = true }) {
  const [showActions, setShowActions] = useState(false);
  const timeInStep = getTimeInCurrentStep(vehicle);
  const totalTime = getTotalReconTime(vehicle);
  const isUrgent = timeInStep > 86400000 * 4;

  return (
    <div
      className="vehicle-card"
      style={{
        background: "var(--card-bg)",
        borderRadius: "10px",
        padding: "14px",
        marginBottom: "8px",
        border: isUrgent ? "1px solid #f43f5e40" : "1px solid var(--border)",
        cursor: "pointer",
        transition: "all 0.2s ease",
        position: "relative",
        boxShadow: isUrgent ? "0 0 12px #f43f5e15" : "0 1px 3px rgba(0,0,0,0.06)",
      }}
      onClick={() => canEdit && setShowActions(!showActions)}
      onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-1px)"}
      onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
    >
      {isUrgent && (
        <div style={{ position: "absolute", top: "8px", right: "8px", fontSize: "10px", color: "#f43f5e", fontWeight: 700, display: "flex", alignItems: "center", gap: "3px" }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#f43f5e", display: "inline-block", animation: "pulse 2s infinite" }} />
          AGING
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
        <div>
          <div style={{ fontSize: "15px", fontWeight: 800, color: "var(--text)", fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "-0.3px" }}>
            {vehicle.year} {vehicle.make}
          </div>
          <div style={{ fontSize: "13px", color: "var(--text-secondary)", fontWeight: 500 }}>
            {vehicle.model}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: "6px", marginBottom: "8px", flexWrap: "wrap", alignItems: "center" }}>
        <StockBadge type={vehicle.stockType} />
        <span style={{ fontSize: "10px", color: "var(--text-muted)", fontFamily: "'JetBrains Mono', monospace" }}>
          #{vehicle.stockNumber}
        </span>
        {vehicle.roNumber && (
          <span style={{ fontSize: "9px", color: "#f59e0b", fontFamily: "'JetBrains Mono', monospace", background: "#f59e0b12", padding: "1px 5px", borderRadius: "3px", border: "1px solid #f59e0b25" }}>
            RO: {vehicle.roNumber}
          </span>
        )}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "11px", color: "var(--text-muted)" }}>
        <span>🔑 {vehicle.keys || "—"}</span>
        {vehicle.dateAcquired && (
          <span style={{ fontSize: "10px", fontFamily: "'JetBrains Mono', monospace" }}>
            📅 {new Date(vehicle.dateAcquired).toLocaleDateString()}
          </span>
        )}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "8px", paddingTop: "8px", borderTop: "1px solid var(--border)", fontSize: "10px" }}>
        <span style={{ color: isUrgent ? "#f43f5e" : "var(--text-muted)" }}>
          ⏱ Step: {formatDuration(timeInStep)}
        </span>
        <span style={{ color: "var(--text-muted)" }}>
          Total: {formatDuration(totalTime)}
        </span>
      </div>

      {(() => {
        const ttw = getTimeToTradeWalk(vehicle);
        return ttw !== null ? (
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "4px", fontSize: "10px" }}>
            <span style={{ color: "#f59e0b" }}>🚶 Trade Walk: {formatDuration(ttw)}</span>
          </div>
        ) : vehicle.dateAcquired && vehicle.currentStep === "incoming" ? (
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "4px", fontSize: "10px" }}>
            <span style={{ color: "var(--text-muted)" }}>🚶 Waiting: {formatDuration(Date.now() - vehicle.dateAcquired)}</span>
          </div>
        ) : null;
      })()}

      {showActions && (() => {
        const pipelineIdx = PIPELINE_STEPS.findIndex(s => s.id === vehicle.currentStep);
        const isInPipeline = pipelineIdx !== -1;
        return (
        <div style={{
          marginTop: "10px",
          paddingTop: "10px",
          borderTop: "1px dashed var(--border)",
          display: "flex",
          gap: "6px",
          flexWrap: "wrap",
        }}>
          {isInPipeline && pipelineIdx > 0 && (
            <button
              onClick={(e) => { e.stopPropagation(); onMove(vehicle.id, PIPELINE_STEPS[pipelineIdx - 1].id); }}
              style={{
                flex: 1, padding: "6px 8px", borderRadius: "6px", border: "1px solid var(--border)",
                background: "var(--bg)", color: "var(--text-secondary)", fontSize: "10px", fontWeight: 600,
                cursor: "pointer", transition: "all 0.15s", minWidth: "80px"
              }}
            >
              ← {PIPELINE_STEPS[pipelineIdx - 1].label}
            </button>
          )}
          {isInPipeline && pipelineIdx < PIPELINE_STEPS.length - 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); onMove(vehicle.id, PIPELINE_STEPS[pipelineIdx + 1].id); }}
              style={{
                flex: 1, padding: "6px 8px", borderRadius: "6px", border: "none",
                background: PIPELINE_STEPS[pipelineIdx + 1].color, color: "#fff", fontSize: "10px", fontWeight: 700,
                cursor: "pointer", transition: "all 0.15s", minWidth: "80px"
              }}
            >
              {PIPELINE_STEPS[pipelineIdx + 1].label} →
            </button>
          )}
          <button
            onClick={(e) => { e.stopPropagation(); onEdit(vehicle); }}
            style={{
              padding: "6px 10px", borderRadius: "6px", border: "1px solid var(--border)",
              background: "var(--bg)", color: "var(--text-muted)", fontSize: "10px", fontWeight: 600,
              cursor: "pointer"
            }}
          >
            ✏️
          </button>
        </div>
        );
      })()}
    </div>
  );
}

function AddVehicleModal({ onClose, onAdd }) {
  const [form, setForm] = useState({
    vin: "", stockNumber: "", stockType: "P", year: new Date().getFullYear(),
    make: "", model: "", keys: 1, dateAcquired: new Date().toISOString().split("T")[0], roNumber: ""
  });

  const handleSubmit = () => {
    if (!form.vin || !form.make || !form.model) return;
    const acquiredTs = form.dateAcquired ? new Date(form.dateAcquired + "T12:00:00").getTime() : Date.now();
    onAdd({
      ...form,
      id: "v" + Date.now(),
      year: parseInt(form.year),
      keys: parseInt(form.keys),
      dateAcquired: acquiredTs,
      currentStep: "incoming",
      stepHistory: [{ step: "incoming", enteredAt: Date.now() }],
    });
    onClose();
  };

  const inputStyle = {
    width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid var(--border)",
    background: "var(--bg)", color: "var(--text)", fontSize: "13px", fontFamily: "'JetBrains Mono', monospace",
    outline: "none", boxSizing: "border-box",
  };
  const labelStyle = { display: "block", fontSize: "11px", fontWeight: 700, color: "var(--text-muted)", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.5px" };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}
      onClick={onClose}>
      <div style={{ background: "var(--card-bg)", borderRadius: "16px", padding: "28px", width: "460px", maxWidth: "90vw", maxHeight: "90vh", overflow: "auto", border: "1px solid var(--border)", boxShadow: "0 25px 50px rgba(0,0,0,0.3)" }}
        onClick={e => e.stopPropagation()}>
        <h2 style={{ margin: "0 0 20px", fontSize: "20px", fontWeight: 800, color: "var(--text)", fontFamily: "'Space Grotesk', sans-serif" }}>
          📥 Add New Vehicle
        </h2>

        <div style={{ display: "grid", gap: "14px" }}>
          <div>
            <label style={labelStyle}>VIN</label>
            <input style={inputStyle} placeholder="e.g. 5N1DR3CB1SC258434" value={form.vin}
              onChange={e => setForm({ ...form, vin: e.target.value.toUpperCase() })} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div>
              <label style={labelStyle}>Repair Order #</label>
              <input style={inputStyle} placeholder="e.g. RO-12345" value={form.roNumber}
                onChange={e => setForm({ ...form, roNumber: e.target.value.toUpperCase() })} />
            </div>
            <div>
              <label style={labelStyle}>Stock Type</label>
              <select style={{ ...inputStyle, cursor: "pointer" }} value={form.stockType}
                onChange={e => setForm({ ...form, stockType: e.target.value })}>
                {STOCK_TYPES.map(st => <option key={st.id} value={st.id}>{st.label} ({st.id})</option>)}
              </select>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div>
              <label style={labelStyle}>Stock Number</label>
              <input style={inputStyle} placeholder="e.g. SC258434" value={form.stockNumber}
                onChange={e => setForm({ ...form, stockNumber: e.target.value.toUpperCase() })} />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr 2fr", gap: "12px" }}>
            <div>
              <label style={labelStyle}>Year</label>
              <input style={inputStyle} type="number" value={form.year}
                onChange={e => setForm({ ...form, year: e.target.value })} />
            </div>
            <div>
              <label style={labelStyle}>Make</label>
              <input style={inputStyle} placeholder="e.g. NISSAN" value={form.make}
                onChange={e => setForm({ ...form, make: e.target.value.toUpperCase() })} />
            </div>
            <div>
              <label style={labelStyle}>Model</label>
              <input style={inputStyle} placeholder="e.g. PATHFINDER" value={form.model}
                onChange={e => setForm({ ...form, model: e.target.value.toUpperCase() })} />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div>
              <label style={labelStyle}>Date Acquired</label>
              <input style={inputStyle} type="date" value={form.dateAcquired}
                onChange={e => setForm({ ...form, dateAcquired: e.target.value })} />
            </div>
            <div>
              <label style={labelStyle}>Keys</label>
              <input style={inputStyle} type="number" min="0" max="9" value={form.keys}
                onChange={e => setForm({ ...form, keys: e.target.value })} />
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: "10px", marginTop: "24px", justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{
            padding: "10px 20px", borderRadius: "8px", border: "1px solid var(--border)",
            background: "transparent", color: "var(--text-secondary)", fontSize: "13px", fontWeight: 600, cursor: "pointer"
          }}>Cancel</button>
          <button onClick={handleSubmit} style={{
            padding: "10px 24px", borderRadius: "8px", border: "none",
            background: "#6366f1", color: "#fff", fontSize: "13px", fontWeight: 700, cursor: "pointer",
            opacity: (!form.vin || !form.make || !form.model) ? 0.4 : 1,
          }}>Add Vehicle</button>
        </div>
      </div>
    </div>
  );
}

function EditVehicleModal({ vehicle, onClose, onSave }) {
  const [form, setForm] = useState({
    vin: vehicle.vin || "",
    stockNumber: vehicle.stockNumber || "",
    stockType: vehicle.stockType || "P",
    year: vehicle.year || new Date().getFullYear(),
    make: vehicle.make || "",
    model: vehicle.model || "",
    keys: vehicle.keys || 1,
    roNumber: vehicle.roNumber || "",
    dateAcquired: vehicle.dateAcquired ? new Date(vehicle.dateAcquired).toISOString().split("T")[0] : "",
  });

  const handleSave = () => {
    if (!form.vin || !form.make || !form.model) return;
    const acquiredTs = form.dateAcquired ? new Date(form.dateAcquired + "T12:00:00").getTime() : vehicle.dateAcquired || null;
    onSave(vehicle.id, {
      vin: form.vin,
      stockNumber: form.stockNumber,
      stockType: form.stockType,
      year: parseInt(form.year),
      make: form.make,
      model: form.model,
      keys: parseInt(form.keys),
      roNumber: form.roNumber,
      dateAcquired: acquiredTs,
    });
    onClose();
  };

  const inputStyle = {
    width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid var(--border)",
    background: "var(--bg)", color: "var(--text)", fontSize: "13px", fontFamily: "'JetBrains Mono', monospace",
    outline: "none", boxSizing: "border-box",
  };
  const labelStyle = { display: "block", fontSize: "11px", fontWeight: 700, color: "var(--text-muted)", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.5px" };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}
      onClick={onClose}>
      <div style={{ background: "var(--card-bg)", borderRadius: "16px", padding: "28px", width: "460px", maxWidth: "90vw", maxHeight: "90vh", overflow: "auto", border: "1px solid var(--border)", boxShadow: "0 25px 50px rgba(0,0,0,0.3)" }}
        onClick={e => e.stopPropagation()}>
        <h2 style={{ margin: "0 0 20px", fontSize: "20px", fontWeight: 800, color: "var(--text)", fontFamily: "'Space Grotesk', sans-serif" }}>
          ✏️ Edit Vehicle
        </h2>

        <div style={{ display: "grid", gap: "14px" }}>
          <div>
            <label style={labelStyle}>VIN</label>
            <input style={inputStyle} value={form.vin}
              onChange={e => setForm({ ...form, vin: e.target.value.toUpperCase() })} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div>
              <label style={labelStyle}>Repair Order #</label>
              <input style={inputStyle} value={form.roNumber}
                onChange={e => setForm({ ...form, roNumber: e.target.value.toUpperCase() })} />
            </div>
            <div>
              <label style={labelStyle}>Stock Type</label>
              <select style={{ ...inputStyle, cursor: "pointer" }} value={form.stockType}
                onChange={e => setForm({ ...form, stockType: e.target.value })}>
                {STOCK_TYPES.map(st => <option key={st.id} value={st.id}>{st.label} ({st.id})</option>)}
              </select>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div>
              <label style={labelStyle}>Stock Number</label>
              <input style={inputStyle} value={form.stockNumber}
                onChange={e => setForm({ ...form, stockNumber: e.target.value.toUpperCase() })} />
            </div>
            <div>
              <label style={labelStyle}>Year</label>
              <input style={inputStyle} type="number" value={form.year}
                onChange={e => setForm({ ...form, year: e.target.value })} />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div>
              <label style={labelStyle}>Make</label>
              <input style={inputStyle} value={form.make}
                onChange={e => setForm({ ...form, make: e.target.value.toUpperCase() })} />
            </div>
            <div>
              <label style={labelStyle}>Model</label>
              <input style={inputStyle} value={form.model}
                onChange={e => setForm({ ...form, model: e.target.value.toUpperCase() })} />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div>
              <label style={labelStyle}>Date Acquired</label>
              <input style={inputStyle} type="date" value={form.dateAcquired}
                onChange={e => setForm({ ...form, dateAcquired: e.target.value })} />
            </div>
            <div>
              <label style={labelStyle}>Keys</label>
              <input style={inputStyle} type="number" min="0" max="9" value={form.keys}
                onChange={e => setForm({ ...form, keys: e.target.value })} />
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: "10px", marginTop: "24px", justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{
            padding: "10px 20px", borderRadius: "8px", border: "1px solid var(--border)",
            background: "transparent", color: "var(--text-secondary)", fontSize: "13px", fontWeight: 600, cursor: "pointer"
          }}>Cancel</button>
          <button onClick={handleSave} style={{
            padding: "10px 24px", borderRadius: "8px", border: "none",
            background: "#f59e0b", color: "#fff", fontSize: "13px", fontWeight: 700, cursor: "pointer",
            opacity: (!form.vin || !form.make || !form.model) ? 0.4 : 1,
          }}>Save Changes</button>
        </div>
      </div>
    </div>
  );
}

function MoveToModal({ vehicle, onClose, onMove, onSell, onDelete, onEditInfo }) {
  const [confirmSold, setConfirmSold] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}
      onClick={onClose}>
      <div style={{ background: "var(--card-bg)", borderRadius: "16px", padding: "28px", width: "400px", maxWidth: "90vw", maxHeight: "90vh", overflow: "auto", border: "1px solid var(--border)", boxShadow: "0 25px 50px rgba(0,0,0,0.3)" }}
        onClick={e => e.stopPropagation()}>
        <h2 style={{ margin: "0 0 6px", fontSize: "18px", fontWeight: 800, color: "var(--text)", fontFamily: "'Space Grotesk', sans-serif" }}>
          Move Vehicle
        </h2>
        <p style={{ margin: "0 0 12px", fontSize: "13px", color: "var(--text-secondary)" }}>
          {vehicle.year} {vehicle.make} {vehicle.model} — #{vehicle.stockNumber}
        </p>

        {onEditInfo && (
          <button
            onClick={() => { onEditInfo(vehicle); onClose(); }}
            style={{
              display: "flex", alignItems: "center", gap: "8px", width: "100%",
              padding: "10px 14px", borderRadius: "8px", marginBottom: "12px",
              border: "1px solid #6366f130",
              background: "#6366f108",
              color: "#6366f1",
              fontSize: "13px", fontWeight: 600,
              cursor: "pointer", transition: "all 0.15s", textAlign: "left",
            }}
          >
            <span style={{ fontSize: "14px" }}>📝</span>
            <span style={{ flex: 1 }}>Edit Vehicle Info</span>
          </button>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          {RECON_STEPS.map((step, i) => (
            <div key={step.id}>
              {step.offRamp && (i === 0 || !RECON_STEPS[i - 1].offRamp) && (
                <div style={{ display: "flex", alignItems: "center", gap: "8px", margin: "8px 0 6px", padding: "0 4px" }}>
                  <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
                  <span style={{ fontSize: "9px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "1px" }}>Off-Ramp</span>
                  <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
                </div>
              )}
              <button
                disabled={step.id === vehicle.currentStep}
                onClick={() => { onMove(vehicle.id, step.id); onClose(); }}
                style={{
                  display: "flex", alignItems: "center", gap: "10px", width: "100%",
                  padding: "10px 14px", borderRadius: "8px",
                  border: step.id === vehicle.currentStep ? `2px solid ${step.color}` : step.offRamp ? `1px dashed ${step.color}50` : "1px solid var(--border)",
                  background: step.id === vehicle.currentStep ? step.color + "15" : step.offRamp ? step.color + "08" : "var(--bg)",
                  color: step.id === vehicle.currentStep ? step.color : "var(--text)",
                  fontSize: "13px", fontWeight: step.id === vehicle.currentStep ? 700 : 500,
                  cursor: step.id === vehicle.currentStep ? "default" : "pointer",
                  transition: "all 0.15s", textAlign: "left",
                }}
              >
                <span style={{ fontSize: "16px" }}>{step.icon}</span>
                <span style={{ flex: 1 }}>{step.label}</span>
                {step.id === vehicle.currentStep && <span style={{ fontSize: "10px", fontWeight: 700, color: step.color }}>CURRENT</span>}
                {step.offRamp && step.id !== vehicle.currentStep && <span style={{ fontSize: "9px", fontWeight: 600, color: step.color, background: step.color + "15", padding: "2px 6px", borderRadius: "4px" }}>OFF-RAMP</span>}
              </button>
            </div>
          ))}
        </div>

        {/* Sold divider and button */}
        {onSell && (
        <div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", margin: "12px 0 8px", padding: "0 4px" }}>
          <div style={{ flex: 1, height: 1, background: "#10b98140" }} />
          <span style={{ fontSize: "9px", fontWeight: 700, color: "#10b981", textTransform: "uppercase", letterSpacing: "1px" }}>Archive</span>
          <div style={{ flex: 1, height: 1, background: "#10b98140" }} />
        </div>

        {!confirmSold ? (
          <button
            onClick={() => setConfirmSold(true)}
            style={{
              display: "flex", alignItems: "center", gap: "10px", width: "100%",
              padding: "10px 14px", borderRadius: "8px",
              border: "1px dashed #10b98150",
              background: "#10b98108",
              color: "#10b981",
              fontSize: "13px", fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.15s", textAlign: "left",
            }}
          >
            <span style={{ fontSize: "16px" }}>💰</span>
            <span style={{ flex: 1 }}>Mark as Sold</span>
            <span style={{ fontSize: "9px", fontWeight: 600, color: "#10b981", background: "#10b98115", padding: "2px 6px", borderRadius: "4px" }}>ARCHIVE</span>
          </button>
        ) : (
          <div style={{
            padding: "12px 14px", borderRadius: "8px", border: "1px solid #f43f5e40",
            background: "#f43f5e08",
          }}>
            <p style={{ margin: "0 0 10px", fontSize: "12px", color: "var(--text-secondary)" }}>
              This will remove the vehicle from the active pipeline and archive it in the Sold tab. Continue?
            </p>
            <div style={{ display: "flex", gap: "8px" }}>
              <button onClick={() => setConfirmSold(false)} style={{
                flex: 1, padding: "8px", borderRadius: "6px", border: "1px solid var(--border)",
                background: "transparent", color: "var(--text-muted)", fontSize: "12px", fontWeight: 600, cursor: "pointer",
              }}>Cancel</button>
              <button onClick={() => { onSell(vehicle.id); onClose(); }} style={{
                flex: 1, padding: "8px", borderRadius: "6px", border: "none",
                background: "#10b981", color: "#fff", fontSize: "12px", fontWeight: 700, cursor: "pointer",
              }}>Confirm Sold</button>
            </div>
          </div>
        )}
        </div>)}

        {/* Delete button */}
        {onDelete && (
        <div>
        {!confirmDelete ? (
          <button
            onClick={() => setConfirmDelete(true)}
            style={{
              display: "flex", alignItems: "center", gap: "10px", width: "100%", marginTop: "6px",
              padding: "10px 14px", borderRadius: "8px",
              border: "1px dashed #f43f5e30",
              background: "#f43f5e05",
              color: "#f43f5e",
              fontSize: "13px", fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.15s", textAlign: "left",
            }}
          >
            <span style={{ fontSize: "16px" }}>🗑️</span>
            <span style={{ flex: 1 }}>Delete Vehicle</span>
            <span style={{ fontSize: "9px", fontWeight: 600, color: "#f43f5e", background: "#f43f5e12", padding: "2px 6px", borderRadius: "4px" }}>PERMANENT</span>
          </button>
        ) : (
          <div style={{
            padding: "12px 14px", borderRadius: "8px", border: "1px solid #f43f5e40",
            background: "#f43f5e08", marginTop: "6px",
          }}>
            <p style={{ margin: "0 0 10px", fontSize: "12px", color: "#f43f5e", fontWeight: 600 }}>
              ⚠️ This will permanently delete this vehicle and all its data. This cannot be undone.
            </p>
            <div style={{ display: "flex", gap: "8px" }}>
              <button onClick={() => setConfirmDelete(false)} style={{
                flex: 1, padding: "8px", borderRadius: "6px", border: "1px solid var(--border)",
                background: "transparent", color: "var(--text-muted)", fontSize: "12px", fontWeight: 600, cursor: "pointer",
              }}>Cancel</button>
              <button onClick={() => { onDelete(vehicle.id); onClose(); }} style={{
                flex: 1, padding: "8px", borderRadius: "6px", border: "none",
                background: "#f43f5e", color: "#fff", fontSize: "12px", fontWeight: 700, cursor: "pointer",
              }}>Delete Permanently</button>
            </div>
          </div>
        )}
        </div>)}

        <button onClick={onClose} style={{
          width: "100%", marginTop: "12px", padding: "10px", borderRadius: "8px",
          border: "1px solid var(--border)", background: "transparent",
          color: "var(--text-secondary)", fontSize: "13px", fontWeight: 600, cursor: "pointer"
        }}>Cancel</button>
      </div>
    </div>
  );
}

function VehicleDetailModal({ vehicle, onClose, stepHistory }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}
      onClick={onClose}>
      <div style={{ background: "var(--card-bg)", borderRadius: "16px", padding: "28px", width: "520px", maxWidth: "90vw", maxHeight: "85vh", overflow: "auto", border: "1px solid var(--border)", boxShadow: "0 25px 50px rgba(0,0,0,0.3)" }}
        onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "22px", fontWeight: 800, fontFamily: "'Space Grotesk', sans-serif", color: "var(--text)" }}>
              {vehicle.year} {vehicle.make} {vehicle.model}
            </h2>
            <div style={{ display: "flex", gap: "8px", alignItems: "center", marginTop: "6px" }}>
              <StockBadge type={vehicle.stockType} />
              <span style={{ fontSize: "12px", color: "var(--text-muted)", fontFamily: "'JetBrains Mono', monospace" }}>#{vehicle.stockNumber}</span>
            </div>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "var(--text-muted)", fontSize: "20px", cursor: "pointer" }}>✕</button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "24px" }}>
          {[
            ["VIN", vehicle.vin],
            ["RO Number", vehicle.roNumber || "—"],
            ["Keys", vehicle.keys || "—"],
            ["Date Acquired", vehicle.dateAcquired ? new Date(vehicle.dateAcquired).toLocaleDateString() : "—"],
            ["Total Recon Time", formatDuration(getTotalReconTime(vehicle))],
            ["Time to Trade Walk", (() => { const ttw = getTimeToTradeWalk(vehicle); return ttw !== null ? formatDuration(ttw) : vehicle.dateAcquired && vehicle.currentStep === "incoming" ? "Waiting (" + formatDuration(Date.now() - vehicle.dateAcquired) + ")" : "—"; })()],
          ].map(([label, val]) => (
            <div key={label} style={{ background: "var(--bg)", borderRadius: "8px", padding: "10px 12px" }}>
              <div style={{ fontSize: "10px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "2px" }}>{label}</div>
              <div style={{ fontSize: "14px", fontWeight: 600, color: label === "Time to Trade Walk" ? "#f59e0b" : "var(--text)", fontFamily: "'JetBrains Mono', monospace" }}>{val}</div>
            </div>
          ))}
        </div>

        <h3 style={{ fontSize: "13px", fontWeight: 700, color: "var(--text)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "12px" }}>
          Reconditioning Timeline
        </h3>

        <div style={{ position: "relative" }}>
          {RECON_STEPS.map((step, i) => {
            const history = vehicle.stepHistory?.find(h => h.step === step.id);
            const isCurrentStep = vehicle.currentStep === step.id;
            const isCompleted = history?.exitedAt;
            const duration = history ? (history.exitedAt || Date.now()) - history.enteredAt : null;

            return (
              <div key={step.id} style={{ display: "flex", gap: "12px", marginBottom: i < RECON_STEPS.length - 1 ? "0" : "0", position: "relative" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "24px", flexShrink: 0 }}>
                  <div style={{
                    width: 24, height: 24, borderRadius: "50%",
                    background: isCompleted ? step.color : isCurrentStep ? step.color : "var(--bg)",
                    border: `2px solid ${history ? step.color : "var(--border)"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "11px", color: (isCompleted || isCurrentStep) ? "#fff" : "var(--text-muted)",
                    fontWeight: 700, flexShrink: 0,
                    boxShadow: isCurrentStep ? `0 0 8px ${step.color}50` : "none",
                  }}>
                    {isCompleted ? "✓" : isCurrentStep ? "●" : ""}
                  </div>
                  {i < RECON_STEPS.length - 1 && (
                    <div style={{ width: 2, height: 28, background: isCompleted ? step.color + "60" : "var(--border)", flexShrink: 0 }} />
                  )}
                </div>
                <div style={{ paddingBottom: "16px", flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{
                      fontSize: "13px",
                      fontWeight: isCurrentStep ? 700 : 500,
                      color: history ? "var(--text)" : "var(--text-muted)",
                    }}>
                      {step.icon} {step.label}
                    </span>
                    {duration && (
                      <span style={{
                        fontSize: "11px", fontFamily: "'JetBrains Mono', monospace",
                        color: isCurrentStep ? step.color : "var(--text-muted)",
                        fontWeight: isCurrentStep ? 700 : 400,
                      }}>
                        {formatDuration(duration)}
                      </span>
                    )}
                  </div>
                  {history && (
                    <div style={{ fontSize: "10px", color: "var(--text-muted)", marginTop: "2px", fontFamily: "'JetBrains Mono', monospace" }}>
                      {new Date(history.enteredAt).toLocaleDateString()} {history.exitedAt ? `→ ${new Date(history.exitedAt).toLocaleDateString()}` : "(in progress)"}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function StatsBar({ vehicles }) {
  const total = vehicles.length;
  const frontline = vehicles.filter(v => v.currentStep === "frontline").length;
  const inProgress = total - frontline;
  const avgTime = vehicles.length > 0
    ? vehicles.reduce((sum, v) => sum + getTotalReconTime(v), 0) / vehicles.length
    : 0;
  const aging = vehicles.filter(v => getTimeInCurrentStep(v) > 86400000 * 4 && v.currentStep !== "frontline").length;
  const tradeWalkTimes = vehicles.map(v => getTimeToTradeWalk(v)).filter(t => t !== null);
  const avgTradeWalk = tradeWalkTimes.length > 0 ? tradeWalkTimes.reduce((a, b) => a + b, 0) / tradeWalkTimes.length : 0;

  const stats = [
    { label: "Total Vehicles", value: total, color: "#6366f1" },
    { label: "In Recon", value: inProgress, color: "#f59e0b" },
    { label: "Frontline Ready", value: frontline, color: "#10b981" },
    { label: "Avg Recon Time", value: formatDuration(avgTime), color: "#8b5cf6" },
    { label: "Avg Trade Walk", value: formatDuration(avgTradeWalk), color: "#f59e0b" },
    { label: "Aging (4d+)", value: aging, color: aging > 0 ? "#f43f5e" : "#10b981" },
  ];

  return (
    <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "20px" }}>
      {stats.map(s => (
        <div key={s.label} style={{
          flex: "1 1 160px", background: "var(--card-bg)", borderRadius: "12px",
          padding: "14px 16px", border: "1px solid var(--border)",
          minWidth: "140px",
        }}>
          <div style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px", color: "var(--text-muted)", marginBottom: "4px" }}>{s.label}</div>
          <div style={{ fontSize: "24px", fontWeight: 800, color: s.color, fontFamily: "'Space Grotesk', sans-serif" }}>{s.value}</div>
        </div>
      ))}
    </div>
  );
}

function PipelineProgress({ vehicles, selectedStep, onStepClick }) {
  return (
    <div style={{
      display: "flex", gap: "2px", marginBottom: "4px", background: "var(--card-bg)",
      borderRadius: "12px", padding: "14px 16px", border: "1px solid var(--border)", overflow: "auto",
    }}>
      {RECON_STEPS.map((step) => {
        const count = vehicles.filter(v => v.currentStep === step.id).length;
        const isSelected = selectedStep === step.id;
        return (
          <div key={step.id} style={{ flex: 1, textAlign: "center", minWidth: "60px", cursor: "pointer", transition: "all 0.15s" }}
            onClick={() => onStepClick(isSelected ? null : step.id)}>
            <div style={{
              height: "32px",
              background: isSelected ? step.color + "40" : count > 0 ? step.color + "30" : "var(--bg)",
              borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center",
              marginBottom: "4px",
              border: isSelected ? `2px solid ${step.color}` : count > 0 ? `1px solid ${step.color}40` : "1px solid transparent",
              boxShadow: isSelected ? `0 0 12px ${step.color}30` : "none",
              transform: isSelected ? "scale(1.05)" : "scale(1)",
              transition: "all 0.2s ease",
            }}>
              <span style={{ fontSize: "14px", fontWeight: 800, color: isSelected ? step.color : count > 0 ? step.color : "var(--text-muted)" }}>
                {count}
              </span>
            </div>
            <div style={{
              fontSize: "9px", fontWeight: isSelected ? 800 : 600,
              color: isSelected ? step.color : "var(--text-muted)",
              textTransform: "uppercase", letterSpacing: "0.3px", transition: "all 0.15s",
            }}>
              {step.label}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function StepDetailPanel({ stepId, vehicles, onClose, onMove, onViewDetail }) {
  const step = RECON_STEPS.find(s => s.id === stepId);
  const stepIdx = RECON_STEPS.findIndex(s => s.id === stepId);
  const stepVehicles = vehicles.filter(v => v.currentStep === stepId);

  if (!step) return null;

  return (
    <div style={{
      background: "var(--card-bg)", borderRadius: "12px", border: `1px solid ${step.color}30`,
      marginBottom: "20px", overflow: "hidden",
      animation: "slideDown 0.25s ease",
    }}>
      <style>{`@keyframes slideDown { from { opacity: 0; max-height: 0; transform: translateY(-8px); } to { opacity: 1; max-height: 800px; transform: translateY(0); } }`}</style>

      {/* Panel header */}
      <div style={{
        padding: "14px 18px", display: "flex", alignItems: "center", justifyContent: "space-between",
        borderBottom: `1px solid ${step.color}20`,
        background: `linear-gradient(135deg, ${step.color}10, transparent)`,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{
            width: 32, height: 32, borderRadius: "8px", background: step.color + "20",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px",
          }}>{step.icon}</span>
          <div>
            <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 800, color: "var(--text)", fontFamily: "'Space Grotesk', sans-serif" }}>
              {step.label}
            </h3>
            <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>
              {stepVehicles.length} vehicle{stepVehicles.length !== 1 ? "s" : ""} in this step
            </span>
          </div>
        </div>
        <button onClick={onClose} style={{
          background: "none", border: "1px solid var(--border)", borderRadius: "6px",
          color: "var(--text-muted)", fontSize: "12px", padding: "4px 10px", cursor: "pointer",
          fontWeight: 600,
        }}>✕ Close</button>
      </div>

      {/* Vehicle list */}
      {stepVehicles.length === 0 ? (
        <div style={{ padding: "40px 20px", textAlign: "center", color: "var(--text-muted)", fontSize: "13px" }}>
          No vehicles currently in {step.label}
        </div>
      ) : (
        <div style={{ overflow: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border)" }}>
                {["Vehicle", "Stock #", "Type", "VIN", "Keys", "Time in Step", "Total Recon", "Actions"].map(h => (
                  <th key={h} style={{
                    padding: "10px 14px", textAlign: "left", fontSize: "10px", fontWeight: 700,
                    color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px",
                    background: "var(--bg)", position: "sticky", top: 0,
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {stepVehicles.map((v, i) => {
                const timeInStep = getTimeInCurrentStep(v);
                const totalTime = getTotalReconTime(v);
                const isUrgent = timeInStep > 86400000 * 4;
                return (
                  <tr key={v.id} style={{
                    borderBottom: i < stepVehicles.length - 1 ? "1px solid var(--border)" : "none",
                    background: isUrgent ? "#f43f5e08" : "transparent",
                    transition: "background 0.15s",
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = step.color + "08"}
                    onMouseLeave={e => e.currentTarget.style.background = isUrgent ? "#f43f5e08" : "transparent"}
                  >
                    <td style={{ padding: "12px 14px" }}>
                      <div style={{ fontWeight: 700, color: "var(--text)", fontSize: "13px" }}>
                        {v.year} {v.make} {v.model}
                      </div>
                    </td>
                    <td style={{ padding: "12px 14px", fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "var(--text-secondary)" }}>
                      {v.stockNumber}
                    </td>
                    <td style={{ padding: "12px 14px" }}><StockBadge type={v.stockType} /></td>
                    <td style={{ padding: "12px 14px", fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "var(--text-muted)" }}>
                      {v.vin}
                    </td>
                    <td style={{ padding: "12px 14px", textAlign: "center" }}>🔑 {v.keys || "—"}</td>

                    <td style={{ padding: "12px 14px", fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: isUrgent ? "#f43f5e" : "var(--text-secondary)", fontWeight: isUrgent ? 700 : 400 }}>
                      {isUrgent && <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: "#f43f5e", marginRight: "4px", animation: "pulse 2s infinite" }} />}
                      {formatDuration(timeInStep)}
                    </td>
                    <td style={{ padding: "12px 14px", fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "var(--text-muted)" }}>
                      {formatDuration(totalTime)}
                    </td>
                    <td style={{ padding: "12px 14px" }}>
                      {(() => {
                        const pIdx = PIPELINE_STEPS.findIndex(s => s.id === v.currentStep);
                        const inPipeline = pIdx !== -1;
                        return (
                      <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
                        {inPipeline && pIdx > 0 && (
                          <button onClick={() => onMove(v.id, PIPELINE_STEPS[pIdx - 1].id)} style={{
                            padding: "4px 8px", borderRadius: "5px", border: "1px solid var(--border)",
                            background: "transparent", color: "var(--text-muted)", fontSize: "9px", fontWeight: 600,
                            cursor: "pointer", whiteSpace: "nowrap",
                          }}>
                            ← {PIPELINE_STEPS[pIdx - 1].label}
                          </button>
                        )}
                        {inPipeline && pIdx < PIPELINE_STEPS.length - 1 && (
                          <button onClick={() => onMove(v.id, PIPELINE_STEPS[pIdx + 1].id)} style={{
                            padding: "4px 8px", borderRadius: "5px", border: "none",
                            background: PIPELINE_STEPS[pIdx + 1].color, color: "#fff", fontSize: "9px", fontWeight: 700,
                            cursor: "pointer", whiteSpace: "nowrap",
                          }}>
                            {PIPELINE_STEPS[pIdx + 1].label} →
                          </button>
                        )}
                        <button onClick={() => onViewDetail(v)} style={{
                          padding: "4px 8px", borderRadius: "5px", border: "1px solid var(--border)",
                          background: "transparent", color: "var(--text-muted)", fontSize: "9px", cursor: "pointer",
                        }}>📋 Details</button>
                      </div>
                        );
                      })()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState(DEFAULT_USERS);
  const [vehicles, setVehicles] = useState(SAMPLE_VEHICLES);
  const [soldVehicles, setSoldVehicles] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showUserMgmt, setShowUserMgmt] = useState(false);
  const [editVehicle, setEditVehicle] = useState(null);
  const [editInfoVehicle, setEditInfoVehicle] = useState(null);
  const [detailVehicle, setDetailVehicle] = useState(null);
  const [view, setView] = useState("board");
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [selectedStep, setSelectedStep] = useState(null);
  const [expandedMonth, setExpandedMonth] = useState(null);
  const [listSort, setListSort] = useState("none");
  const [listSortDir, setListSortDir] = useState("desc");
  const scrollRef = useRef(null);

  // Permission helper
  const perms = currentUser ? (PERMISSIONS[currentUser.role] || {}) : {};
  const can = (perm) => perms[perm] === true;

  const moveVehicle = useCallback((vehicleId, toStep) => {
    setVehicles(prev => prev.map(v => {
      if (v.id !== vehicleId) return v;
      const now = Date.now();
      const updatedHistory = v.stepHistory.map(h =>
        h.step === v.currentStep && !h.exitedAt ? { ...h, exitedAt: now } : h
      );
      updatedHistory.push({ step: toStep, enteredAt: now });
      return { ...v, currentStep: toStep, stepHistory: updatedHistory };
    }));
  }, []);

  const sellVehicle = useCallback((vehicleId) => {
    setVehicles(prev => {
      const vehicle = prev.find(v => v.id === vehicleId);
      if (!vehicle) return prev;
      const now = Date.now();
      const updatedHistory = vehicle.stepHistory.map(h =>
        h.step === vehicle.currentStep && !h.exitedAt ? { ...h, exitedAt: now } : h
      );
      const soldRecord = {
        ...vehicle,
        currentStep: "sold",
        soldAt: now,
        stepHistory: [...updatedHistory, { step: "sold", enteredAt: now }],
      };
      setSoldVehicles(sp => [soldRecord, ...sp]);
      return prev.filter(v => v.id !== vehicleId);
    });
  }, []);

  const deleteVehicle = useCallback((vehicleId) => {
    setVehicles(prev => prev.filter(v => v.id !== vehicleId));
    setSoldVehicles(prev => prev.filter(v => v.id !== vehicleId));
  }, []);

  const addVehicle = useCallback((vehicle) => {
    setVehicles(prev => [vehicle, ...prev]);
  }, []);

  const updateVehicle = useCallback((vehicleId, updates) => {
    setVehicles(prev => prev.map(v => v.id === vehicleId ? { ...v, ...updates } : v));
  }, []);

  const toggleStepCheck = useCallback((vehicleId, stepId) => {
    setVehicles(prev => prev.map(v => {
      if (v.id !== vehicleId) return v;
      const checked = v.checkedSteps || {};
      return { ...v, checkedSteps: { ...checked, [stepId]: !checked[stepId] } };
    }));
  }, []);

  const filtered = vehicles.filter(v => {
    const matchesSearch = !search ||
      `${v.year} ${v.make} ${v.model} ${v.stockNumber} ${v.vin}`.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === "all" || v.stockType === filterType;
    return matchesSearch && matchesType;
  });

  // If not logged in, show login screen (MUST be after all hooks)
  if (!currentUser) {
    return <LoginScreen onLogin={setCurrentUser} users={users} />;
  }

  return (
    <div style={{
      "--bg": "#0f1117",
      "--card-bg": "#181a24",
      "--border": "#262938",
      "--text": "#e8eaf0",
      "--text-secondary": "#a0a4b8",
      "--text-muted": "#6b6f85",
      "--accent": "#6366f1",
      minHeight: "100vh",
      background: "var(--bg)",
      color: "var(--text)",
      fontFamily: "'Inter', -apple-system, sans-serif",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 3px; }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
        .vehicle-card:hover { border-color: #6366f140 !important; }
      `}</style>

      {/* Header */}
      <div style={{
        padding: "16px 24px",
        borderBottom: "1px solid var(--border)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "var(--card-bg)",
        position: "sticky",
        top: 0,
        zIndex: 100,
        flexWrap: "wrap",
        gap: "12px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            width: 36, height: 36, borderRadius: "10px", background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", fontWeight: 800,
            color: "#fff", fontFamily: "'Space Grotesk', sans-serif",
          }}>∞</div>
          <div>
            <h1 style={{ fontSize: "16px", fontWeight: 800, fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "-0.5px" }}>
              INFINITI RECON TRACKER
            </h1>
            <p style={{ fontSize: "10px", color: "var(--text-muted)", fontWeight: 500, letterSpacing: "0.5px", textTransform: "uppercase" }}>
              Vehicle Reconditioning Pipeline
            </p>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
          <input
            placeholder="Search vehicles..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              padding: "8px 12px", borderRadius: "8px", border: "1px solid var(--border)",
              background: "var(--bg)", color: "var(--text)", fontSize: "12px", width: "200px",
              outline: "none", fontFamily: "inherit",
            }}
          />
          <select
            value={filterType}
            onChange={e => setFilterType(e.target.value)}
            style={{
              padding: "8px 12px", borderRadius: "8px", border: "1px solid var(--border)",
              background: "var(--bg)", color: "var(--text)", fontSize: "12px", cursor: "pointer",
              outline: "none",
            }}
          >
            <option value="all">All Types</option>
            {STOCK_TYPES.map(st => <option key={st.id} value={st.id}>{st.label} ({st.id})</option>)}
          </select>

          <div style={{ display: "flex", borderRadius: "8px", border: "1px solid var(--border)", overflow: "hidden" }}>
            {[
              { id: "board", label: "Board", perm: "viewBoard" },
              { id: "list", label: "List", perm: "viewList" },
              { id: "metrics", label: "Metrics", perm: "viewMetrics" },
              { id: "archive", label: "Archive", perm: "viewMetrics" },
              { id: "sold", label: `Sold (${soldVehicles.length})`, perm: "viewSold" },
            ].filter(v => can(v.perm)).map(v => (
              <button key={v.id} onClick={() => setView(v.id)} style={{
                padding: "8px 14px", border: "none", fontSize: "11px", fontWeight: 700, cursor: "pointer",
                background: view === v.id ? (v.id === "sold" ? "#10b981" : v.id === "archive" ? "#f59e0b" : "var(--accent)") : "var(--bg)",
                color: view === v.id ? "#fff" : "var(--text-muted)",
                transition: "all 0.15s",
              }}>{v.label}</button>
            ))}
          </div>

          {can("addVehicles") && (
            <button onClick={() => setShowAddModal(true)} style={{
              padding: "8px 16px", borderRadius: "8px", border: "none",
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)", color: "#fff",
              fontSize: "12px", fontWeight: 700, cursor: "pointer", display: "flex",
              alignItems: "center", gap: "6px", transition: "all 0.2s",
            }}>
              + Add Vehicle
            </button>
          )}

          {/* User info & actions */}
          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginLeft: "4px" }}>
            {can("manageUsers") && (
              <button onClick={() => setShowUserMgmt(true)} style={{
                padding: "6px 10px", borderRadius: "6px", border: "1px solid var(--border)",
                background: "var(--bg)", color: "var(--text-muted)", fontSize: "11px", cursor: "pointer",
                fontWeight: 600, display: "flex", alignItems: "center", gap: "4px",
              }}>🛡️ Users</button>
            )}
            <div style={{
              display: "flex", alignItems: "center", gap: "6px",
              padding: "5px 10px", borderRadius: "8px", background: "var(--bg)", border: "1px solid var(--border)",
            }}>
              <span style={{ fontSize: "12px" }}>{ROLES[currentUser.role]?.icon}</span>
              <span style={{ fontSize: "11px", fontWeight: 600, color: "var(--text-secondary)" }}>{currentUser.name}</span>
              <span style={{ fontSize: "9px", fontWeight: 700, color: ROLES[currentUser.role]?.color, background: ROLES[currentUser.role]?.color + "15", padding: "2px 6px", borderRadius: "4px", textTransform: "uppercase" }}>
                {ROLES[currentUser.role]?.label}
              </span>
            </div>
            <button onClick={() => setCurrentUser(null)} style={{
              padding: "6px 10px", borderRadius: "6px", border: "1px solid #f43f5e30",
              background: "transparent", color: "#f43f5e", fontSize: "10px", cursor: "pointer", fontWeight: 700,
            }}>Logout</button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ padding: "20px 24px" }}>
        <StatsBar vehicles={vehicles} />
        <PipelineProgress vehicles={filtered} selectedStep={selectedStep} onStepClick={setSelectedStep} />

        {selectedStep && (
          <StepDetailPanel
            stepId={selectedStep}
            vehicles={filtered}
            onClose={() => setSelectedStep(null)}
            onMove={moveVehicle}
            onViewDetail={(v) => setDetailVehicle(v)}
          />
        )}

        {view === "board" && (() => {
          const incomingStep = RECON_STEPS.find(s => s.id === "incoming");
          const incomingVehicles = filtered.filter(v => v.currentStep === "incoming");
          return (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{
              background: "var(--card-bg)", borderRadius: "12px",
              border: `1px solid ${incomingStep.color}30`, display: "flex", flexDirection: "column",
            }}>
              <div style={{
                padding: "14px 18px", borderBottom: "1px solid var(--border)",
                display: "flex", alignItems: "center", justifyContent: "space-between",
                background: `linear-gradient(135deg, ${incomingStep.color}08, transparent)`,
                borderRadius: "12px 12px 0 0",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{
                    width: 32, height: 32, borderRadius: "8px", background: incomingStep.color + "20",
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px",
                  }}>📥</span>
                  <div>
                    <span style={{ fontSize: "14px", fontWeight: 800, color: "var(--text)", textTransform: "uppercase", letterSpacing: "0.3px", fontFamily: "'Space Grotesk', sans-serif" }}>
                      Incoming Vehicles
                    </span>
                    <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>
                      New vehicles waiting to enter the recon pipeline
                    </div>
                  </div>
                </div>
                <span style={{
                  fontSize: "18px", fontWeight: 800, color: incomingStep.color,
                  background: incomingStep.color + "15", padding: "4px 14px", borderRadius: "10px",
                  fontFamily: "'JetBrains Mono', monospace",
                }}>
                  {incomingVehicles.length}
                </span>
              </div>
              <div style={{ padding: "12px", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "8px", maxHeight: "calc(100vh - 380px)", overflowY: "auto" }}>
                {incomingVehicles.length === 0 ? (
                  <div style={{ padding: "40px 20px", textAlign: "center", fontSize: "13px", color: "var(--text-muted)", gridColumn: "1 / -1" }}>
                    <div style={{ fontSize: "32px", marginBottom: "8px" }}>📥</div>
                    No incoming vehicles — click <strong>+ Add Vehicle</strong> to add one
                  </div>
                ) : (
                  incomingVehicles.map(v => (
                    <VehicleCard
                      key={v.id}
                      vehicle={v}
                      stepIndex={0}
                      onMove={moveVehicle}
                      onEdit={(v) => setEditVehicle(v)}
                      canEdit={can("moveVehicles")}
                    />
                  ))
                )}
              </div>
            </div>
          </div>
          );
        })()}

        {view === "list" && (() => {
          const sortedFiltered = [...filtered].sort((a, b) => {
            let valA, valB;
            if (listSort === "stepTime") {
              valA = getTimeInCurrentStep(a); valB = getTimeInCurrentStep(b);
            } else if (listSort === "totalTime") {
              valA = getTotalReconTime(a); valB = getTotalReconTime(b);
            } else if (listSort === "step") {
              valA = RECON_STEPS.findIndex(s => s.id === a.currentStep);
              valB = RECON_STEPS.findIndex(s => s.id === b.currentStep);
            } else if (listSort === "vehicle") {
              valA = `${a.year} ${a.make} ${a.model}`;
              valB = `${b.year} ${b.make} ${b.model}`;
              return listSortDir === "asc" ? valA.localeCompare(valB) : valB.localeCompare(valA);
            } else {
              return 0;
            }
            return listSortDir === "asc" ? valA - valB : valB - valA;
          });

          const handleSort = (col) => {
            if (listSort === col) {
              setListSortDir(prev => prev === "asc" ? "desc" : "asc");
            } else {
              setListSort(col);
              setListSortDir("desc");
            }
          };

          const SortHeader = ({ col, label }) => {
            const isActive = listSort === col;
            return (
              <th
                onClick={() => handleSort(col)}
                style={{
                  padding: "12px 14px", textAlign: "left", fontSize: "10px", fontWeight: 700,
                  color: isActive ? "var(--accent)" : "var(--text-muted)",
                  textTransform: "uppercase", letterSpacing: "0.5px",
                  cursor: "pointer", userSelect: "none", transition: "color 0.15s",
                  whiteSpace: "nowrap",
                }}
              >
                {label} {isActive ? (listSortDir === "asc" ? "▲" : "▼") : "⇅"}
              </th>
            );
          };

          return (
          <div style={{ background: "var(--card-bg)", borderRadius: "12px", border: "1px solid var(--border)", overflow: "hidden" }}>
            <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border)" }}>
                  <SortHeader col="vehicle" label="Vehicle" />
                  <th style={{ padding: "12px 14px", textAlign: "left", fontSize: "10px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px" }}>Stock #</th>
                  <th style={{ padding: "12px 8px", textAlign: "center", fontSize: "10px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", minWidth: "280px" }}>
                    Step Progress
                  </th>
                  <SortHeader col="step" label="Current" />
                  <SortHeader col="stepTime" label="Step Time" />
                  <SortHeader col="totalTime" label="Total" />
                  <th style={{ padding: "12px 14px", textAlign: "left", fontSize: "10px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sortedFiltered.map(v => {
                  const currentStepInfo = RECON_STEPS.find(s => s.id === v.currentStep) || { color: "#6b6f85", icon: "❓", label: v.currentStep };
                  const currentPipelineIdx = PIPELINE_STEPS.findIndex(s => s.id === v.currentStep);
                  return (
                    <tr key={v.id} style={{ borderBottom: "1px solid var(--border)" }}>
                      <td style={{ padding: "10px 14px", fontWeight: 600, cursor: "pointer" }} onClick={() => setDetailVehicle(v)}>
                        <div>{v.year} {v.make} {v.model}</div>
                        {v.roNumber && <div style={{ fontSize: "9px", color: "#f59e0b", fontFamily: "'JetBrains Mono', monospace", marginTop: "2px" }}>RO: {v.roNumber}</div>}
                      </td>
                      <td style={{ padding: "10px 14px", fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "var(--text-secondary)" }}>
                        {v.stockNumber}
                      </td>
                      <td style={{ padding: "8px 8px" }} onClick={e => e.stopPropagation()}>
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                        <div style={{ display: "flex", gap: "2px", alignItems: "center", justifyContent: "center" }}>
                          {CHECKBOX_STEPS.map((step, sIdx) => {
                            const isChecked = !!(v.checkedSteps && v.checkedSteps[step.id]);
                            const isCurrent = v.currentStep === step.id;
                            const canToggle = can("moveVehicles");

                            return (
                              <div key={step.id} style={{ display: "flex", alignItems: "center", gap: "2px" }}>
                                <div
                                  onClick={() => {
                                    if (canToggle) toggleStepCheck(v.id, step.id);
                                  }}
                                  title={isChecked ? step.label + " ✓ Done" : step.label + " — Click to check off"}
                                  style={{
                                    width: 22, height: 22, borderRadius: "4px",
                                    border: isChecked ? "none" : isCurrent ? "2px solid " + step.color : "1px solid var(--border)",
                                    background: isChecked ? step.color : isCurrent ? step.color + "15" : "var(--bg)",
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    cursor: canToggle ? "pointer" : "default",
                                    transition: "all 0.15s",
                                    flexShrink: 0,
                                  }}
                                >
                                  {isChecked && (
                                    <span style={{ color: "#fff", fontSize: "11px", fontWeight: 800, lineHeight: 1 }}>✓</span>
                                  )}
                                  {isCurrent && !isChecked && (
                                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: step.color, display: "block" }} />
                                  )}
                                </div>
                                {sIdx < CHECKBOX_STEPS.length - 1 && (
                                  <div style={{
                                    width: 8, height: 2, flexShrink: 0,
                                    background: isChecked ? step.color + "60" : "var(--border)",
                                  }} />
                                )}
                              </div>
                            );
                          })}
                        </div>
                        <div style={{ display: "flex", gap: "2px", marginTop: "2px", justifyContent: "center" }}>
                          {CHECKBOX_STEPS.map((step, sIdx) => (
                            <div key={step.id} style={{
                              width: 22, textAlign: "center", fontSize: "7px", color: "var(--text-muted)",
                              fontWeight: 600, letterSpacing: "-0.3px", lineHeight: "1.1",
                              flexShrink: 0, marginRight: sIdx < CHECKBOX_STEPS.length - 1 ? "10px" : "0",
                            }}>
                              {step.label.split(" ")[0]}
                            </div>
                          ))}
                        </div>
                        </div>
                      </td>
                      <td style={{ padding: "10px 8px" }}>
                        <span style={{
                          padding: "3px 8px", borderRadius: "6px", fontSize: "10px", fontWeight: 600,
                          background: currentStepInfo.color + "20", color: currentStepInfo.color,
                          whiteSpace: "nowrap",
                        }}>
                          {currentStepInfo.icon} {currentStepInfo.label}
                        </span>
                      </td>
                      <td style={{ padding: "10px 8px", fontFamily: "'JetBrains Mono', monospace", fontSize: "11px" }}>
                        {formatDuration(getTimeInCurrentStep(v))}
                      </td>
                      <td style={{ padding: "10px 8px", fontFamily: "'JetBrains Mono', monospace", fontSize: "11px" }}>
                        {formatDuration(getTotalReconTime(v))}
                      </td>
                      <td style={{ padding: "10px 8px" }} onClick={e => e.stopPropagation()}>
                        {(() => {
                          const pIdx = PIPELINE_STEPS.findIndex(s => s.id === v.currentStep);
                          const inPipeline = pIdx !== -1;
                          return (
                        <div style={{ display: "flex", gap: "4px" }}>
                          <button onClick={() => setEditVehicle(v)} style={{
                            padding: "4px 8px", borderRadius: "6px", border: "1px solid var(--border)",
                            background: "transparent", color: "var(--text-muted)", fontSize: "10px", cursor: "pointer",
                          }}>✏️</button>
                        </div>
                          );
                        })()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            </div>
          </div>
          );
        })()}

        {view === "metrics" && (() => {
          // Calculate per-vehicle step durations
          const vehicleMetrics = filtered.map(v => {
            const stepDurations = {};
            RECON_STEPS.forEach(step => {
              const h = v.stepHistory?.find(sh => sh.step === step.id);
              if (h) {
                stepDurations[step.id] = (h.exitedAt || Date.now()) - h.enteredAt;
              }
            });
            // Total detail-to-frontline time
            const detailEntry = v.stepHistory?.find(h => h.step === "detail");
            const frontlineEntry = v.stepHistory?.find(h => h.step === "frontline");
            const detailToFrontline = detailEntry
              ? (frontlineEntry ? frontlineEntry.enteredAt : Date.now()) - detailEntry.enteredAt
              : null;
            return { vehicle: v, stepDurations, detailToFrontline };
          });

          // Average time per step across all vehicles
          const avgStepTimes = RECON_STEPS.filter(s => !s.offRamp).map(step => {
            const durations = vehicleMetrics
              .map(vm => vm.stepDurations[step.id])
              .filter(d => d != null);
            const avg = durations.length > 0 ? durations.reduce((a, b) => a + b, 0) / durations.length : 0;
            const max = durations.length > 0 ? Math.max(...durations) : 0;
            return { step, avg, max, count: durations.length };
          });

          const maxAvg = Math.max(...avgStepTimes.map(s => s.avg), 1);

          return (
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

              {/* Average Time Per Step */}
              <div style={{ background: "var(--card-bg)", borderRadius: "12px", border: "1px solid var(--border)", padding: "20px" }}>
                <h3 style={{ margin: "0 0 16px", fontSize: "14px", fontWeight: 800, color: "var(--text)", fontFamily: "'Space Grotesk', sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  📊 Average Time Per Step
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {avgStepTimes.map(({ step, avg, max, count }) => (
                    <div key={step.id} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{ width: "120px", flexShrink: 0, fontSize: "12px", fontWeight: 600, color: "var(--text)", display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>{step.icon}</span> {step.label}
                      </div>
                      <div style={{ flex: 1, height: "28px", background: "var(--bg)", borderRadius: "6px", overflow: "hidden", position: "relative" }}>
                        <div style={{
                          height: "100%",
                          width: `${maxAvg > 0 ? (avg / maxAvg) * 100 : 0}%`,
                          background: `linear-gradient(90deg, ${step.color}90, ${step.color})`,
                          borderRadius: "6px",
                          transition: "width 0.5s ease",
                          minWidth: avg > 0 ? "2px" : "0",
                        }} />
                        <div style={{
                          position: "absolute", inset: 0, display: "flex", alignItems: "center",
                          paddingLeft: "10px", fontSize: "11px", fontWeight: 700,
                          color: "var(--text)", fontFamily: "'JetBrains Mono', monospace",
                        }}>
                          {avg > 0 ? formatDuration(avg) : "—"}
                        </div>
                      </div>
                      <div style={{ width: "60px", flexShrink: 0, fontSize: "10px", color: "var(--text-muted)", textAlign: "right" }}>
                        {count} vehicle{count !== 1 ? "s" : ""}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Per-Vehicle Breakdown Table */}
              <div style={{ background: "var(--card-bg)", borderRadius: "12px", border: "1px solid var(--border)", overflow: "hidden" }}>
                <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)" }}>
                  <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 800, color: "var(--text)", fontFamily: "'Space Grotesk', sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                    🚗 Per-Vehicle Reconditioning Breakdown
                  </h3>
                </div>
                <div style={{ overflow: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid var(--border)" }}>
                        <th style={{ padding: "10px 12px", textAlign: "left", fontSize: "10px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", position: "sticky", left: 0, background: "var(--card-bg)", zIndex: 2, minWidth: "150px" }}>Vehicle</th>
                        {PIPELINE_STEPS.map(step => (
                          <th key={step.id} style={{ padding: "10px 8px", textAlign: "center", fontSize: "9px", fontWeight: 700, color: step.color, textTransform: "uppercase", letterSpacing: "0.3px", minWidth: "75px" }}>
                            {step.icon}<br/>{step.label}
                          </th>
                        ))}
                        <th style={{ padding: "10px 12px", textAlign: "center", fontSize: "10px", fontWeight: 800, color: "#6366f1", textTransform: "uppercase", letterSpacing: "0.5px", minWidth: "110px", background: "#6366f108" }}>
                          Detail → Frontline
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {vehicleMetrics.map(({ vehicle: v, stepDurations, detailToFrontline }, i) => (
                        <tr key={v.id} style={{ borderBottom: "1px solid var(--border)" }}
                          onMouseEnter={e => e.currentTarget.style.background = "#ffffff05"}
                          onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                        >
                          <td style={{ padding: "10px 12px", position: "sticky", left: 0, background: "var(--card-bg)", zIndex: 1 }}>
                            <div style={{ fontWeight: 700, fontSize: "12px", color: "var(--text)" }}>{v.year} {v.make} {v.model}</div>
                            <div style={{ display: "flex", gap: "6px", alignItems: "center", marginTop: "2px" }}>
                              <StockBadge type={v.stockType} />
                              <span style={{ fontSize: "9px", color: "var(--text-muted)", fontFamily: "'JetBrains Mono', monospace" }}>#{v.stockNumber}</span>
                            </div>
                          </td>
                          {PIPELINE_STEPS.map(step => {
                            const dur = stepDurations[step.id];
                            const isCurrentStep = v.currentStep === step.id;
                            const isLong = dur && dur > 86400000 * 4;
                            return (
                              <td key={step.id} style={{
                                padding: "10px 8px", textAlign: "center",
                                fontFamily: "'JetBrains Mono', monospace", fontSize: "11px",
                                color: isLong ? "#f43f5e" : isCurrentStep ? step.color : dur ? "var(--text-secondary)" : "var(--text-muted)",
                                fontWeight: isCurrentStep ? 700 : 400,
                                background: isCurrentStep ? step.color + "08" : "transparent",
                              }}>
                                {dur ? formatDuration(dur) : "—"}
                                {isCurrentStep && <div style={{ fontSize: "8px", color: step.color, fontWeight: 700, marginTop: "1px" }}>ACTIVE</div>}
                              </td>
                            );
                          })}
                          <td style={{
                            padding: "10px 12px", textAlign: "center",
                            fontFamily: "'JetBrains Mono', monospace", fontSize: "12px",
                            fontWeight: 800,
                            color: detailToFrontline ? "#6366f1" : "var(--text-muted)",
                            background: "#6366f108",
                          }}>
                            {detailToFrontline ? formatDuration(detailToFrontline) : "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Summary Stats */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
                {(() => {
                  const d2fTimes = vehicleMetrics.map(vm => vm.detailToFrontline).filter(d => d != null && d > 0);
                  const avgD2F = d2fTimes.length > 0 ? d2fTimes.reduce((a, b) => a + b, 0) / d2fTimes.length : 0;
                  const fastestD2F = d2fTimes.length > 0 ? Math.min(...d2fTimes) : 0;
                  const slowestD2F = d2fTimes.length > 0 ? Math.max(...d2fTimes) : 0;
                  const slowestStep = avgStepTimes.length > 0 ? avgStepTimes.reduce((a, b) => a.avg > b.avg ? a : b, avgStepTimes[0]) : null;
                  const stepsWithTime = avgStepTimes.filter(s => s.avg > 0);
                  const fastestStep = stepsWithTime.length > 0 ? stepsWithTime.reduce((a, b) => a.avg < b.avg ? a : b, stepsWithTime[0]) : null;

                  return [
                    { label: "Avg Detail → Frontline", value: formatDuration(avgD2F), color: "#6366f1", sub: `${d2fTimes.length} vehicles completed` },
                    { label: "Fastest Recon", value: formatDuration(fastestD2F), color: "#10b981", sub: "Best turnaround" },
                    { label: "Slowest Recon", value: formatDuration(slowestD2F), color: "#f43f5e", sub: "Needs attention" },
                    { label: "Bottleneck Step", value: slowestStep?.step?.label || "—", color: slowestStep?.step?.color || "#888", sub: `Avg ${formatDuration(slowestStep?.avg || 0)}` },
                    { label: "Fastest Step", value: fastestStep?.step?.label || "—", color: fastestStep?.step?.color || "#888", sub: `Avg ${formatDuration(fastestStep?.avg || 0)}` },
                  ].map(s => (
                    <div key={s.label} style={{
                      background: "var(--card-bg)", borderRadius: "12px", padding: "16px 18px",
                      border: "1px solid var(--border)",
                    }}>
                      <div style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px", color: "var(--text-muted)", marginBottom: "6px" }}>{s.label}</div>
                      <div style={{ fontSize: "22px", fontWeight: 800, color: s.color, fontFamily: "'Space Grotesk', sans-serif" }}>{s.value}</div>
                      <div style={{ fontSize: "10px", color: "var(--text-muted)", marginTop: "2px" }}>{s.sub}</div>
                    </div>
                  ));
                })()}
              </div>
            </div>
          );
        })()}

        {view === "archive" && (() => {
          // Combine all vehicles (active + sold) for historical data
          const allVehicles = [...vehicles, ...soldVehicles];

          // Build monthly archive from ALL vehicles based on when they entered the pipeline
          const archiveMap = {};
          allVehicles.forEach(v => {
            if (!v.stepHistory || !v.stepHistory.length) return;
            const firstEntry = v.stepHistory[0].enteredAt;
            const d = new Date(firstEntry);
            const key = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
            const label = d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
            if (!archiveMap[key]) archiveMap[key] = { key, label, vehicles: [], soldCount: 0, activeCount: 0, totalRecon: 0, stepTimes: {} };

            const isSold = v.currentStep === "sold";
            const totalRecon = getTotalReconTime(v);
            archiveMap[key].vehicles.push(v);
            if (isSold) archiveMap[key].soldCount++; else archiveMap[key].activeCount++;
            archiveMap[key].totalRecon += totalRecon;

            // Calculate step times for this vehicle
            PIPELINE_STEPS.forEach(step => {
              const h = v.stepHistory.find(sh => sh.step === step.id);
              if (h) {
                if (!archiveMap[key].stepTimes[step.id]) archiveMap[key].stepTimes[step.id] = [];
                archiveMap[key].stepTimes[step.id].push((h.exitedAt || Date.now()) - h.enteredAt);
              }
            });
          });

          const archiveData = Object.values(archiveMap).sort((a, b) => b.key.localeCompare(a.key));

          return (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {/* Archive header stats */}
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                {[
                  { label: "Total Months Tracked", value: archiveData.length, color: "#f59e0b" },
                  { label: "Total Vehicles Processed", value: allVehicles.length, color: "#6366f1" },
                  { label: "Total Sold", value: soldVehicles.length, color: "#10b981" },
                  { label: "Overall Avg Recon", value: formatDuration(allVehicles.length > 0 ? allVehicles.reduce((s, v) => s + getTotalReconTime(v), 0) / allVehicles.length : 0), color: "#8b5cf6" },
                ].map(s => (
                  <div key={s.label} style={{
                    flex: "1 1 180px", background: "var(--card-bg)", borderRadius: "12px",
                    padding: "14px 16px", border: "1px solid var(--border)", minWidth: "140px",
                  }}>
                    <div style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px", color: "var(--text-muted)", marginBottom: "4px" }}>{s.label}</div>
                    <div style={{ fontSize: "24px", fontWeight: 800, color: s.color, fontFamily: "'Space Grotesk', sans-serif" }}>{s.value}</div>
                  </div>
                ))}
              </div>

              {/* Monthly trend bar */}
              {archiveData.length > 0 && (
                <div style={{ background: "var(--card-bg)", borderRadius: "12px", border: "1px solid var(--border)", padding: "20px" }}>
                  <h3 style={{ margin: "0 0 16px", fontSize: "13px", fontWeight: 800, color: "var(--text)", fontFamily: "'Space Grotesk', sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                    📈 Monthly Vehicle Volume
                  </h3>
                  <div style={{ display: "flex", alignItems: "flex-end", gap: "6px", height: "120px" }}>
                    {[...archiveData].reverse().slice(-12).map(m => {
                      const maxCount = Math.max(...archiveData.map(a => a.vehicles.length), 1);
                      const height = (m.vehicles.length / maxCount) * 100;
                      return (
                        <div key={m.key} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", minWidth: "40px" }}>
                          <span style={{ fontSize: "11px", fontWeight: 800, color: "#f59e0b", fontFamily: "'JetBrains Mono', monospace" }}>{m.vehicles.length}</span>
                          <div style={{
                            width: "100%", height: height + "%", minHeight: "4px",
                            background: "linear-gradient(180deg, #f59e0b, #f59e0b80)",
                            borderRadius: "4px 4px 0 0",
                            transition: "height 0.5s ease",
                          }} />
                          <span style={{ fontSize: "8px", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", whiteSpace: "nowrap" }}>
                            {new Date(m.vehicles[0]?.stepHistory[0]?.enteredAt || Date.now()).toLocaleDateString("en-US", { month: "short" })}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Monthly accordion cards */}
              {archiveData.length === 0 ? (
                <div style={{
                  background: "var(--card-bg)", borderRadius: "12px", border: "1px solid var(--border)",
                  padding: "60px 20px", textAlign: "center",
                }}>
                  <div style={{ fontSize: "40px", marginBottom: "12px" }}>📁</div>
                  <div style={{ fontSize: "15px", fontWeight: 700, color: "var(--text)", marginBottom: "4px" }}>No Archive Data Yet</div>
                  <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>Monthly metrics will appear here as vehicles are processed.</div>
                </div>
              ) : (
                archiveData.map(month => {
                  const isExpanded = expandedMonth === month.key;
                  const avgRecon = month.vehicles.length > 0 ? month.totalRecon / month.vehicles.length : 0;
                  const soldPct = month.vehicles.length > 0 ? Math.round((month.soldCount / month.vehicles.length) * 100) : 0;

                  return (
                    <div key={month.key} style={{
                      background: "var(--card-bg)", borderRadius: "12px",
                      border: isExpanded ? "1px solid #f59e0b40" : "1px solid var(--border)",
                      overflow: "hidden", transition: "all 0.2s",
                    }}>
                      {/* Month header — clickable */}
                      <div
                        onClick={() => setExpandedMonth(isExpanded ? null : month.key)}
                        style={{
                          padding: "16px 20px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between",
                          background: isExpanded ? "#f59e0b08" : "transparent",
                          transition: "all 0.15s",
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                          <span style={{ fontSize: "20px", transition: "transform 0.2s", transform: isExpanded ? "rotate(90deg)" : "rotate(0)" }}>▶</span>
                          <div>
                            <div style={{ fontSize: "16px", fontWeight: 800, color: "var(--text)", fontFamily: "'Space Grotesk', sans-serif" }}>
                              {month.label}
                            </div>
                            <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>
                              {month.vehicles.length} vehicle{month.vehicles.length !== 1 ? "s" : ""} processed
                            </div>
                          </div>
                        </div>
                        <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                          <div style={{ textAlign: "right" }}>
                            <div style={{ fontSize: "9px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase" }}>Avg Recon</div>
                            <div style={{ fontSize: "14px", fontWeight: 800, color: "#8b5cf6", fontFamily: "'JetBrains Mono', monospace" }}>{formatDuration(avgRecon)}</div>
                          </div>
                          <div style={{ textAlign: "right" }}>
                            <div style={{ fontSize: "9px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase" }}>Sold</div>
                            <div style={{ fontSize: "14px", fontWeight: 800, color: "#10b981", fontFamily: "'JetBrains Mono', monospace" }}>{month.soldCount}</div>
                          </div>
                          <div style={{ textAlign: "right" }}>
                            <div style={{ fontSize: "9px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase" }}>Active</div>
                            <div style={{ fontSize: "14px", fontWeight: 800, color: "#6366f1", fontFamily: "'JetBrains Mono', monospace" }}>{month.activeCount}</div>
                          </div>
                        </div>
                      </div>

                      {/* Expanded content */}
                      {isExpanded && (
                        <div style={{ borderTop: "1px solid var(--border)", padding: "20px" }}>
                          {/* Step breakdown */}
                          <h4 style={{ margin: "0 0 12px", fontSize: "11px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                            Average Time Per Step
                          </h4>
                          <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "20px" }}>
                            {PIPELINE_STEPS.map(step => {
                              const times = month.stepTimes[step.id] || [];
                              const avg = times.length > 0 ? times.reduce((a, b) => a + b, 0) / times.length : 0;
                              const maxAvg = Math.max(...PIPELINE_STEPS.map(s => {
                                const t = month.stepTimes[s.id] || [];
                                return t.length > 0 ? t.reduce((a, b) => a + b, 0) / t.length : 0;
                              }), 1);
                              return (
                                <div key={step.id} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                  <div style={{ width: "110px", flexShrink: 0, fontSize: "11px", fontWeight: 600, color: "var(--text)", display: "flex", alignItems: "center", gap: "4px" }}>
                                    <span style={{ fontSize: "12px" }}>{step.icon}</span> {step.label}
                                  </div>
                                  <div style={{ flex: 1, height: "22px", background: "var(--bg)", borderRadius: "4px", overflow: "hidden", position: "relative" }}>
                                    <div style={{
                                      height: "100%", width: maxAvg > 0 ? (avg / maxAvg) * 100 + "%" : "0%",
                                      background: step.color + "90", borderRadius: "4px", transition: "width 0.4s ease",
                                      minWidth: avg > 0 ? "2px" : "0",
                                    }} />
                                    <div style={{
                                      position: "absolute", inset: 0, display: "flex", alignItems: "center",
                                      paddingLeft: "8px", fontSize: "10px", fontWeight: 700, color: "var(--text)",
                                      fontFamily: "'JetBrains Mono', monospace",
                                    }}>
                                      {avg > 0 ? formatDuration(avg) : "—"}
                                    </div>
                                  </div>
                                  <div style={{ width: "50px", fontSize: "9px", color: "var(--text-muted)", textAlign: "right" }}>
                                    {times.length} veh
                                  </div>
                                </div>
                              );
                            })}
                          </div>

                          {/* Vehicle list for this month */}
                          <h4 style={{ margin: "0 0 10px", fontSize: "11px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                            Vehicles ({month.vehicles.length})
                          </h4>
                          <div style={{ overflow: "auto", borderRadius: "8px", border: "1px solid var(--border)" }}>
                            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px" }}>
                              <thead>
                                <tr style={{ borderBottom: "1px solid var(--border)" }}>
                                  {["Vehicle", "Stock #", "Type", "Status", "Recon Time"].map(h => (
                                    <th key={h} style={{ padding: "8px 12px", textAlign: "left", fontSize: "9px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", background: "var(--bg)" }}>{h}</th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {month.vehicles.map(v => {
                                  const stepInfo = RECON_STEPS.find(s => s.id === v.currentStep) || { color: "#6b6f85", icon: "❓", label: v.currentStep };
                                  const isSold = v.currentStep === "sold";
                                  return (
                                    <tr key={v.id} style={{ borderBottom: "1px solid var(--border)" }}>
                                      <td style={{ padding: "8px 12px", fontWeight: 600, fontSize: "12px" }}>{v.year} {v.make} {v.model}</td>
                                      <td style={{ padding: "8px 12px", fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "var(--text-secondary)" }}>{v.stockNumber}</td>
                                      <td style={{ padding: "8px 12px" }}><StockBadge type={v.stockType} /></td>
                                      <td style={{ padding: "8px 12px" }}>
                                        {isSold ? (
                                          <span style={{ padding: "2px 8px", borderRadius: "4px", fontSize: "10px", fontWeight: 700, background: "#10b98118", color: "#10b981" }}>SOLD</span>
                                        ) : (
                                          <span style={{ padding: "2px 8px", borderRadius: "4px", fontSize: "10px", fontWeight: 600, background: stepInfo.color + "18", color: stepInfo.color }}>{stepInfo.icon} {stepInfo.label}</span>
                                        )}
                                      </td>
                                      <td style={{ padding: "8px 12px", fontFamily: "'JetBrains Mono', monospace", fontSize: "11px" }}>{formatDuration(getTotalReconTime(v))}</td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          );
        })()}

        {view === "sold" && (() => {
          const filteredSold = soldVehicles.filter(v => {
            const matchesSearch = !search ||
              `${v.year} ${v.make} ${v.model} ${v.stockNumber} ${v.vin}`.toLowerCase().includes(search.toLowerCase());
            const matchesType = filterType === "all" || v.stockType === filterType;
            return matchesSearch && matchesType;
          });

          // Build monthly data from ALL sold vehicles (not filtered)
          const monthlyMap = {};
          soldVehicles.forEach(v => {
            if (!v.soldAt) return;
            const d = new Date(v.soldAt);
            const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
            const label = d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
            if (!monthlyMap[key]) monthlyMap[key] = { key, label, count: 0, totalRecon: 0, vehicles: [] };
            const reconTime = getTotalReconTime(v);
            monthlyMap[key].count++;
            monthlyMap[key].totalRecon += reconTime;
            monthlyMap[key].vehicles.push(v);
          });

          // Sort by month key and get last 12 months
          const monthlyData = Object.values(monthlyMap)
            .sort((a, b) => a.key.localeCompare(b.key))
            .slice(-12);

          const maxMonthlyCount = Math.max(...monthlyData.map(m => m.count), 1);
          const maxMonthlyRecon = Math.max(...monthlyData.map(m => m.count > 0 ? m.totalRecon / m.count : 0), 1);

          return (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {/* Sold summary cards */}
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                {[
                  { label: "Total Sold", value: soldVehicles.length, color: "#10b981" },
                  { label: "Avg Recon Time", value: formatDuration(soldVehicles.length > 0 ? soldVehicles.reduce((s, v) => s + getTotalReconTime(v), 0) / soldVehicles.length : 0), color: "#8b5cf6" },
                  { label: "This Month", value: (() => { const now = new Date(); const key = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`; return monthlyMap[key]?.count || 0; })(), color: "#f59e0b" },
                ].map(s => (
                  <div key={s.label} style={{
                    flex: "1 1 180px", background: "var(--card-bg)", borderRadius: "12px",
                    padding: "14px 16px", border: "1px solid var(--border)", minWidth: "140px",
                  }}>
                    <div style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px", color: "var(--text-muted)", marginBottom: "4px" }}>{s.label}</div>
                    <div style={{ fontSize: "24px", fontWeight: 800, color: s.color, fontFamily: "'Space Grotesk', sans-serif" }}>{s.value}</div>
                  </div>
                ))}
              </div>

              {/* Monthly Breakdown Chart */}
              {monthlyData.length > 0 && (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  {/* Vehicles Sold Per Month */}
                  <div style={{ background: "var(--card-bg)", borderRadius: "12px", border: "1px solid var(--border)", padding: "20px" }}>
                    <h3 style={{ margin: "0 0 16px", fontSize: "13px", fontWeight: 800, color: "var(--text)", fontFamily: "'Space Grotesk', sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                      📊 Vehicles Sold Per Month
                    </h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      {monthlyData.map(m => (
                        <div key={m.key} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <div style={{ width: "70px", flexShrink: 0, fontSize: "11px", fontWeight: 600, color: "var(--text-secondary)", fontFamily: "'JetBrains Mono', monospace" }}>
                            {m.label}
                          </div>
                          <div style={{ flex: 1, height: "26px", background: "var(--bg)", borderRadius: "6px", overflow: "hidden", position: "relative" }}>
                            <div style={{
                              height: "100%",
                              width: `${(m.count / maxMonthlyCount) * 100}%`,
                              background: "linear-gradient(90deg, #10b98190, #10b981)",
                              borderRadius: "6px",
                              transition: "width 0.5s ease",
                              minWidth: "2px",
                            }} />
                            <div style={{
                              position: "absolute", inset: 0, display: "flex", alignItems: "center",
                              paddingLeft: "10px", fontSize: "12px", fontWeight: 800,
                              color: "var(--text)", fontFamily: "'JetBrains Mono', monospace",
                            }}>
                              {m.count}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Avg Recon Time Per Month */}
                  <div style={{ background: "var(--card-bg)", borderRadius: "12px", border: "1px solid var(--border)", padding: "20px" }}>
                    <h3 style={{ margin: "0 0 16px", fontSize: "13px", fontWeight: 800, color: "var(--text)", fontFamily: "'Space Grotesk', sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                      ⏱ Avg Recon Time Per Month
                    </h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      {monthlyData.map(m => {
                        const avgRecon = m.count > 0 ? m.totalRecon / m.count : 0;
                        return (
                          <div key={m.key} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                            <div style={{ width: "70px", flexShrink: 0, fontSize: "11px", fontWeight: 600, color: "var(--text-secondary)", fontFamily: "'JetBrains Mono', monospace" }}>
                              {m.label}
                            </div>
                            <div style={{ flex: 1, height: "26px", background: "var(--bg)", borderRadius: "6px", overflow: "hidden", position: "relative" }}>
                              <div style={{
                                height: "100%",
                                width: `${(avgRecon / maxMonthlyRecon) * 100}%`,
                                background: `linear-gradient(90deg, #8b5cf690, #8b5cf6)`,
                                borderRadius: "6px",
                                transition: "width 0.5s ease",
                                minWidth: avgRecon > 0 ? "2px" : "0",
                              }} />
                              <div style={{
                                position: "absolute", inset: 0, display: "flex", alignItems: "center",
                                paddingLeft: "10px", fontSize: "11px", fontWeight: 700,
                                color: "var(--text)", fontFamily: "'JetBrains Mono', monospace",
                              }}>
                                {formatDuration(avgRecon)}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Monthly Summary Table */}
              {monthlyData.length > 0 && (
                <div style={{ background: "var(--card-bg)", borderRadius: "12px", border: "1px solid var(--border)", overflow: "hidden" }}>
                  <div style={{ padding: "14px 18px", borderBottom: "1px solid var(--border)" }}>
                    <h3 style={{ margin: 0, fontSize: "13px", fontWeight: 800, color: "var(--text)", fontFamily: "'Space Grotesk', sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                      📅 Monthly Summary
                    </h3>
                  </div>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid var(--border)" }}>
                        {["Month", "Vehicles Sold", "Avg Recon Time", "Fastest Recon", "Slowest Recon"].map(h => (
                          <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: "10px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[...monthlyData].reverse().map(m => {
                        const reconTimes = m.vehicles.map(v => getTotalReconTime(v));
                        const avgRecon = reconTimes.length > 0 ? reconTimes.reduce((a, b) => a + b, 0) / reconTimes.length : 0;
                        const fastest = reconTimes.length > 0 ? Math.min(...reconTimes) : 0;
                        const slowest = reconTimes.length > 0 ? Math.max(...reconTimes) : 0;
                        return (
                          <tr key={m.key} style={{ borderBottom: "1px solid var(--border)" }}
                            onMouseEnter={e => e.currentTarget.style.background = "#10b98108"}
                            onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                          >
                            <td style={{ padding: "10px 14px", fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif" }}>{m.label}</td>
                            <td style={{ padding: "10px 14px" }}>
                              <span style={{ fontSize: "16px", fontWeight: 800, color: "#10b981", fontFamily: "'JetBrains Mono', monospace" }}>{m.count}</span>
                            </td>
                            <td style={{ padding: "10px 14px", fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", fontWeight: 600, color: "#8b5cf6" }}>
                              {formatDuration(avgRecon)}
                            </td>
                            <td style={{ padding: "10px 14px", fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "#10b981" }}>
                              {formatDuration(fastest)}
                            </td>
                            <td style={{ padding: "10px 14px", fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "#f43f5e" }}>
                              {formatDuration(slowest)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Individual sold vehicles table */}
              <div style={{ background: "var(--card-bg)", borderRadius: "12px", border: "1px solid var(--border)", overflow: "hidden" }}>
                <div style={{ padding: "14px 18px", borderBottom: "1px solid var(--border)" }}>
                  <h3 style={{ margin: 0, fontSize: "13px", fontWeight: 800, color: "var(--text)", fontFamily: "'Space Grotesk', sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                    🚗 Sold Vehicles ({filteredSold.length})
                  </h3>
                </div>
                {filteredSold.length === 0 ? (
                  <div style={{ padding: "40px 20px", textAlign: "center" }}>
                    <div style={{ fontSize: "32px", marginBottom: "8px" }}>💰</div>
                    <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-muted)" }}>No sold vehicles yet</div>
                    <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "4px" }}>Mark vehicles as sold from the ✏️ dropdown</div>
                  </div>
                ) : (
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid var(--border)" }}>
                        {["Vehicle", "Stock #", "Type", "Sold Date", "Total Recon Time", "Last Step", "Details"].map(h => (
                          <th key={h} style={{ padding: "12px 14px", textAlign: "left", fontSize: "10px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredSold.map((v) => {
                        const lastRealStep = [...v.stepHistory].reverse().find(h => h.step !== "sold");
                        const lastStepInfo = lastRealStep ? RECON_STEPS.find(s => s.id === lastRealStep.step) : null;
                        return (
                          <tr key={v.id} style={{ borderBottom: "1px solid var(--border)" }}
                            onMouseEnter={e => e.currentTarget.style.background = "#10b98108"}
                            onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                          >
                            <td style={{ padding: "10px 14px", fontWeight: 600 }}>
                              {v.year} {v.make} {v.model}
                            </td>
                            <td style={{ padding: "10px 14px", fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "var(--text-secondary)" }}>
                              {v.stockNumber}
                            </td>
                            <td style={{ padding: "10px 14px" }}><StockBadge type={v.stockType} /></td>
                            <td style={{ padding: "10px 14px", fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "var(--text-secondary)" }}>
                              {v.soldAt ? new Date(v.soldAt).toLocaleDateString() : "—"}
                            </td>
                            <td style={{ padding: "10px 14px", fontFamily: "'JetBrains Mono', monospace", fontSize: "11px" }}>
                              {formatDuration(getTotalReconTime(v))}
                            </td>
                            <td style={{ padding: "10px 14px" }}>
                              {lastStepInfo ? (
                                <span style={{
                                  padding: "3px 10px", borderRadius: "6px", fontSize: "11px", fontWeight: 600,
                                  background: lastStepInfo.color + "20", color: lastStepInfo.color,
                                }}>
                                  {lastStepInfo.icon} {lastStepInfo.label}
                                </span>
                              ) : "—"}
                            </td>
                            <td style={{ padding: "10px 14px" }}>
                              <button onClick={() => setDetailVehicle(v)} style={{
                                padding: "4px 10px", borderRadius: "6px", border: "1px solid var(--border)",
                                background: "transparent", color: "var(--text-muted)", fontSize: "10px",
                                cursor: "pointer", fontWeight: 600,
                              }}>📋 View</button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          );
        })()}
      </div>

      {/* Modals */}
      {showAddModal && can("addVehicles") && <AddVehicleModal onClose={() => setShowAddModal(false)} onAdd={addVehicle} />}
      {editVehicle && can("moveVehicles") && <MoveToModal vehicle={editVehicle} onClose={() => setEditVehicle(null)} onMove={moveVehicle} onSell={can("markSold") ? sellVehicle : null} onDelete={can("deleteVehicles") ? deleteVehicle : null} onEditInfo={(v) => setEditInfoVehicle(v)} />}
      {editInfoVehicle && <EditVehicleModal vehicle={editInfoVehicle} onClose={() => setEditInfoVehicle(null)} onSave={updateVehicle} />}
      {detailVehicle && <VehicleDetailModal vehicle={detailVehicle} onClose={() => setDetailVehicle(null)} />}
      {showUserMgmt && can("manageUsers") && <UserManagementModal onClose={() => setShowUserMgmt(false)} users={users} setUsers={setUsers} />}
    </div>
  );
}
