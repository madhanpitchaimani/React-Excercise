import React, { useContext } from "react";
import { UserContext } from './UserContext';

function Innerchild() {
  const msg = useContext(UserContext);
  return (
    <div>
      
      <h2>InnerChild Component : Message :{msg}</h2>

    </div>
  )
}

export default Innerchild