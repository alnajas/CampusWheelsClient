import React from 'react'
import FallingText from '../pages/FallingText';

function Preloader() {
  return (
   <FallingText
  text={`CAMPUS WHEELS`}
  highlightWords={["CAMPUS","WHEELS"]}
  highlightClass="highlighted"
  trigger="hover"
  backgroundColor="gradient-to-r from-blue-800 via-blue-500 to-teal-500"
  wireframes={false}
  gravity={0.56}
  fontSize="5rem"
  mouseConstraintStiffness={0.9}
/>
  )
}

export default Preloader
