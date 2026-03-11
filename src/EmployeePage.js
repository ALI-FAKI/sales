// EmployeePage.js
import React, { useState, useEffect } from 'react';
import { getFoods, addSale } from './db';

const EmployeePage = () => {
  const [foods, setFoods] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadFoods();
  }, []);

  const loadFoods = async () => {
    const items = await getFoods();
    setFoods(items);
  };

  const handleSale = async (food) => {
    await addSale({
      foodId: food.id,
      foodName: food.name,
      amount: food.price
    });
    
    setMessage(`✓ ${food.name} sold for $${food.price}`);
    setTimeout(() => setMessage(''), 2000);
  };

  const styles = {
    container: {
      padding: '16px',
      maxWidth: '400px',
      margin: '0 auto',
      fontFamily: 'Arial, sans-serif'
    },
    header: {
      fontSize: '24px',
      fontWeight: 'bold',
      marginBottom: '20px',
      textAlign: 'center'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '12px',
      marginBottom: '20px'
    },
    button: {
      padding: '20px',
      fontSize: '18px',
      border: 'none',
      borderRadius: '12px',
      backgroundColor: '#4CAF50',
      color: 'white',
      cursor: 'pointer',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      transition: 'transform 0.1s'
    },
    message: {
      position: 'fixed',
      bottom: '20px',
      left: '50%',
      transform: 'translateX(-50%)',
      backgroundColor: '#333',
      color: 'white',
      padding: '12px 24px',
      borderRadius: '24px',
      fontSize: '16px',
      zIndex: 1000
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>🍔 Restaurant Sales</div>
      <div style={styles.grid}>
        {foods.map(food => (
          <button
            key={food.id}
            style={styles.button}
            onClick={() => handleSale(food)}
            onMouseDown={(e) => e.target.style.transform = 'scale(0.95)'}
            onMouseUp={(e) => e.target.style.transform = 'scale(1)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          >
            <div>{food.name}</div>
            <div style={{ fontSize: '14px', marginTop: '4px' }}>
              ${food.price.toFixed(2)}
            </div>
          </button>
        ))}
      </div>
      {message && <div style={styles.message}>{message}</div>}
    </div>
  );
};

export default EmployeePage;