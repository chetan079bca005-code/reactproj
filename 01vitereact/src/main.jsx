import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

function MyApp(){
  return(
    <div>
      <h1>Custom App !</h1>
    </div>
  )
}

const anotherElement =(
  <a href="https://www.google.com" target="_blank"> visit Google</a>
)

const reactElement = React.createElement(
  'h1',
  {className: 'greeting'},
  'Hello, React!'
)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {anotherElement}
    {reactElement}
    <MyApp />
    <App />
  </StrictMode>,
)
