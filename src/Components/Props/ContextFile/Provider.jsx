import React from 'react'
import { UserContext } from '../ContextFile/UserContext'
import Child from '../ContextFile/Child'

function Provider() {
  
  return (
    <UserContext.Provider value={"Madhan"}>

    <div>
          <h2>Provider Component</h2>
          <Child/>
    </div>
     </UserContext.Provider >
  )
}

export default Provider