import { Route, Routes } from 'react-router'
import './App.css'
import { Registration } from './features/authentication/components/Registration'
import { Home } from './features/home/components/Home'
import { Login } from './features/authentication/components/Login'

function App() {

  return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/registration" element={<Registration />} />
      </Routes>
  )
}

export default App
