import { useCallback, useEffect, useRef, useState } from 'react';
import { LESSONS, WORLDS, getLesson } from './game/curriculum';
import { setAudioMuted, sfx } from './game/audio';
import { chooseActivePet, hatchPet } from './game/pets';
import type { PetId } from './game/pet-data';
import {
  addYummies,
  browserStorage,
  completeLesson,
  isLessonCompleted,
  isWorldUnlocked,
  nextLessonId,
  setMuted,
  type SaveState,
  type StorageLike,
} from './game/storage';
import {
  activeProfile,
  addProfile,
  loadProfiles,
  saveProfiles,
  switchProfile,
  updateActiveSave,
  updateProfile,
  type ProfileInput,
  type ProfilesState,
} from './game/profiles';
import type { LessonId, WorldId } from './game/types';
import { LessonScreen } from './components/LessonScreen';
import { ReadingScreen } from './components/ReadingScreen';
import { MapScreen } from './components/MapScreen';
import { WorldScreen } from './components/WorldScreen';
import { QuickPlayScreen } from './components/QuickPlayScreen';
import { PetBookScreen } from './components/PetBookScreen';
import { HatchOverlay } from './components/HatchOverlay';
import { ProfileScreen } from './components/ProfileScreen';

type Route =
  | { name: 'map' }
  | { name: 'world'; worldId: WorldId }
  | { name: 'lesson'; lessonId: LessonId; run: number; wasCompletedBefore: boolean }
  | { name: 'quickplay' }
  | { name: 'petbook' };

export default function App() {
  const storageRef = useRef<StorageLike | null | undefined>(undefined);
  if (storageRef.current === undefined) storageRef.current = browserStorage();

  const initialRef = useRef<ProfilesState | null>(null);
  if (initialRef.current === null) initialRef.current = loadProfiles(storageRef.current ?? null);
  const [profiles, setProfiles] = useState<ProfilesState>(initialRef.current);
  const [view, setView] = useState<'game' | 'profiles'>(() => (activeProfile(initialRef.current!) ? 'game' : 'profiles'));
  const [route, setRoute] = useState<Route>({ name: 'map' });
  const [hatching, setHatching] = useState<PetId | null>(null);
  /** The world whose lock just popped off (round 11 map animation). */
  const [justOpenedWorld, setJustOpenedWorld] = useState<WorldId | null>(null);
  const runRef = useRef(0);

  const active = activeProfile(profiles);
  const save: SaveState | null = active ? active.save : null;

  // Every change to any profile is written straight to localStorage, so a reload keeps all progress.
  useEffect(() => {
    saveProfiles(storageRef.current ?? null, profiles);
    setAudioMuted(activeProfile(profiles)?.save.muted ?? false);
  }, [profiles]);

  /** Change only the active profile's save. Other profiles keep theirs. */
  const changeSave = useCallback((change: (prev: SaveState) => SaveState) => {
    setProfiles((prev) => updateActiveSave(prev, change));
  }, []);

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
        wasCompletedBefore: save ? isLessonCompleted(save, lessonId) : false,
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
    changeSave((prev) => addYummies(prev, lessonId, 1));
  }, [changeSave]);

  const handleComplete = useCallback((lessonId: LessonId) => {
    if (!save) return;
    const nextSave = completeLesson(save, lessonId);
    const before = new Set(WORLDS.filter((w) => isWorldUnlocked(save, w.id)).map((w) => w.id));
    const newlyOpen = WORLDS.find((w) => isWorldUnlocked(nextSave, w.id) && !before.has(w.id));
    if (newlyOpen) setJustOpenedWorld(newlyOpen.id);
    changeSave(() => nextSave);
  }, [save, changeSave]);

  const handleLockPopDone = useCallback(() => setJustOpenedWorld(null), []);

  const handleNextLesson = useCallback(() => {
    if (!save) return;
    runRef.current += 1;
    setRoute({
      name: 'lesson',
      lessonId: nextLessonId(save),
      run: runRef.current,
      wasCompletedBefore: false,
    });
  }, [save]);

  const toggleMute = useCallback(() => {
    changeSave((prev) => setMuted(prev, !prev.muted));
  }, [changeSave]);

  /** Tap an egg on the map: start the hatch moment. */
  const handleTapEgg = useCallback((petId: PetId) => {
    setHatching(petId);
  }, []);

  /** The hatch moment finished: the pet joins the book and walks beside the kid. */
  const handleHatchDone = useCallback(() => {
    if (!hatching) return;
    changeSave((prev) => hatchPet(prev, hatching));
    setHatching(null);
  }, [hatching, changeSave]);

  const handleChoosePet = useCallback((petId: PetId | null) => {
    changeSave((prev) => chooseActivePet(prev, petId));
  }, [changeSave]);

  /** Open the "Who's playing?" picker from the map top bar. */
  const openProfiles = useCallback(() => {
    setRoute({ name: 'map' });
    setView('profiles');
  }, []);

  const handlePickProfile = useCallback((id: string) => {
    setProfiles((prev) => switchProfile(prev, id));
    setRoute({ name: 'map' });
    setHatching(null);
    setJustOpenedWorld(null);
    setView('game');
  }, []);

  const handleCreateProfile = useCallback((input: ProfileInput) => {
    setProfiles((prev) => addProfile(prev, input));
    setRoute({ name: 'map' });
    setJustOpenedWorld(null);
    setView('game');
  }, []);

  const handleUpdateProfile = useCallback((id: string, input: ProfileInput) => {
    setProfiles((prev) => updateProfile(prev, id, input));
  }, []);

  const closeProfiles = useCallback(() => setView('game'), []);

  let screen: JSX.Element;
  if (view === 'profiles' || !save || !active) {
    screen = (
      <ProfileScreen
        key={view === 'profiles' ? 'picker' : 'first'}
        profiles={profiles.profiles}
        activeId={profiles.activeId}
        canClose={!!save}
        onPick={handlePickProfile}
        onCreate={handleCreateProfile}
        onUpdate={handleUpdateProfile}
        onClose={closeProfiles}
      />
    );
  } else if (route.name === 'petbook') {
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
    const Screen = lesson.worldId && WORLDS.find((w) => w.id === lesson.worldId)?.region === 'woods' ? ReadingScreen : LessonScreen;
    screen = (
      <Screen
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
        profile={{ name: active.name, avatar: active.avatar }}
        justOpenedWorld={justOpenedWorld}
        onLockPopDone={handleLockPopDone}
        onOpenProfiles={openProfiles}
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
      {view === 'game' && save && hatching && <HatchOverlay key={hatching} petId={hatching} onDone={handleHatchDone} />}
    </>
  );
}
