import React from 'react'

function Chatapp({onClick}) {
  return (

   
  <div
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        cursor: "pointer",
        zIndex: 9999
      }}
      onClick={onClick}
    >
      <img
        src={"https://www.pngmart.com/files/16/Speech-Chat-Icon-Transparent-PNG.png"}
        alt={""}
        style={{ width: "60px", height: "60px" }}
      />
    </div>
  )
}

export default Chatapp
