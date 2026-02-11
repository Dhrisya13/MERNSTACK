import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'

const Statebasics = () => {
    var[name,setName]=useState("neff")
    var[button,setbutton]=useState()
    const inputHandler=(e)=>{
        console.log(e.target.value)
        setName(e.target.value)
    
    }
    const buttonHandler=()=>{
        setbutton(name)
    }
  return (
    <div>
        <h1>Welcome {button}</h1>
        <TextField variant='outlined' onChange={inputHandler}/>
        <Button variant='contained' onClick={buttonHandler}>Submit</Button>
    </div>
  )
}

export default Statebasics