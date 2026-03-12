export type Mood = 'happy' | 'content' | 'tired' | 'sad' | 'offline'

export type Pet = {
  id: string
  name: string
  species: string
  mood: Mood
  energy: number
  level: number
  xp?: number
  xpToNext?: number
  avatar: string
}

export type PetAction =
  | { type: 'FEED' }
  | { type: 'LEVEL_UP' }
  | { type: 'CHEER' }
  | { type: 'RESET'; payload: Pet }
  | { type: 'ENERGY_TICK' }
