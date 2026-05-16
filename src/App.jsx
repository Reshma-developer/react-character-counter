import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [text,setText]=useState('')

  let total=text.length;
  let remaining=50-total;


  return (
    <>
     <textarea rows={3} cols={50} maxLength={50} onChange={(e)=>setText(e.target.value)}/>
     <h1>Total Character:{total}</h1>
     <h1>Remaining charactes:{remaining}</h1>

    </>
  )
}

export default App
