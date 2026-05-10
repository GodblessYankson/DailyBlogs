import './App.css'
import Navbar from './Components/Navbar'
import Create from './Components/Create'
import { Route, Routes } from 'react-router-dom'
import Home from './Components/Home'
import BlogDetails from './Components/BlogDetails'
import Editblogs from './Components/Editblogs'
import Editforms from './Components/Editforms'

function App() {
  return (
    <div className='w-full overflow-hidden'>
      <Navbar />      
        <div className='max-w-260 mx-auto'>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/create' element={<Create />} />
            <Route path='/blogdetails/:id' element={<BlogDetails />} />
            <Route path='/edit/:id' element={<Editforms />} />
          </Routes>
        </div>     
      </div>  
  )
}

export default App
