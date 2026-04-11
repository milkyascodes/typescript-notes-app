import 'bootstrap/dist/css/bootstrap.min.css'
import { Container } from 'react-bootstrap'
import { Navigate, Route, Routes } from 'react-router-dom'
import Store from './pages/Store'
import Home from './pages/Home'
import About from './pages/About'
import Navbar from './components/Navbar'


function App() {
  
  return (
    <>
    <Navbar/>
   <Container className='mb-4'>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/store' element={<Store/>}/>
      <Route path='/about' element={<About/>}/>
    
      <Route path='*' element={<Navigate to='/'/>}/>
   </Routes>
   </Container></>
  )
}

export default App
