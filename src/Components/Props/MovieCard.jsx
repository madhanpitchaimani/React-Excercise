import React from 'react'
import Datacard from "../Props/Datacard";
function MovieCard() {
  return (
    <div style={{display:'flex',
      flexDirection:"row"
    }}>
       <Datacard title="LEO" year="2023" />
      <Datacard title="Jailer" year="2023" />
      <Datacard title="Kantha" year="2025" />
    </div>
  )
}

export default MovieCard;