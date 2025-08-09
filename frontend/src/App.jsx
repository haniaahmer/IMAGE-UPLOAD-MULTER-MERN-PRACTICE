import { useState } from 'react'

import './App.css'
import Products from './pages/Products'
import ProductUploadForm from './components/ProductUploadForm'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   <div className="bg-blue-300  p-4"><ProductUploadForm/></div> 
    <div><Products/></div>
    
    </>
  )
}

export default App
