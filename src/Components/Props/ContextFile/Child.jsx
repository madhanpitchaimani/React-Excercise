import React,{useContext} from "react";
import { UserContext } from "./UserContext";
import Innerchild from './Innerchild'
function Child() {
   
  const msg = useContext(UserContext);
  return (
    <div>
        <h2>Child Component Message :{msg}</h2>
        <Innerchild/>
    </div>
  )
}

export default Child