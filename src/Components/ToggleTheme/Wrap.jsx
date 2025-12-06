import React,{useState} from "react";
import { ThemeContext } from "../ToggleTheme/ThemeContext";
import ThemeButton from "./ThemeButton";
import DisplayBox from "../ToggleTheme/DisplayBox";

function Wrap() {
          
    const [theme,setTheme]=useState("light");

    const toggletheme = ()=>{
        setTheme(prev=>(prev ==="light"?  "Dark" : "light"))
    }

  return (
    <ThemeContext.Provider value={{theme,toggletheme}}>
    <div    style={{
          padding : "20px", 
          background : theme==="light"? "white":"black",
          color : theme==="light"? "black":"white",
           minHeight: "100vh"

        
    }}>
       <h1>Theme Style Example</h1>
       <ThemeButton/>
       <DisplayBox/>

    </div>
    </ThemeContext.Provider>
  )
}

export default Wrap