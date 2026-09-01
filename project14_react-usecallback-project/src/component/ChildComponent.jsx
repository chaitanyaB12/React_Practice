import React from "react"

const ChildComponent = React.memo(
 (props)=>{

    console.log("Child Component got rerenderd again")

    return(

        <div>
            <button onClick={props.handleclick}>{props.buttonName}</button>
        </div>
    )
}
)
export default ChildComponent;