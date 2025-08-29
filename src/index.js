import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // ✅ Enables routing across the app
import './index.css';
import App from './App';
//import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    {/* ✅ Wraps the entire app in Router context */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

//reportWebVitals();
