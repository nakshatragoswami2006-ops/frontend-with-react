import "./index.css"
import { useState , useCallback ,useEffect, useRef} from "react"
function App() {
  
const [length,setLength] = useState(8)
const [numberAllowed,setNumberAllowed] = useState(false)
const [symbolAllowed,setSymbolAllowed] = useState(false)
const [password,setPassword] = useState("")

//useRef hook
const passwordRef = useRef(null)

const passwordGenerator = useCallback(() => {

  let pass = ""
  let str="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
  if(numberAllowed){
    str += "0123456789"
  }
  if(symbolAllowed){
    str += "!@#$%^&*()_+"
  }
  for(let i=0;i<length;i++){
    let index = Math.floor(Math.random() * str.length)
    pass += str[index]
  }
  setPassword(pass)
}, [length, numberAllowed, symbolAllowed,setPassword])

const copyPasswordToClipboard = useCallback(() => {
  passwordRef.current?.select()
  passwordRef.current?.setSelectionRange(0, 100)
  window.navigation.clipboard.writeText(password)
  
}, [password])

useEffect(() => {
  passwordGenerator()
}, [length,numberAllowed,symbolAllowed,setPassword,passwordGenerator])

  return (
    
    <>
      
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 text-orange-500 bg-gray-800">
  <h1 className="text-white text-center my-3">Password generator</h1>
  <div className="flex shadow rounded-lg overflow-hidden mb-4">
    <input
      type="text"
      value={password}
      className="outline-none w-full py-1 px-3 bg-white"
      placeholder="Password"
      readOnly
      ref={passwordRef}
    />
    <button
      className = "outline-none bg-blue-700 text-whitepx-3 py-0.5 shrink-0"
      onClick={copyPasswordToClipboard}
      >copy</button>

  </div>
  <div className = 'flex item-sm gap-x-2'>
    <div className="flex items-center gap-x-1">
      <input
        type="range"
        id="number"
        min={6}
        max={100}
        value={length}
        className="cursor-pointer"
        onChange={(e) => setLength(e.target.value)}

      />
      <label >Length: {length}</label>
      
    </div>
    <div className="flex items-center gap-x-1">
      <input
        type="checkbox"
        id="numberInput"
        checked={numberAllowed}
        onChange={() => setNumberAllowed(prev => !prev)}
        
      />
      <label htmlFor="numberInput" className="text-white">
        Numbers
      </label>

    </div>
    <div className="flex items-center gap-x-1">
      <input
        type="checkbox"
        id="symbolInput"
        checked={symbolAllowed}
        onChange={() => setSymbolAllowed(prev => !prev)}
        
      />
      <label htmlFor="symbolInput" className="text-white">
        Symbols
      </label>

    </div>
  </div>
  </div>
</>
  )
}

export default App
