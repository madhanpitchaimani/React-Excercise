import React from 'react'
import { useContext } from 'react'
import { ThemeContext } from '../ToggleTheme/ThemeContext'

function ThemeButton() {
    
    const{theme,toggletheme}=useContext(ThemeContext);
  return (
    <div style={{
        padding: "20px",
        margin:"20px"
    }}>

        <button onClick={toggletheme}>
            Switch{theme==="light"? "Dark" : "light"}
             </button>
    </div>
  )
}

export default ThemeButton