
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './Navbar'
import Home from "./Home"
import About from "./About"
import Register from './Register'
import Contact from './Contact'
import Logout from './Logout'
import Service from './Service'
import Login from './Login'
import { useContext } from 'react'
import { Authcontext, type AuthContextType } from './Context/AuthContext'



function App() {
  const authctx = useContext(Authcontext);
  const { user } = authctx as AuthContextType;


  return (
    <>
      {user === undefined
        ? <Login />
        : <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path="/about" element={<About />}></Route>
            <Route path="/register" element={<Register />}></Route>
            <Route path="/contact" element={<Contact />}></Route>
            <Route path="/service" element={<Service />}></Route>
            <Route path="/logout" element={<Logout />}></Route>
          </Routes>
        </BrowserRouter >}

    </>


  )
}

export default App
