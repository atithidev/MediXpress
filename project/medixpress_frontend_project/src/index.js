import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.min.css';
import store from './userstore/store';  // Adjust the path as needed
import { Provider } from 'react-redux';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// Create a root for React 18
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the App component within the Redux Provider
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);

// Optional: Measure performance in your app
reportWebVitals();
