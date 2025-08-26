import React from 'react';
import Sidebar from './components/Sidebar/Sidebar';
import Mainbar from './components/Mainbar/Mainbar';
import './App.css';

const App = () => {
  return (
    <div className="app-container">
      <Sidebar />
      <Mainbar />
    </div>
  );
};

export default App;
