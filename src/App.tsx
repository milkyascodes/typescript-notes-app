import 'bootstrap/dist/css/bootstrap.min.css'
import { Container } from 'react-bootstrap'
import { Navigate, Route, Routes } from 'react-router-dom'


function App() {
  

  return (
   <Container className='my-4'>
    <Routes>
    <Route path='/' element={<h1>home</h1>}/>
   
    <Route path='*' element={<Navigate to='/'/>}/>
   </Routes>
   </Container>
  )
}

export default App
