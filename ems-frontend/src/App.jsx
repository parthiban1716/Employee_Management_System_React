import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ListOfEmployee from './components/ListOfEmployee'
import Header from './components/Header'
import Footer from './components/Footer'
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import EmployeeComponent from './components/EmployeeComponent'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
    <Header/>
    <Routes>
      {/* http://localhost:3000 */}
      <Route path='/' element={<ListOfEmployee/>}></Route>
      {/* http://localhost:3000/employees*/}
      <Route path='/employees' element={<ListOfEmployee/>}></Route>
      {/* http://localhost:3000/add-employee*/}
      <Route path='/add-employee' element={<EmployeeComponent/>}></Route>
      {/* http://localhost:3000/update-employee/id*/}
      <Route path='/update-employee/:id' element={<EmployeeComponent/>}></Route>
    </Routes>
    <Footer/>
    </BrowserRouter>
    </>
  )
}

export default App
