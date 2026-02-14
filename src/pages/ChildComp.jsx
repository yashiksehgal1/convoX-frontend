import React from 'react'
import ParentComp from './parentComp'

const ChildComp = () => {
  return (
    <ParentComp>
      <p>Child Component</p>
      <p>Another Child</p>
    </ParentComp>
  )
}

export default ChildComp
