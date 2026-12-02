import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

const [counter, setCounter] = useState(15)
  


const addvalue = () => {
  if(counter >= 20){
    alert("counter value is already at maximum")
    return
  }else{
    setCounter(counter + 1)
  }
  
  
}

const removevalue = () => {
  if(counter <= 0){
    alert("counter value is less than 0")
    return
  }else{setCounter(counter - 1)

  }
  
  
}
  return (
    <>
      <h1>counter value : {counter}</h1>
      <button onClick ={addvalue} >add value</button>
      <br />
      <button
      onClick = {removevalue}
      >decrease value</button>

    </>
  )
}

export default App
