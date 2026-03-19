/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './screens/Login';
import Dashboard from './screens/Dashboard';
import Overview from './screens/Overview';
import Students from './screens/Students';
import Teachers from './screens/Teachers';
import Classes from './screens/Classes';
import Attendance from './screens/Attendance';
import Grading from './screens/Grading';
import Fees from './screens/Fees';
import Communication from './screens/Communication';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/overview" element={<Overview />} />
        <Route path="/students" element={<Students />} />
        <Route path="/teachers" element={<Teachers />} />
        <Route path="/classes" element={<Classes />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/grading" element={<Grading />} />
        <Route path="/fees" element={<Fees />} />
        <Route path="/communication" element={<Communication />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
