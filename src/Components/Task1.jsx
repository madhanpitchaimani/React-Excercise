import React from 'react'
import  {useState} from "react";
function Task1() {
    const [count,setCount] = useState(0);

  return (

    <div>
        <h1>Button Task</h1>

          <button onClick={()=>setCount(count+1)}>Say Hello</button>
            <p>COUNT:{count}</p>   
    </div>
  )
}

export default Task1