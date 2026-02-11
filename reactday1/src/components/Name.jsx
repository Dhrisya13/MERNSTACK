import { Button } from '@mui/material'
import React, { useState } from 'react'

const Name = () => {
    var[n,setn]=useState()

    const inputReact=(e)=>{
        console.log(e.target.value)
        setn("welcome react")
    }
    const inputAng=(e)=>{
        console.log(e.target.value)
        setn("welcome Angular")
    }
    const inputUve=(e)=>{
        console.log(e.target.value)
        setn("welcome Uve")
    }
  return (
    <div>
        <h1>{n}</h1>
        <Button variant='contained' color='inherit' onClick={inputReact}>React</Button>
        <Button variant='contained' color='inherit' onClick={inputAng}>Angular</Button>
        <Button variant='contained' color='inherit' onClick={inputUve}>Uve</Button> 
    </div>
  )
}

export default Name