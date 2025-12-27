import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Comment from './Comment'
import Show from './Showcomment'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
      <Show/>
    </>
  )
}

export default App
