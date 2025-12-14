import React from 'react'
import { createContext } from 'react'
import { useState } from 'react'
export const searchContext=createContext("")

function ContextShare({children}) {
    const [searchKey,setSearchKey]=useState("")

  return (
    <div>
      <searchContext.Provider value={{searchKey,setSearchKey}}>
        {children}
      </searchContext.Provider>
    </div>
  )
}

export default ContextShare
