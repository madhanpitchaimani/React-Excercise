import React from 'react'

function Stucard({name,dept,roll}) {
  return (
    <div style={{
        border:"2px solid grey",
        padding:"20px",
        margin:"10px",
         borderRadius: "10px",
      width: "220px"


    }}>
        <li>{name}</li>
        <li>{dept}</li>
        <li>{roll}</li>
    </div>
  )
}

export default Stucard