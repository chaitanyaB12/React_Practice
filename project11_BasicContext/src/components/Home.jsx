import { useContext } from "react"
import { countcontext } from "../context/CounterContext"
import Button from "./Button";



const Home = () => {
    const {count , Heros} = useContext(countcontext);
    
  return (
    <div className="bg-cyan-600 p-12 h-screen text-center text-6xl font-semibold">
        <p>Counter :{count}</p>
        
        {Heros.map((item, index)=> (
          <div key={index} className="flex bg-amber-400 justify-center pt-3 w-full">
            <p>{item.name} :</p>
            <p>: {item.Power || item.power}</p>
          </div>

        ))}
        <Button/>
    </div>
  )
}

export default Home