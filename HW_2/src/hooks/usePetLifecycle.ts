import { useEffect } from 'react'
import type { Dispatch } from 'react'
import type { PetAction } from '../components/PetCard/types'

type LifecycleOptions = {
  intervalMs?: number
  onEnergyLow?: (energy: number) => void
  onOffline?: () => void
}

export const usePetLifecycle = (
  energy: number,
  dispatch: Dispatch<PetAction>,
  { intervalMs = 5000, onEnergyLow, onOffline }: LifecycleOptions = {},
) => {
  useEffect(() => {
    if (energy <= 0) {
      onOffline?.()
      return
    }

    const tickId = window.setInterval(() => dispatch({ type: 'ENERGY_TICK' }), intervalMs)
    return () => window.clearInterval(tickId)
  }, [dispatch, energy, intervalMs, onOffline])

  useEffect(() => {
    if (energy > 0 && energy <= 20) {
      onEnergyLow?.(energy)
    }
  }, [energy, onEnergyLow])
}

export default usePetLifecycle
