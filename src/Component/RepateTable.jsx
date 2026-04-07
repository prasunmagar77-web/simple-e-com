import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { useState } from 'react';


export default function RepateTable(){
    const [data,setData] = useState('');
    const [display,setDisplay] = useState('');

    const handleDisplay = () => {
          setDisplay(data)
    }

    return (
        <>
        <Box sx={{
          display:"flex",
          justifyContent:"center",
          padding:"4rem"
        }}>
            <TextField onChange={(e)=> setData(e.target.value)} sx={{
                border:"white",
                backgroundColor:"white",
            }}/>
            <Button onClick={handleDisplay} sx={{
                backgroundColor:"blueviolet",
                color:"white"
            }}>
               apply
            </Button>
        </Box>
         <Box sx={{
              display:"flex",
              justifyContent:"center"
            }}>
                <Typography variant='h1'>
                {display}

            </Typography>
            </Box>
        </>
    )
}