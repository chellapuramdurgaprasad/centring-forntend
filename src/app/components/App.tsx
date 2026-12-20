import { BrowserRouter, Navigate, Route, Routes} from 'react-router'
import { Registration } from '../../features/authentication/components/Registration'
import { Home } from '../../features/home/components/Home'
import { Login } from '../../features/authentication/components/Login'
import { AuthProvider } from '../../features/authentication/context/AuthContext'
import { Header } from '../../features/header/components/Header'
import { ProtectedRoute } from '../../routes/components/ProtectedRoutes'
import { PublicRoutes } from '../../routes/components/PublicRoutes'
import { Dashboard } from '../../features/dashboard/components/Dashboard'
import '../styles/App.scss'

function App() {

  return (
    <div className='app'>
      <AuthProvider>
        <BrowserRouter>
          <div className='app-header'>
            <Header/>
          </div>
          <div className='app-body'>
            <Routes>
              <Route element={<PublicRoutes/>}>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login/>} />
                <Route path="/registration" element={<Registration />} />  
              </Route>
              
              <Route element={<ProtectedRoute/>}>
                <Route path="/dashboard" element={<Dashboard/>} />
              </Route>

              <Route path="*" element={<Navigate to="/"/>} />
            </Routes>
          </div>
        </BrowserRouter>
      </AuthProvider>
    </div>
  )
}

export default App