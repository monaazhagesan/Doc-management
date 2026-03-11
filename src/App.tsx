import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Records } from './pages/Records';
import { Requests } from './pages/Requests';
import { Audit } from './pages/Audit';
import { Subscription } from './pages/Subscription';
import { Notifications } from './pages/Notifications';

export default function App() {
  // Since Firebase was declined, we'll use a simple mock user for now
  const [user] = useState({ name: 'Mcube Traders' });

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/records" element={<Records />} />
          <Route path="/requests" element={<Requests />} />
          <Route path="/audit" element={<Audit />} />
          <Route path="/subscription" element={<Subscription />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Layout>
    </Router>
  );
}
