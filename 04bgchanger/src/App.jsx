import { useState } from 'react'
import './App.css'
function App() {
  const [color, setColor] = useState("olive")

  return (
    <div className='w-full h-screen duration-200'
      style={{backgroundColor: color}}>
        <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2'>
          <div className='fixed flex flex-wrap justify-center gap-3 shadow-lg bg-white
          px-3 py2 rounded-3xl' >
            <button onClick={() => setColor("red")} 
             className='outline-none px-4 py-1 rounded-full
          text-white font-semibold cursor-pointer'
          style={{backgroundColor: "red"}}>Red</button>
          
          <button onClick={() => setColor("green")}
           className='outline-none px-4 py-1 rounded-full
          text-white font-semibold cursor-pointer'
          style={{backgroundColor: "green"}}>Green</button>

          <button onClick={() => setColor("blue")}
           className='outline-none px-4 py-1 rounded-full
          text-white font-semibold cursor-pointer'
          style={{backgroundColor: "blue"}}>blue</button>

          <button onClick={() => setColor("black")} 
          className='outline-none px-4 py-1 rounded-full
          text-white font-semibold cursor-pointer'
          style={{backgroundColor: "black"}}>black</button>

          <button onClick={() => setColor("purple")}
           className='outline-none px-4 py-1 rounded-full
          text-white font-semibold cursor-pointer'
          style={{backgroundColor: "purple"}}>purple</button>

          <button onClick={() => setColor("orange")}
           className='outline-none px-4 py-1 rounded-full
          text-white font-semibold cursor-pointer'
          style={{backgroundColor: "orange"}}>orange</button>
          </div>
        </div>
     
    </div>
  )
}

export default App
