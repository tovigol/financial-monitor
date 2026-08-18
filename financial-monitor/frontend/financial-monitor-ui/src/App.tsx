import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";

import AddTransactionPage from "./pages/AddTransaction/AddTransactionPage";
import MonitorPage from "./pages/Monitor/MonitorPage";

import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="layout">
        <aside className="sidebar">
          <div className="logo">
            Financial Monitor
          </div>

          <nav>
            <NavLink
              to="/monitor"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Dashboard
            </NavLink>

            <NavLink
              to="/add"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Add Transaction
            </NavLink>
          </nav>
        </aside>

        <main className="content">
          <Routes>
            <Route path="/monitor" element={<MonitorPage />} />
            <Route path="/add" element={<AddTransactionPage />} />
            <Route path="*" element={<MonitorPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}