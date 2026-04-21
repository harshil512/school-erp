import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FeesReport from "./pages/reports/FeesReport";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<FeesReport />} />
        <Route path="/reports/fees" element={<FeesReport />} />
      </Routes>
    </Router>
  );
}