import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import CloseIcon from '@mui/icons-material/Close'
import useEventLog from '../../hooks/useEventLog'

type EventLogProps = {
  open: boolean
  onClose: () => void
}

const EventLog = ({ open, onClose }: EventLogProps) => {
  const { events, clearEvents } = useEventLog()

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box
        sx={{
          width: 360,
          bgcolor: '#0f1f32',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          borderLeft: '1px solid rgba(124, 231, 167, 0.2)',
        }}
        role="presentation"
      >
        <Stack direction="row" alignItems="center" justifyContent="space-between" px={2} py={2}>
          <Typography variant="h6" sx={{ letterSpacing: 0.4 }}>
            События
          </Typography>
          <IconButton onClick={onClose} aria-label="Закрыть лог" color="inherit">
            <CloseIcon />
          </IconButton>
        </Stack>
        <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />
        <Stack direction="row" spacing={1} px={2} py={1.5}>
          <Button variant="outlined" color="primary" onClick={clearEvents} fullWidth>
            Очистить
          </Button>
          <Button variant="outlined" color="secondary" onClick={onClose} fullWidth>
            Скрыть
          </Button>
        </Stack>
        <Divider sx={{ borderColor: 'rgba(255,255,255,0.06)' }} />
        <List sx={{ overflowY: 'auto', flex: 1 }}>
          {events.length === 0 ? (
            <ListItem>
              <ListItemText primary="Лог пуст — выполните действие с питомцем." />
            </ListItem>
          ) : (
            events.map((event, index) => (
              <ListItem key={index} divider>
                <ListItemText primary={event} />
              </ListItem>
            ))
          )}
        </List>
      </Box>
    </Drawer>
  )
}

export default EventLog
