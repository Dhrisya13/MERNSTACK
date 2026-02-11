import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import axios from 'axios'
import React, { useState } from 'react'

const Data = () => {
    var[user,setUser]=useState([])

    axios.get("https://jsonplaceholder.typicode.com/users")
    .then((res)=>{
        setUser(res.data)
        console.log(user)
    })
  return (
    <div>
        <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead>
                    <TableRow>
                        <TableCell> Name</TableCell>
                        <TableCell >username</TableCell>
                        <TableCell >email</TableCell>
                        <TableCell >city</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {user.map((val)=>{
                        return(
                
                    <TableRow>
                        <TableCell>{val.name}</TableCell>
                        <TableCell>{val.username}</TableCell>
                        <TableCell>{val.email}</TableCell>
                        <TableCell>{val.address.city}</TableCell>
                    </TableRow>
                    )
                    })}
                    <TableRow>
                        <TableCell>neff</TableCell>
                        <TableCell>neff35</TableCell>
                        <TableCell>neff@gmail.com</TableCell>
                        <TableCell>NewYork</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell>punn</TableCell>
                        <TableCell>punn35</TableCell>
                        <TableCell>punn@gmail.com</TableCell>
                        <TableCell>India</TableCell>
                    </TableRow>
                </TableBody>

            </Table>
        </TableContainer>
    </div>
  )
}

export default Data