import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import ThemeProvider from './contexts/ThemeProvider'
import FavoritosProvider from './contexts/FavoritosProvider'
import App from './App'
import './index.css'
createRoot(document.getElementById('root')).render(<StrictMode><ThemeProvider><FavoritosProvider><BrowserRouter><App /></BrowserRouter></FavoritosProvider></ThemeProvider></StrictMode>)
