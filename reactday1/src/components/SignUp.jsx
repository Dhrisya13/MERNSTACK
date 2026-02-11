import { Button, TextField } from '@mui/material'
import React from 'react'

const SignUp = () => {
  return (
    <div><h2>SignUp</h2>
        <TextField label="name" variant="filled"/> <br /><br />
        <TextField label="email" variant="filled"/> <br /><br />
        <TextField label="password" variant="filled"/> <br /><br />
        <Button variant="contained">SignUp</Button>
    </div>
  )
}

export default SignUp