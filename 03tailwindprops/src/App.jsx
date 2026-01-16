import { useState } from 'react'
import './App.css'
import Card from './components/Card.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
     <>
     <h1 className= "text-3xl font-bold underline bg-amber-400 ">tailwind test</h1>
     <Card username = "user1" btnText="Click me" />
     <Card username="exampleUser" />
   
  


    </>
  )
}

export default App
