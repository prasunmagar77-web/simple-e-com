import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState } from "react";

export default function Table() {
  const [data, setData] = useState("");
  const [display, setDisplay] = useState("");
  const handleButton = () => {
    setDisplay(data);
    setData("");
  };
  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          color: "white",
          padding: "2rem",
        }}
      >
        <TextField
          value={data}
          onChange={(e) => setData(e.target.value)}
          sx={{
            border: "solid white",
            backgroundColor: "white",
          }}
        />
        <Button
          variant="contained"
          sx={{
            backgroundColor: "blue",
          }}
          onClick={handleButton}
        >
          Apply
        </Button>
      </Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Typography variant="h1" style={{ color: data }}>
          {display}
        </Typography>
      </Box>
    </>
  );
}
