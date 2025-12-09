import logo from './logo.svg';
import './App.css';
import Test from './Test'
import { createTheme,ThemeProvider } from '@mui/material';

//translate
import { useTranslation } from 'react-i18next';

const theme = createTheme({
  typography :{
    fontFamily:["PD"]
  }
})

function App() {
  const { t, i18n } = useTranslation();
  return (
    <div className="App">
      <ThemeProvider theme={theme}>
      
      <Test />
    </ThemeProvider>
    </div>
  );
}

export default App;
