import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Employee from './employee';
import Employeetable from './Employeetable';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Employee />} />
        <Route path="/employees"element={<Employeetable />} />
      </Routes>
    </Router>
  );
}

export default App;
