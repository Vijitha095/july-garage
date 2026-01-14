import './App.css'
import './bootstrap.min.css'
import {Routes,Route} from 'react-router-dom'
import Register from './components/Register'
import Login from './components/Login'
import { ToastContainer } from 'react-toastify'
import Home from './components/Home'
import ReaderHome from './components/ReaderHome'
import WriterHome from './components/WriterHome'

function App() {
  
  return (
    <>
      <Routes>
        <Route path='reg' element={<Register/>}/>
        <Route path='log' element={<Login/>}/>
        <Route path='home' element={<Home/>}/>
        <Route path='read' element={<ReaderHome/>}/>
        <Route path='write' element={<WriterHome/>}/>
      </Routes>
      <ToastContainer/>
    </>
  )
}

export default App
