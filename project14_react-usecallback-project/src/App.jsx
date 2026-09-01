
// import { useState } from 'react'
// import { useCallback } from 'react'
import './App.css'
//import ChildComponent from './component/ChildComponent'
import ExpensiveTask from './component/ExpensiveTask'


function App() {

  //  const [count , setCount] = useState(0)

  // const handleClick = useCallback(
  //   ()=>{
  //   setCount(count + 1)
  // },[count])

  return (
 
    <div>
      <div>
        {/* <p>{count}</p>
        <button onClick={handleClick}>Add</button>
        <ChildComponent buttonName="Click Me" handleclick={handleClick} /> */}
        <ExpensiveTask/>
      </div>
          

    </div>
    
  )
}

export default App
