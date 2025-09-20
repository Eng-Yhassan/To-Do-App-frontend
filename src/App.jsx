import React from 'react'
import TaskForm from './components/TaskForm'
import Header from './components/Header'

import { Route, Routes } from "react-router-dom"
import Home from './pages/home'
import UpdateTask from './components/UpdateTask'

const App = () => {
  return (
    <div>
      <Header />
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/AddTask' element={<TaskForm/>}/>
        <Route path='/updateTask/:id' element={<UpdateTask/>}/>
      </Routes>
    </div>
  )
}

export default App