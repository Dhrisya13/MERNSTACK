import { Button } from '@mui/material'
import React from 'react'
import { useState } from 'react'

const Counter = () => {
        var[count,setCount]=useState(0)
    
        const inputcount=()=>{
        setCount(count+1)
        }
    
        
        const inputcount1=()=>{
            setCount(count-1)
        }
  return (
    <div>
        <h1>count{count}</h1>
        <Button variant='contained' color='success' onClick={inputcount}>+</Button>
        <Button variant='contained' color='error' onClick={inputcount1}>-</Button>
    </div>
  )
}

export default Counter