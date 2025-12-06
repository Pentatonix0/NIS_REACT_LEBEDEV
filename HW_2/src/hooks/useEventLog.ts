import { useEventContext } from '../context/EventContext'

export const useEventLog = () => {
  const { events, addEvent, clearEvents } = useEventContext()
  return { events, addEvent, clearEvents }
}

export default useEventLog
