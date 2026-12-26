import { useState } from 'react'
import { BrowserRouter , Routes,Route } from 'react-router-dom'
import './App.css'
import  Home  from './home'
import ServicesSection from "./components/ServicesSection";
function App() {
  const [count, setCount] = useState(0)

  return (
<BrowserRouter>
<Routes>
  <Route path='/' element={<Home/>}/>
  <Route path='/test' element={<ServicesSection/>}/>
</Routes>
</BrowserRouter>
  )
}

export default App
