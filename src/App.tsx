import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router'
import { Registration } from './features/authentication/components/Registration'
import { Home } from './features/home/components/Home'
import { Login } from './features/authentication/components/Login'
import { AuthProvider } from './features/authentication/context/AuthContext'
import { Header } from './features/header/components/Header'
import { ProtectedRoute } from './routes/components/ProtectedRoutes'
import './App.css'
import { PublicRoutes } from './routes/components/PublicRoutes'

function App() {

  return (
    <AuthProvider>
      <BrowserRouter>
        <Header/>
        <Routes>

          <Route element={<PublicRoutes/>}>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login/>} />
            <Route path="/registration" element={<Registration />} />  
          </Route>
          
          <Route element={<ProtectedRoute/>}>
            <Route path="/dashboard" element={<h1>Dashboard</h1>} />
          </Route>

          <Route path="*" element={<Navigate to="/"/>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App