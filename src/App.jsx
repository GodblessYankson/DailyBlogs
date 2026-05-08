import './App.css'
import Navbar from './Components/Navbar'
import Create from './Components/Create'
import { Route, Routes } from 'react-router-dom'
import Home from './Components/Home'
import BlogDetails from './Components/BlogDetails'

function App() {
  return (
    <div className='w-full'>
      <Navbar />      
        <div className='max-w-260 mx-auto'>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/create' element={<Create />} />
            <Route path='/blogdetails/:id' element={<BlogDetails />} />
          </Routes>
        </div>     
      </div>  
  )
}

export default App
