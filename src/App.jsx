import { ThemeProvider, createTheme } from '@mui/material/styles';
import Navbar from './Component/Navbar';

    const theme = createTheme({
        mode:"dark"
    });

const App = () => {
  return (
    <>
    <ThemeProvider theme={theme}>
        <Navbar/>
     
    </ThemeProvider>
    </>
  )
}

export default App;
