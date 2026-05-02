import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import PublicStatusPage from './pages/PublicStatusPage';

const Placeholder = ({ name }: { name: string }) => (
  <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl">
    <h2 className="text-xl font-bold text-white mb-2">{name}</h2>
    <p className="text-slate-400">The reliability engineering engine is currently computing service health and aggregating monitoring telemetry. This module will be available shortly.</p>
  </div>
);

function App() {
  return (
    <Router>
      <DashboardLayout>
        <Routes>
          <Route path="/" element={<PublicStatusPage />} />
          <Route path="/admin" element={<Placeholder name="Admin Command Center" />} />
          <Route path="/incidents" element={<Placeholder name="Incident Management Hub" />} />
          <Route path="/services" element={<Placeholder name="Service Registry & Config" />} />
          <Route path="/subscribers" element={<Placeholder name="Subscriber Management" />} />
          <Route path="/monitoring" element={<Placeholder name="Monitoring Integrations" />} />
          <Route path="/audit" element={<Placeholder name="Global Audit History" />} />
          <Route path="/settings" element={<Placeholder name="Platform Settings" />} />
        </Routes>
      </DashboardLayout>
    </Router>
  );
}

export default App;
