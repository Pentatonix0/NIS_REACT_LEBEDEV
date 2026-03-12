import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

type EventContextValue = {
  events: string[]
  addEvent: (message: string) => void
  clearEvents: () => void
}

const EventContext = createContext<EventContextValue | undefined>(undefined)

export const EventProvider = ({ children }: { children: ReactNode }) => {
  const [events, setEvents] = useState<string[]>([])

  const addEvent = useCallback((message: string) => {
    setEvents((prev) => [`[${new Date().toLocaleTimeString()}] ${message}`, ...prev])
  }, [])

  const clearEvents = useCallback(() => setEvents([]), [])

  const value = useMemo(() => ({ events, addEvent, clearEvents }), [events, addEvent, clearEvents])

  return <EventContext.Provider value={value}>{children}</EventContext.Provider>
}

export const useEventContext = () => {
  const context = useContext(EventContext)

  if (!context) {
    throw new Error('useEventContext must be used inside EventProvider')
  }

  return context
}
