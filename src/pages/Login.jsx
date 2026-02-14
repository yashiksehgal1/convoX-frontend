import React, { useState } from 'react'

const Login = () => {
  
    const [count, setCount] = useState(0)
    const handleCount = (e) => {
      e.preventDefault()
      setCount(prev=>prev+1)
    }
    return (
    <div>
        {count}
      <button onClick={handleCount}>increase Count</button>
    </div>
  )
}

export default Login
