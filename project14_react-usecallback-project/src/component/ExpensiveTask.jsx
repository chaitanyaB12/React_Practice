import { useCallback, useEffect, useRef, useState } from "react"


const ExpensiveTask = () => {
    const [count , setCount] = useState(0)
    const [text , setText] = useState("")
    const prevfunction = useRef(null)

    const expensivecalculation = useCallback(
        ()=>{
        console.log("Running Expensive Calculation")
        let result = 0;
        for(let i =0 ; i<1000000000; i++){
            result += i
        }
        return result
    } ,[count])

    useEffect(()=>{
        if(prevfunction.current){
            if(prevfunction.current === expensivecalculation){
                console.log("Function Not Recreated")
            }else {
                console.log("Function Got Recreated");        
            }
        }else{
            prevfunction.current = expensivecalculation;
        }
    }, [expensivecalculation])
    
  return (
    <div>
        <input type="text" value={text} onChange={(e)=>setText(e.target.value)}  />
        <p>Expensive calculation : {expensivecalculation()}</p>
        <button onClick={()=>setCount(count + 1)}>Increment Count</button>

    </div>
  )
}

export default ExpensiveTask