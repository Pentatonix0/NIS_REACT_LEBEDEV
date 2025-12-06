import {
    memo,
    useCallback,
    useEffect,
    useMemo,
    useReducer,
    useRef,
} from 'react';
import Chip from '@mui/material/Chip';
import Tooltip from '@mui/material/Tooltip';
import styles from './PetCard.module.scss';
import ActionButton from '../PetActions/ActionButton.styled';
import type { Pet, PetAction, Mood } from './types';
import { useEventLog } from '../../hooks/useEventLog';
import usePetLifecycle from '../../hooks/usePetLifecycle';

type PetCardProps = {
    pet: Pet;
};

const BASE_MAX_ENERGY = 100;
const MAX_ENERGY_CAP = 130;
const XP_FEED = 8;
const XP_CHEER = 10;
const XP_LEVEL_STEP = 25;

const moodByEnergy = (energy: number): Mood => {
    if (energy <= 0) return 'offline';
    if (energy <= 20) return 'sad';
    if (energy <= 40) return 'tired';
    if (energy <= 70) return 'content';
    return 'happy';
};

const nextXpThreshold = (level: number) =>
    BASE_MAX_ENERGY / 2 + level * XP_LEVEL_STEP;

const petReducer = (state: Pet, action: PetAction, initial?: Pet): Pet => {
    const xp = state.xp ?? 0;
    const xpToNext = state.xpToNext ?? nextXpThreshold(state.level);
    const maxEnergy = Math.min(
        MAX_ENERGY_CAP,
        BASE_MAX_ENERGY + (state.level - 1) * 5
    );

    if (
        state.energy <= 0 &&
        action.type !== 'RESET' &&
        action.type !== 'ENERGY_TICK'
    ) {
        return state;
    }

    const awardXpOn = (current: Pet, amount: number) => {
        const currentXp = current.xp ?? 0;
        const currentXpToNext =
            current.xpToNext ?? nextXpThreshold(current.level);
        const newXp = currentXp + amount;
        return { ...current, xp: newXp, xpToNext: currentXpToNext };
    };

    switch (action.type) {
        case 'FEED': {
            const energy = Math.min(maxEnergy, state.energy + 15);
            const increased = energy > state.energy;
            const updated = { ...state, energy, mood: moodByEnergy(energy) };
            return increased ? awardXpOn(updated, XP_FEED) : updated;
        }
        case 'LEVEL_UP': {
            if (xp < xpToNext) return state;
            const overflow = xp - xpToNext;
            const level = state.level + 1;
            return {
                ...state,
                level,
                xp: overflow,
                xpToNext: nextXpThreshold(level),
                energy: Math.min(maxEnergy + 5, MAX_ENERGY_CAP),
                mood: 'happy' as Mood,
            };
        }
        case 'CHEER': {
            if (state.mood === 'offline') return state;
            const improved = state.mood !== 'happy';
            const updated = { ...state, mood: 'happy' as Mood };
            return improved ? awardXpOn(updated, XP_CHEER) : updated;
        }
        case 'ENERGY_TICK': {
            const energy = Math.max(0, state.energy - 5);
            const updated = { ...state, energy, mood: moodByEnergy(energy) };
            return updated;
        }
        case 'RESET':
            return {
                ...action.payload,
                xp: action.payload.xp ?? 0,
                xpToNext:
                    action.payload.xpToNext ??
                    nextXpThreshold(action.payload.level),
            };
        default:
            return initial ?? state;
    }
};

const PetCard = ({ pet }: PetCardProps) => {
    const { addEvent } = useEventLog();
    const initialPetRef = useRef<Pet>(pet);
    const [state, dispatch] = useReducer(
        (prev: Pet, action: PetAction) =>
            petReducer(prev, action, initialPetRef.current),
        pet
    );
    const avatarRef = useRef<HTMLImageElement | null>(null);
    const hasWarnedLowEnergy = useRef(false);

    useEffect(() => {
        initialPetRef.current = pet;
    }, [pet]);

    useEffect(() => {
        const avatar = avatarRef.current;
        if (!avatar) return;
        avatar.animate(
            [
                { transform: 'scale(1)', filter: 'brightness(1)' },
                {
                    transform: 'scale(1.05) rotate(-1deg)',
                    filter: 'brightness(1.05)',
                },
                { transform: 'scale(1)', filter: 'brightness(1)' },
            ],
            { duration: 400, easing: 'ease-out' }
        );
    }, [state.mood, state.level]);

    useEffect(() => {
        if (state.energy > 20) {
            hasWarnedLowEnergy.current = false;
        }
    }, [state.energy]);

    usePetLifecycle(state.energy, dispatch, {
        intervalMs: 4500,
        onEnergyLow: () => {
            if (!hasWarnedLowEnergy.current) {
                addEvent(`⚡ ${state.name}: энергия на исходе`);
                hasWarnedLowEnergy.current = true;
            }
        },
        onOffline: () => {
            addEvent(`⛔ ${state.name} ушёл в спящий режим`);
        },
    });

    const handleFeed = useCallback(() => {
        dispatch({ type: 'FEED' });
        addEvent(`🍖 ${state.name} пополнил энергию`);
    }, [addEvent, state.name]);

    const handleLevelUp = useCallback(() => {
        dispatch({ type: 'LEVEL_UP' });
        addEvent(`🚀 ${state.name} повысил уровень до ${state.level + 1}`);
    }, [addEvent, state.level, state.name]);

    const handleCheer = useCallback(() => {
        dispatch({ type: 'CHEER' });
        addEvent(`🎉 ${state.name} приободрён`);
    }, [addEvent, state.name]);

    const handleReset = useCallback(() => {
        dispatch({ type: 'RESET', payload: initialPetRef.current });
        addEvent(`♻️ ${state.name} сброшен до заводских настроек`);
    }, [addEvent, state.name]);

    const moodStyle = useMemo(() => {
        const palette: Record<Mood, string> = {
            happy: '124, 231, 167',
            content: '124, 159, 231',
            tired: '255, 184, 122',
            sad: '255, 125, 125',
            offline: '120, 133, 150',
        };
        return {
            boxShadow: `0 14px 32px rgba(${palette[state.mood]}, 0.28)`,
            borderColor: `rgba(${palette[state.mood]}, 0.4)`,
        };
    }, [state.mood]);

    const maxEnergy = Math.min(
        MAX_ENERGY_CAP,
        BASE_MAX_ENERGY + (state.level - 1) * 5
    );
    const energyPercent = Math.round((state.energy / maxEnergy) * 100);
    const xp = state.xp ?? 0;
    const xpToNext = state.xpToNext ?? nextXpThreshold(state.level);
    const xpProgress = Math.round((xp / xpToNext) * 100);
    const xpPercent = Math.min(100, xpProgress);
    const xpOverflowPercent = Math.max(0, xpProgress - 100);
    const overflowOpacity = Math.min(1, xpOverflowPercent / 25);
    const isOffline = state.energy <= 0;

    return (
        <div className={styles.card} style={moodStyle}>
            <div className={styles.header}>
                <div className={styles.avatar}>
                    <img
                        ref={avatarRef}
                        src={state.avatar}
                        alt={state.name}
                        className={styles.avatarImage}
                    />
                </div>
                <div className={styles.titleBlock}>
                    <h3 className={styles.name}>{state.name}</h3>
                    <p className={styles.species}>{state.species}</p>
                    <div className={styles.chipRow}>
                        <Chip
                            size="small"
                            label={`Mood: ${state.mood}`}
                            color="primary"
                        />
                        <Chip
                            size="small"
                            label={`Lvl ${state.level}`}
                            variant="outlined"
                        />
                    </div>
                </div>
            </div>

            <div className={styles.stat}>
                <span className={styles.statLabel}>Energy</span>
                <Tooltip title={`${energyPercent}%`}>
                    <div className={styles.bar}>
                        <div
                            className={styles.barFill}
                            style={{ width: `${energyPercent}%` }}
                        />
                    </div>
                </Tooltip>
            </div>

            <div className={styles.stat}>
                <span className={styles.statLabel}>XP to next</span>
                <Tooltip title={`${xp}/${xpToNext}`}>
                    <div className={styles.bar}>
                        <div
                            className={styles.barFillSecondary}
                            style={{ width: `${xpPercent}%` }}
                        />
                        {xpOverflowPercent > 0 && (
                            <div
                                className={styles.barOverflow}
                                style={{
                                    width: `${xpPercent}%`,
                                    opacity: overflowOpacity,
                                }}
                            />
                        )}
                    </div>
                </Tooltip>
            </div>

            <div className={styles.statusRow}>
                <p className={styles.statusText}>Настроение: {state.mood}</p>
                <p className={styles.statusText}>
                    Энергия: {state.energy}/{maxEnergy}
                </p>
            </div>

            <div className={styles.actions}>
                <ActionButton onClick={handleFeed} disabled={isOffline}>
                    Feed
                </ActionButton>
                <ActionButton
                    variant="secondary"
                    onClick={handleLevelUp}
                    disabled={isOffline}
                >
                    Level Up
                </ActionButton>
                <ActionButton
                    variant="cheer"
                    onClick={handleCheer}
                    disabled={isOffline}
                >
                    Cheer
                </ActionButton>
                <ActionButton variant="danger" onClick={handleReset}>
                    Reset
                </ActionButton>
            </div>
        </div>
    );
};

export default memo(PetCard);
