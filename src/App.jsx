
import './App.css'
import { Route, Routes } from 'react-router-dom'
import { Homepage } from './pages/Homepage'
import { Navbar } from './component/Navbar'
import {ProducDetail} from './component/ProducDetail'
import Sidebar from './pages/Sidebar'


function App() {


  return (
   <>
   <Navbar/>
   <Sidebar/>
   <Routes>
    <Route path='/' element={<Homepage/>}/>
    <Route path='/product/:id' element={<ProducDetail/>}/>
    
   </Routes>
   </>
  )
}

export default App
