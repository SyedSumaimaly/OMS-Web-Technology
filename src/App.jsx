import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { db } from './firebase';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { Toaster } from 'react-hot-toast';

// Pages & Components Layouts
import AdminTerminal from './pages/AdminTerminal';
import EmployeeDashboard from './pages/EmployeeDashboard';

function App() {
  const [employees, setEmployees] = useState([]);
  const [tasks, setTasks] = useState([]);

  // Live Data Synchronization System
  const syncData = async () => {
    const empSnap = await getDocs(collection(db, "employees"));
    setEmployees(empSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));

    const taskSnap = await getDocs(collection(db, "tasks"));
    setTasks(taskSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  useEffect(() => {
    syncData();
  }, []);

  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      <Router>
        <Routes>
          {/* ROOT PATH: Admin Terminal View */}
          <Route
            path="/"
            element={
              <AdminTerminal
                tasks={tasks}
                employees={employees}
                onRefresh={syncData}
              />
            }
          />

          {/* /EMPLOYEEDASHBOARD PATH: Employee Entry Core Gate */}
          <Route
            path="/employeedashboard"
            element={
              <EmployeeDashboard
                tasks={tasks}
                employees={employees}
                onRefresh={syncData}
              />
            }
          />

          {/* Wildcard Fallback redirection safety */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;