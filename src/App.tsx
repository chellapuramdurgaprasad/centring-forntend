import { Navigate, Route, Routes } from 'react-router'
import { Registration } from './features/authentication/components/Registration'
import { Home } from './features/home/components/Home'
import { Login } from './features/authentication/components/Login'
import { AuthProvider } from './features/authentication/context/AuthContext'
import { ProtectedRoute } from './routes/ProtectedRoutes'
import './App.css'

function App() {

  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/registration" element={<Registration />} />
        
        <Route element={<ProtectedRoute/>}>
          <Route path="/dashboard" element={<h1>Dashboard</h1>} />
        </Route>

        <Route path="*" element={<Navigate to="/"/>} />

      </Routes>
    </AuthProvider>
  )
}

export default App