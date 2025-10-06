import React, { useState, useEffect } from 'react';
import Manifest from '@mnfst/sdk';
import LandingPage from './screens/LandingPage';
import DashboardPage from './screens/DashboardPage';
import { testBackendConnection } from './services/apiService.js';
import config from './constants.js';
import './index.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [screen, setScreen] = useState('landing');
  const [restaurants, setRestaurants] = useState([]);
  const [orders, setOrders] = useState([]);
  const [isBackendConnected, setBackendConnected] = useState(false);
  const manifest = new Manifest({ appId: config.APP_ID, baseURL: config.BACKEND_URL });

  useEffect(() => {
    const initializeApp = async () => {
      console.log('🚀 [APP] Starting backend connection test...');
      const connectionResult = await testBackendConnection();
      setBackendConnected(connectionResult.success);

      if (connectionResult.success) {
        console.log('✅ [APP] Backend connection successful.');
        try {
          const user = await manifest.from('User').me();
          if (user) {
            setCurrentUser(user);
            setScreen('dashboard');
          }
        } catch (err) {
          setCurrentUser(null);
          console.log('No active session found.');
        }
      } else {
        console.error('❌ [APP] Backend connection failed:', connectionResult.error);
      }
    };

    initializeApp();
  }, []);

  const handleLogin = async (email, password) => {
    try {
      await manifest.login(email, password);
      const user = await manifest.from('User').me();
      setCurrentUser(user);
      setScreen('dashboard');
    } catch (err) {
      console.error('Login failed:', err);
      alert('Login failed. Please check your credentials.');
    }
  };

  const handleLogout = async () => {
    await manifest.logout();
    setCurrentUser(null);
    setRestaurants([]);
    setOrders([]);
    setScreen('landing');
  };

  const loadRestaurants = async () => {
    try {
      const response = await manifest.from('Restaurant').find({ include: ['owner'] });
      setRestaurants(response.data);
    } catch (err) {
      console.error('Failed to load restaurants:', err);
    }
  };

  const loadUserOrders = async () => {
    if (!currentUser) return;
    try {
      const response = await manifest.from('Order').find({
        filter: { customer: { id: currentUser.id } },
        include: ['menuItems'],
      });
      setOrders(response.data);
    } catch (err) {
      console.error('Failed to load orders:', err);
    }
  };

  const createRestaurant = async (restaurantData) => {
    try {
      const newRestaurant = await manifest.from('Restaurant').create(restaurantData);
      setRestaurants([newRestaurant, ...restaurants]);
    } catch (err) {
      console.error('Failed to create restaurant:', err);
      alert('Could not create restaurant.');
    }
  };

  return (
    <>
      <div className="fixed top-2 right-2 z-50 flex items-center space-x-2 bg-white p-2 rounded-full shadow-md">
        <div className={`w-3 h-3 rounded-full ${isBackendConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
        <span className="text-xs font-medium text-gray-600">{isBackendConnected ? 'Connected' : 'Disconnected'}</span>
      </div>
      {screen === 'landing' ? (
        <LandingPage onLogin={handleLogin} />
      ) : (
        <DashboardPage
          user={currentUser}
          restaurants={restaurants}
          orders={orders}
          onLogout={handleLogout}
          onLoadRestaurants={loadRestaurants}
          onLoadOrders={loadUserOrders}
          onCreateRestaurant={createRestaurant}
        />
      )}
    </>
  );
}

export default App;
