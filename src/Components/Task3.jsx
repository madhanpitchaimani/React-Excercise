import React, { useState } from "react";

function ToggleMessage() {
   const[show,setShow]=useState(false);
   const handleToggle = ()=>{
    setShow(!show);
   }
  return (
    <div>
     <h1>Toggle message</h1>
        
     <button onClick={handleToggle}>
        {show ?"Hide Message" : "Show Message"}
     </button>
   {show && <p>Welcome to React!</p>}
    </div>
  );
}

export default ToggleMessage;
