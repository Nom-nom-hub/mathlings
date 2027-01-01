import { useCallback, useEffect, useRef, useState } from 'react';
import { LESSONS, getLesson } from './game/curriculum';
import { setAudioMuted, sfx } from './game/audio';
import { chooseActivePet, hatchPet } from './game/pets';
import type { PetId } from './game/pet-data';
import {
  addYummies,
  browserStorage,
  completeLesson,
  isLessonCompleted,
  loadSave,
  nextLessonId,
  saveGame,
  setMuted,
  type SaveState,
  type StorageLike,
} from './game/storage';
import type { LessonId, WorldId } from './game/types';
import { LessonScreen } from './components/LessonScreen';
import { MapScreen } from './components/MapScreen';
import { WorldScreen } from './components/WorldScreen';
import { QuickPlayScreen } from './components/QuickPlayScreen';
import { PetBookScreen } from './components/PetBookScreen';
import { HatchOverlay } from './components/HatchOverlay';

type Route =
  | { name: 'map' }
  | { name: 'world'; worldId: WorldId }
  | { name: 'lesson'; lessonId: LessonId; run: number; wasCompletedBefore: boolean }
  | { name: 'quickplay' }
  | { name: 'petbook' };

export default function App() {
  const storageRef = useRef<StorageLike | null | undefined>(undefined);
  if (storageRef.current === undefined) storageRef.current = browserStorage();

  const [save, setSave] = useState<SaveState>(() => loadSave(storageRef.current ?? null));
  const [route, setRoute] = useState<Route>({ name: 'map' });
  const [hatching, setHatching] = useState<PetId | null>(null);
  const runRef = useRef(0);

  // Every save change is written straight to localStorage, so a reload keeps all progress.
  useEffect(() => {
    saveGame(storageRef.current ?? null, save);
    setAudioMuted(save.muted);
  }, [save]);

  // A soft pop on every tap anywhere in the game.
  useEffect(() => {
    const onDown = () => sfx.press();
    window.addEventListener('pointerdown', onDown, true);
    return () => window.removeEventListener('pointerdown', onDown, true);
  }, []);

  const openLesson = useCallback(
    (lessonId: LessonId) => {
      runRef.current += 1;
      setRoute({
        name: 'lesson',
        lessonId,
        run: runRef.current,
        wasCompletedBefore: isLessonCompleted(save, lessonId),
      });
    },
    [save],
  );

  const openWorld = useCallback((worldId: WorldId) => {
    setRoute({ name: 'world', worldId });
  }, []);

  const openQuickPlay = useCallback(() => setRoute({ name: 'quickplay' }), []);

  const openPetBook = useCallback(() => setRoute({ name: 'petbook' }), []);

  const backToMap = useCallback(() => setRoute({ name: 'map' }), []);

  const handleYum = useCallback((lessonId: LessonId) => {
    setSave((prev) => addYummies(prev, lessonId, 1));
  }, []);

  const handleComplete = useCallback((lessonId: LessonId) => {
    setSave((prev) => completeLesson(prev, lessonId));
  }, []);

  const handleNextLesson = useCallback(() => {
    runRef.current += 1;
    setRoute({
      name: 'lesson',
      lessonId: nextLessonId(save),
      run: runRef.current,
      wasCompletedBefore: false,
    });
  }, [save]);

  const toggleMute = useCallback(() => {
    setSave((prev) => setMuted(prev, !prev.muted));
  }, []);

  /** Tap an egg on the map: start the hatch moment. */
  const handleTapEgg = useCallback((petId: PetId) => {
    setHatching(petId);
  }, []);

  /** The hatch moment finished: the pet joins the book and walks beside the kid. */
  const handleHatchDone = useCallback(() => {
    if (!hatching) return;
    setSave((prev) => hatchPet(prev, hatching));
    setHatching(null);
  }, [hatching]);

  const handleChoosePet = useCallback((petId: PetId | null) => {
    setSave((prev) => chooseActivePet(prev, petId));
  }, []);

  let screen: JSX.Element;
  if (route.name === 'petbook') {
    screen = <PetBookScreen save={save} onBack={backToMap} onChoose={handleChoosePet} onToggleMute={toggleMute} />;
  } else if (route.name === 'world') {
    screen = (
      <WorldScreen
        key={route.worldId}
        worldId={route.worldId}
        save={save}
        onBack={backToMap}
        onPlay={openLesson}
        onQuickPlay={openQuickPlay}
        onToggleMute={toggleMute}
      />
    );
  } else if (route.name === 'quickplay') {
    screen = (
      <QuickPlayScreen
        key="quickplay"
        save={save}
        onYum={handleYum}
        onExit={backToMap}
        onToggleMute={toggleMute}
      />
    );
  } else if (route.name === 'lesson') {
    const lesson = getLesson(route.lessonId);
    const hasNext = LESSONS.some((l) => !isLessonCompleted(save, l.id));
    screen = (
      <LessonScreen
        key={`${route.lessonId}-${route.run}`}
        lesson={lesson}
        save={save}
        onBack={backToMap}
        onYum={handleYum}
        onComplete={handleComplete}
        onNextLesson={hasNext ? handleNextLesson : backToMap}
        onToggleMute={toggleMute}
        wasCompletedBefore={route.wasCompletedBefore}
      />
    );
  } else {
    screen = (
      <MapScreen
        save={save}
        onOpenWorld={openWorld}
        onQuickPlay={openQuickPlay}
        onOpenPetBook={openPetBook}
        onTapEgg={handleTapEgg}
        onToggleMute={toggleMute}
      />
    );
  }

  return (
    <>
      {screen}
      {hatching && <HatchOverlay key={hatching} petId={hatching} onDone={handleHatchDone} />}
    </>
  );
}
