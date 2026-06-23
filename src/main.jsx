import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles/global.css'
import AOS from 'aos'
import 'aos/dist/aos.css'

// Initialize AOS globally
AOS.init({
  duration: 800,
  once: false,
  mirror: true,
})

// Default theme initialization
const savedTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
