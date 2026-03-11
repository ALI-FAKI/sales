// App.js
import React, { useState, useEffect } from 'react';
import EmployeePage from './EmployeePage';
import AdminPage from './AdminPage';
import { initializeMenu } from './db';

function App() {
  const [mode, setMode] = useState('employee');

  useEffect(() => {
    initializeMenu();
  }, []);

  const styles = {
    app: {
      minHeight: '100vh',
      backgroundColor: '#f5f5f5'
    },
    nav: {
      display: 'flex',
      justifyContent: 'center',
      padding: '12px',
      backgroundColor: 'white',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    navButton: {
      padding: '10px 20px',
      margin: '0 8px',
      border: 'none',
      borderRadius: '20px',
      fontSize: '16px',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    activeButton: {
      backgroundColor: '#4CAF50',
      color: 'white'
    },
    inactiveButton: {
      backgroundColor: '#e0e0e0',
      color: '#333'
    }
  };

  return (
    <div style={styles.app}>
      <div style={styles.nav}>
        <button
          style={{
            ...styles.navButton,
            ...(mode === 'employee' ? styles.activeButton : styles.inactiveButton)
          }}
          onClick={() => setMode('employee')}
        >
          👤 Employee
        </button>
        <button
          style={{
            ...styles.navButton,
            ...(mode === 'admin' ? styles.activeButton : styles.inactiveButton)
          }}
          onClick={() => setMode('admin')}
        >
          👑 Admin
        </button>
      </div>
      
      {mode === 'employee' ? <EmployeePage /> : <AdminPage />}
    </div>
  );
}

export default App;