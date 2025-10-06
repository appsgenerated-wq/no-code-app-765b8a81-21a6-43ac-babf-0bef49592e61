import React, { useEffect, useState } from 'react';
import config from '../constants.js';
import { BuildingStorefrontIcon, PowerIcon, UserCircleIcon, ClipboardDocumentListIcon, PlusCircleIcon } from '@heroicons/react/24/outline';

const DashboardPage = ({ user, restaurants, orders, onLogout, onLoadRestaurants, onLoadOrders, onCreateRestaurant }) => {
  const [newRestaurant, setNewRestaurant] = useState({ name: '', description: '', address: '' });

  useEffect(() => {
    onLoadRestaurants();
    onLoadOrders();
  }, []);

  const handleCreateRestaurant = async (e) => {
    e.preventDefault();
    if (!newRestaurant.name) return;
    await onCreateRestaurant(newRestaurant);
    setNewRestaurant({ name: '', description: '', address: '' });
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <UserCircleIcon className="h-8 w-8 text-gray-500" />
            <div>
              <h1 className="text-xl font-semibold text-gray-800">Welcome, {user?.name}!</h1>
              <p className="text-sm text-gray-500">Role: <span className='font-medium text-blue-600 capitalize'>{user?.role}</span></p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <a href={`${config.BACKEND_URL}/admin`} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">Admin Panel</a>
            <button
              onClick={onLogout}
              className="p-2 rounded-full text-gray-500 hover:bg-red-100 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all"
            >
              <PowerIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content: Restaurants and Orders */}
          <div className="lg:col-span-2 space-y-8">
            {/* Restaurants Section */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center space-x-3 mb-4">
                <BuildingStorefrontIcon className="h-7 w-7 text-blue-600" />
                <h2 className="text-2xl font-bold text-gray-800">Restaurants</h2>
              </div>
              {restaurants.length === 0 ? (
                <p className="text-gray-500">No restaurants found. Why not add one?</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {restaurants.map(resto => (
                    <div key={resto.id} className="border rounded-lg overflow-hidden transition-shadow hover:shadow-lg">
                      <img src={resto.photo?.thumbnail?.url || 'https://placehold.co/400x400/e2e8f0/cbd5e0?text=No+Image'} alt={resto.name} className="w-full h-40 object-cover" />
                      <div className="p-4">
                        <h3 className="font-semibold text-lg text-gray-900">{resto.name}</h3>
                        <p className="text-gray-600 text-sm mt-1">{resto.description}</p>
                        <p className="text-xs text-gray-400 mt-2">{resto.address}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* My Orders Section */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center space-x-3 mb-4">
                <ClipboardDocumentListIcon className="h-7 w-7 text-green-600" />
                <h2 className="text-2xl font-bold text-gray-800">My Orders</h2>
              </div>
              {orders.length === 0 ? (
                <p className="text-gray-500">You haven't placed any orders yet.</p>
              ) : (
                <ul className="space-y-3">
                  {orders.map(order => (
                    <li key={order.id} className="p-4 border rounded-lg flex justify-between items-center">
                      <div>
                        <p className="font-semibold text-gray-800">Order #{order.id}</p>
                        <p className="text-sm text-gray-600">Total: <span className='font-bold text-green-700'>${order.totalPrice}</span></p>
                      </div>
                      <span className={`px-3 py-1 text-xs font-semibold rounded-full ${order.status === 'delivered' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                        {order.status}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Sidebar: Create Restaurant */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-md sticky top-8">
              <div className="flex items-center space-x-3 mb-4">
                <PlusCircleIcon className="h-7 w-7 text-purple-600" />
                <h2 className="text-2xl font-bold text-gray-800">Add Restaurant</h2>
              </div>
              <form onSubmit={handleCreateRestaurant} className="space-y-4">
                <div>
                  <label htmlFor="restaurant-name" className="block text-sm font-medium text-gray-700">Name</label>
                  <input
                    id="restaurant-name"
                    type="text"
                    placeholder="My Awesome Pizzeria"
                    value={newRestaurant.name}
                    onChange={(e) => setNewRestaurant({ ...newRestaurant, name: e.target.value })}
                    className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="restaurant-desc" className="block text-sm font-medium text-gray-700">Description</label>
                  <textarea
                    id="restaurant-desc"
                    placeholder="Best pizza in town..."
                    value={newRestaurant.description}
                    onChange={(e) => setNewRestaurant({ ...newRestaurant, description: e.target.value })}
                    className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="restaurant-address" className="block text-sm font-medium text-gray-700">Address</label>
                  <input
                    id="restaurant-address"
                    type="text"
                    placeholder="123 Food St, Flavor Town"
                    value={newRestaurant.address}
                    onChange={(e) => setNewRestaurant({ ...newRestaurant, address: e.target.value })}
                    className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  />
                </div>
                <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
                  Create Restaurant
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
