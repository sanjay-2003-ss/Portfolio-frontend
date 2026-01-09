import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { ScrollProvider } from './context/ScrollContext'

// ⬇ AOS Import & Setup
import AOS from "aos"
import "aos/dist/aos.css"

AOS.init({
  duration: 700,
  easing: "ease-out",
  once: true,
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <ScrollProvider>
    <App />
  </ScrollProvider>
)
