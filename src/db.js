// db.js
const DB_NAME = 'restaurantDB';
const DB_VERSION = 1;

export const openDB = () => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
    
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      
      if (!db.objectStoreNames.contains('foods')) {
        const foodStore = db.createObjectStore('foods', { keyPath: 'id', autoIncrement: true });
        foodStore.createIndex('name', 'name', { unique: false });
      }
      
      if (!db.objectStoreNames.contains('sales')) {
        const saleStore = db.createObjectStore('sales', { keyPath: 'id', autoIncrement: true });
        saleStore.createIndex('foodId', 'foodId', { unique: false });
        saleStore.createIndex('date', 'date', { unique: false });
      }
    };
  });
};

export const addFood = async (food) => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['foods'], 'readwrite');
    const store = transaction.objectStore('foods');
    const request = store.add(food);
    
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

export const getFoods = async () => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['foods'], 'readonly');
    const store = transaction.objectStore('foods');
    const request = store.getAll();
    
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

export const addSale = async (sale) => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['sales'], 'readwrite');
    const store = transaction.objectStore('sales');
    const request = store.add({
      ...sale,
      date: new Date().toISOString()
    });
    
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

export const getSales = async () => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['sales'], 'readonly');
    const store = transaction.objectStore('sales');
    const request = store.getAll();
    
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

// Initialize default menu items
export const initializeMenu = async () => {
  const foods = await getFoods();
  if (foods.length === 0) {
    const menu = [
      { name: 'Burger', price: 8.99 },
      { name: 'Pizza', price: 12.99 },
      { name: 'Salad', price: 6.99 },
      { name: 'Fries', price: 3.99 },
      { name: 'Soda', price: 1.99 },
      { name: 'Ice Cream', price: 4.99 }
    ];
    
    for (const item of menu) {
      await addFood(item);
    }
  }
};