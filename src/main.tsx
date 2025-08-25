import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import { createTheme, ThemeProvider } from '@mui/material'
import { FavoritesProvider } from './context/FavouritesContext.tsx'

const theme = createTheme({
  typography: {
    fontFamily: "Poppins, Arial, sans-serif", 
    h6: {
      fontWeight: 700,
    },
    subtitle1:{
      fontWeight: 400,
    },
    subtitle2:{
      fontWeight: 400,
      fontSize: 18
    }
  },
});
createRoot(document.getElementById('root')!).render(
  <ThemeProvider theme={ theme }>
    <FavoritesProvider>
    <BrowserRouter>
        <App />
    </BrowserRouter>
    </FavoritesProvider>
  </ThemeProvider>

)
