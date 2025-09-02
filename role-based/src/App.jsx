import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AppRoutes from './routes'
import {Routes,Route} from 'react-router'
function App() {

  return (
  //  <div>Role Based Design</div>
  <>
  {
    AppRoutes.map((route) =>(
      <Routes>
        <Route path={route.route} key={route.route} element={route.component}></Route>
      </Routes>
    ))
  }
  </>

  )
}

export default App
