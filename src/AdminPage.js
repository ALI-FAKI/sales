// AdminPage.js
import React, { useState, useEffect } from 'react';
import { getSales } from './db';

const AdminPage = () => {
  const [sales, setSales] = useState([]);
  const [total, setTotal] = useState(0);
  const [itemsSold, setItemsSold] = useState({});

  useEffect(() => {
    loadSales();
  }, []);

  const loadSales = async () => {
    const allSales = await getSales();
    setSales(allSales);
    
    // Calculate total
    const totalAmount = allSales.reduce((sum, sale) => sum + sale.amount, 0);
    setTotal(totalAmount);
    
    // Calculate items sold per food
    const counts = {};
    allSales.forEach(sale => {
      counts[sale.foodName] = (counts[sale.foodName] || 0) + 1;
    });
    setItemsSold(counts);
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
    summary: {
      backgroundColor: '#f0f0f0',
      padding: '16px',
      borderRadius: '12px',
      marginBottom: '20px'
    },
    total: {
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#4CAF50',
      marginBottom: '8px'
    },
    itemsList: {
      marginTop: '8px'
    },
    itemCount: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '4px 0'
    },
    salesList: {
      borderTop: '1px solid #ddd',
      paddingTop: '16px'
    },
    saleItem: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '8px 0',
      borderBottom: '1px solid #eee'
    },
    date: {
      fontSize: '12px',
      color: '#666'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>📊 Admin Dashboard</div>
      
      <div style={styles.summary}>
        <div style={styles.total}>
          Total Sales: ${total.toFixed(2)}
        </div>
        <div style={styles.itemsList}>
          {Object.entries(itemsSold).map(([name, count]) => (
            <div key={name} style={styles.itemCount}>
              <span>{name}</span>
              <span>{count} sold</span>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.salesList}>
        <h3>Recent Sales</h3>
        {sales.slice().reverse().map(sale => (
          <div key={sale.id} style={styles.saleItem}>
            <div>
              <div>{sale.foodName}</div>
              <div style={styles.date}>
                {new Date(sale.date).toLocaleString()}
              </div>
            </div>
            <div>${sale.amount.toFixed(2)}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminPage;