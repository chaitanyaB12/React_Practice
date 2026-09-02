import Navbar from "./components/Navbar"
import { useState } from "react"
import { countcontext } from "./context/CounterContext"

function App() {
  const [count , setCount] = useState(0);
  const Heros = [
    {name :"Batman", Power:"StrongHuman"} , {name:"Superman" , power:"Infinite"} ,{name : "Thor" , power:"ThunderStrom"}
  ]


  return (
    <>
    <countcontext.Provider value ={{count , setCount , Heros}}>
      <Navbar/>   
      </countcontext.Provider>
    </>
  )
}

export default App
