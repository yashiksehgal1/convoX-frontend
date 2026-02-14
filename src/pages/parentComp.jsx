import React from 'react'

const ParentComp = ({ children }) => {
  return (
    <div>
      <p>Parent Component</p>
      {/* Render children */}
      {children}
    </div>
  )
}

export default ParentComp
