import { AppBar,Button,Toolbar, Typography } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div>
        <AppBar>
            <Toolbar>
                <h3>reactday</h3> &nbsp;&emsp;
                <Link to="/login">
                <Button variant="contained" color="secondary">Login</Button>&nbsp;
                </Link>&nbsp;&nbsp;

                <Link to="/">
                <Button variant="contained" color="secondary">SignUp</Button>
                </Link>&nbsp;&nbsp;
                
                <Link to="/Data">
                <Button variant="contained" color="secondary">Data</Button>
                </Link>&nbsp;&nbsp;
                
                <Link to="/Statebasics">
                <Button variant="contained" color="secondary">StateBasics</Button>
                </Link>&nbsp;&nbsp;

                <Link to="/Count">
                <Button variant="contained" color="secondary">Count</Button>
                </Link>&nbsp;&nbsp;
                
                <Link to="/Name">
                <Button variant="contained" color="secondary">Name</Button>
                </Link>&nbsp;&nbsp;

                <Link to="/card">
                <Button variant="contained" color="secondary">Card</Button>
                </Link>&nbsp;&nbsp;

                
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            News
          </Typography>
         
            </Toolbar>
        </AppBar> <br /><br /><br />

    </div>
  )
}

export default NavBar