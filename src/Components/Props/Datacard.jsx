import React from 'react'

function Datacard({title,year}) {
  
  return (
    <div style={{     
 
      border: "2px solid black",
      padding: "15px",
      margin: "10px",
      width: "200px",
      borderRadius: "10px"}}> 
          <h3>{title}</h3>
          <p>{year}</p>
    </div>
  )
}

export default Datacard