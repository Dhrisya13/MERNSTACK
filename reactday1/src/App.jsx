import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './components/Login'
import SignUp from './components/SignUp'
import NavBar from './components/NavBar'
import { Route, Routes } from 'react-router-dom'
import Data from './components/Data'
import Statebasics from './components/Statebasics'
import Counter from './components/Counter'
import Name from './components/Name'
import Cardget from './components/Cardget'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
      <NavBar/>

      <Routes>
        <Route path='/login' element={<Login/>}/>
        <Route path='/' element={<SignUp/>}/>
        <Route path='/Data' element={<Data/>}/>
        <Route path='/StateBasics' element={<Statebasics/>}/>
        <Route path='/Count' element={<Counter/>}/>
        <Route path='/name' element={<Name/>}/>
        <Route path='/card' element={<Cardget/>}/>
      </Routes>
    </>
  )
}

export default App
