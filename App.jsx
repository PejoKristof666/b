import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import './App.css'
import './bootstrap.min.css'

import FirstTask from './Components/FirstTask'
import SecondTask from './Components/SecondTask'
import ThirdTask from './Components/ThirdTask'
import FourthTask from './Components/FourthTask'


function App() {

  return (
    <>
      <FirstTask h2text="Szia" p1text="Hogy" p2text="Vagy"></FirstTask>

      <SecondTask></SecondTask>

      <ThirdTask></ThirdTask>

      <FourthTask></FourthTask>
    </>
  )
}

export default App
