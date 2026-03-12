import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import Dashboard from './pages/Dashboard'
import { EventProvider } from './context/EventContext'

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#7ce7a7' },
    secondary: { main: '#7c9fe7' },
    background: {
      default: '#0b1624',
      paper: '#0f1f32',
    },
  },
  typography: {
    fontFamily: "'Space Grotesk', 'Segoe UI', system-ui, -apple-system, sans-serif",
  },
})

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <EventProvider>
        <Dashboard />
      </EventProvider>
    </ThemeProvider>
  )
}

export default App
