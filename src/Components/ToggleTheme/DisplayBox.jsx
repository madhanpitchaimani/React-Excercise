import React,{useContext} from "react";
import { ThemeContext } from "../ToggleTheme/ThemeContext";
function DisplayBox() {
    const {theme}=useContext(ThemeContext);
  return (
    <div style={{
        padding:"20px",
        margin:"20px",
        background: theme==="light"? "white":"grey",
        color: theme==="light"? "grey":"white"

    }}>
        <h2>Current Theme:{theme} </h2>
    </div>
  )
}

export default DisplayBox