import { useCallback, useEffect, useMemo, useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import Skeleton from '@mui/material/Skeleton'
import Typography from '@mui/material/Typography'
import type { SelectChangeEvent } from '@mui/material/Select'
import EventLog from '../components/EventLog/EventLog'
import PetCard from '../components/PetCard/PetCard'
import type { Pet } from '../components/PetCard/types'
import rawPets from '../data/pets.json'
import useEventLog from '../hooks/useEventLog'

const Dashboard = () => {
  const [pets, setPets] = useState<Pet[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [speciesFilter, setSpeciesFilter] = useState<string>('all')
  const [isLogOpen, setLogOpen] = useState<boolean>(true)
  const { addEvent } = useEventLog()

  const speciesOptions = useMemo(() => {
    const options = new Set<string>()
    ;(rawPets as Pet[]).forEach((item) => options.add(item.species))
    return ['all', ...Array.from(options)]
  }, [])

  useEffect(() => {
    const loadPets = async () => {
      setLoading(true)
      await new Promise((resolve) => setTimeout(resolve, 800))
      setPets(rawPets as Pet[])
      setLoading(false)
      addEvent('📡 Питомцы загружены из cyber-памяти')
    }
    loadPets()
  }, [addEvent])

  const filteredPets = useMemo(
    () => (speciesFilter === 'all' ? pets : pets.filter((pet) => pet.species === speciesFilter)),
    [pets, speciesFilter],
  )

  const handleFilterChange = useCallback((event: SelectChangeEvent<string>) => {
    setSpeciesFilter(event.target.value)
  }, [])

  const handleResetFilter = useCallback(() => setSpeciesFilter('all'), [])

  const loaderSkeletons = useMemo(
    () =>
      Array.from({ length: 6 }).map((_, index) => (
        <Box key={index} sx={{ bgcolor: 'rgba(255,255,255,0.03)', p: 2, borderRadius: 2 }}>
          <Skeleton variant="rounded" height={220} animation="wave" />
        </Box>
      )),
    [],
  )

  return (
    <div className="dashboard">
      <div className="dashboard__header">
        <div>
          <Typography variant="h4" component="h1" gutterBottom>
            CyberZoo Dashboard 2077
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Контролируйте настроение, энергию и уровень ваших кибер-питомцев
          </Typography>
        </div>
        <Chip
          label={`${pets.length || rawPets.length} питомцев`}
          color="primary"
          variant="outlined"
          sx={{ fontWeight: 700 }}
        />
      </div>

      <div className="dashboard__controls">
        <FormControl size="small" sx={{ minWidth: 200 }}>
          <InputLabel id="species-select-label">Фильтр по виду</InputLabel>
          <Select
            labelId="species-select-label"
            value={speciesFilter}
            label="Фильтр по виду"
            onChange={handleFilterChange}
          >
            {speciesOptions.map((option) => (
              <MenuItem key={option} value={option}>
                {option === 'all' ? 'Все' : option}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <Button variant="contained" color="secondary" onClick={handleResetFilter}>
          Сбросить фильтр
        </Button>
        <Button variant="outlined" color="primary" onClick={() => setLogOpen((prev) => !prev)}>
          {isLogOpen ? 'Скрыть лог' : 'Показать лог'}
        </Button>
      </div>

      <div className="pet-grid">
        {loading
          ? loaderSkeletons
          : filteredPets.map((pet) => (
              <PetCard key={pet.id} pet={pet} />
            ))}
      </div>

      <EventLog open={isLogOpen} onClose={() => setLogOpen(false)} />
    </div>
  )
}

export default Dashboard
