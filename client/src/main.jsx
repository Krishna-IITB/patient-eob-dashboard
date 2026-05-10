import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import PatientList from "./pages/PatientList.jsx";
import PatientDetail from "./pages/PatientDetail.jsx";
import EOBAnalysis from "./pages/EOBAnalysis.jsx";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<App />}>
          <Route index element={<PatientList />} />
          <Route path="/patients/:id" element={<PatientDetail />} />
          <Route path="/patients/:id/eobs/:eobId" element={<EOBAnalysis />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
