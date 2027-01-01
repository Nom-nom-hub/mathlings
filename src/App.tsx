import { useCallback, useEffect, useRef, useState } from 'react';
import { WORLDS, getLesson } from './game/curriculum';
import { setAudioMuted, setChosenVoice, sfx } from './game/audio';
import { chooseActivePet, hatchPet } from './game/pets';
import type { PetId } from './game/pet-data';
import {
  addYummies,
  browserStorage,
  completeLesson,
  isLessonCompleted,
  nextLessonInWorldAfter,
  setMuted,
  setVoice,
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
import { ScienceScreen } from './components/ScienceScreen';
import { WorldTrailScreen } from './components/WorldTrailScreen';
import { ArtScreen } from './components/ArtScreen';
import { LifeScreen } from './components/LifeScreen';
import { HomeScreen, type SubjectId } from './components/HomeScreen';
import { SubjectScreen } from './components/SubjectScreen';
import { WorldScreen } from './components/WorldScreen';
import { QuickPlayScreen } from './components/QuickPlayScreen';
import { PetBookScreen } from './components/PetBookScreen';
import { ProfileScreen } from './components/ProfileScreen';

type Route =
  | { name: 'home' }
  | { name: 'subject'; subject: SubjectId }
  | { name: 'world'; worldId: WorldId }
  | { name: 'lesson'; lessonId: LessonId; run: number; wasCompletedBefore: boolean }
  | { name: 'quickplay' }
  | { name: 'petbook' };

function subjectOfWorld(worldId: WorldId): SubjectId {
  const region = WORLDS.find((w) => w.id === worldId)?.region;
  if (region === 'woods') return 'reading';
  if (region === 'science') return 'science';
  if (region === 'world') return 'world';
  return 'math';
}

export default function App() {
  const storageRef = useRef<StorageLike | null | undefined>(undefined);
  if (storageRef.current === undefined) storageRef.current = browserStorage();

  const initialRef = useRef<ProfilesState | null>(null);
  if (initialRef.current === null) initialRef.current = loadProfiles(storageRef.current ?? null);
  const [profiles, setProfiles] = useState<ProfilesState>(initialRef.current);
  const [view, setView] = useState<'game' | 'profiles'>(() => (activeProfile(initialRef.current!) ? 'game' : 'profiles'));
  const [route, setRoute] = useState<Route>({ name: 'home' });
  const runRef = useRef(0);

  const active = activeProfile(profiles);
  const save: SaveState | null = active ? active.save : null;

  // Every change to any profile is written straight to localStorage, so a reload keeps all progress.
  useEffect(() => {
    saveProfiles(storageRef.current ?? null, profiles);
    const activeSave = activeProfile(profiles)?.save;
    setAudioMuted(activeSave?.muted ?? false);
    setChosenVoice(activeSave?.voice ?? null);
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

  const openSubject = useCallback((subject: SubjectId) => setRoute({ name: 'subject', subject }), []);
  const openWorld = useCallback((worldId: WorldId) => setRoute({ name: 'world', worldId }), []);
  const openQuickPlay = useCallback(() => setRoute({ name: 'quickplay' }), []);
  const openPetBook = useCallback(() => setRoute({ name: 'petbook' }), []);
  const backToHome = useCallback(() => setRoute({ name: 'home' }), []);

  const handleYum = useCallback((lessonId: LessonId) => {
    changeSave((prev) => addYummies(prev, lessonId, 1));
  }, [changeSave]);

  const handleComplete = useCallback((lessonId: LessonId) => {
    if (!save) return;
    changeSave((prev) => completeLesson(prev, lessonId));
  }, [save, changeSave]);

  const handleNextLesson = useCallback(() => {
    if (!save || route.name !== 'lesson') return;
    const lesson = getLesson(route.lessonId);
    if (lesson.worldId) {
      const nextId = nextLessonInWorldAfter(save, lesson.worldId, route.lessonId);
      if (nextId) {
        openLesson(nextId);
        return;
      }
      openWorld(lesson.worldId);
    } else {
      backToHome();
    }
  }, [save, route, openLesson, openWorld, backToHome]);

  const toggleMute = useCallback(() => {
    changeSave((prev) => setMuted(prev, !prev.muted));
  }, [changeSave]);

  /** The kid tapped an egg four times: the pet joins the book and walks beside them. */
  const handleHatchEgg = useCallback((petId: PetId) => {
    changeSave((prev) => hatchPet(prev, petId));
  }, [changeSave]);

  /** Save the voice a parent picked in the Pet Book. */
  const handleChooseVoice = useCallback((voice: string | null) => {
    changeSave((prev) => setVoice(prev, voice));
  }, [changeSave]);

  const handleChoosePet = useCallback((petId: PetId | null) => {
    changeSave((prev) => chooseActivePet(prev, petId));
  }, [changeSave]);

  /** Open the "Who's playing?" picker from a top bar. */
  const openProfiles = useCallback(() => {
    setView('profiles');
  }, []);

  const handlePickProfile = useCallback((id: string) => {
    setProfiles((prev) => switchProfile(prev, id));
    setRoute({ name: 'home' });
    setView('game');
  }, []);

  const handleCreateProfile = useCallback((input: ProfileInput) => {
    setProfiles((prev) => addProfile(prev, input));
    setRoute({ name: 'home' });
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
    screen = (
      <PetBookScreen
        save={save}
        onBack={backToHome}
        onChoose={handleChoosePet}
        onChooseVoice={handleChooseVoice}
        onToggleMute={toggleMute}
      />
    );
  } else if (route.name === 'subject') {
    screen = (
      <SubjectScreen
        subject={route.subject}
        save={save}
        profile={{ name: active.name, avatar: active.avatar }}
        onBack={backToHome}
        onOpenWorld={openWorld}
        onOpenProfiles={openProfiles}
        onToggleMute={toggleMute}
      />
    );
  } else if (route.name === 'world') {
    screen = (
      <WorldScreen
        key={route.worldId}
        worldId={route.worldId}
        save={save}
        onBack={() => openSubject(subjectOfWorld(route.worldId))}
        onPlay={openLesson}
        onToggleMute={toggleMute}
      />
    );
  } else if (route.name === 'quickplay') {
    screen = (
      <QuickPlayScreen
        key="quickplay"
        save={save}
        onYum={handleYum}
        onExit={backToHome}
        onToggleMute={toggleMute}
      />
    );
  } else if (route.name === 'lesson') {
    const lesson = getLesson(route.lessonId);
    const region = lesson.worldId ? WORLDS.find((w) => w.id === lesson.worldId)?.region : undefined;
    const Screen = region === 'woods' ? ReadingScreen : region === 'science' ? ScienceScreen : region === 'world' ? WorldTrailScreen : region === 'art' ? ArtScreen : region === 'life' ? LifeScreen : LessonScreen;
    const backFromLesson = () => {
      if (lesson.worldId) openWorld(lesson.worldId);
      else backToHome();
    };
    screen = (
      <Screen
        key={`${route.lessonId}-${route.run}`}
        lesson={lesson}
        save={save}
        onBack={backFromLesson}
        onYum={handleYum}
        onComplete={handleComplete}
        onNextLesson={handleNextLesson}
        onToggleMute={toggleMute}
        wasCompletedBefore={route.wasCompletedBefore}
      />
    );
  } else {
    screen = (
      <HomeScreen
        save={save}
        profile={{ name: active.name, avatar: active.avatar }}
        onOpenProfiles={openProfiles}
        onOpenSubject={openSubject}
        onQuickPlay={openQuickPlay}
        onOpenPetBook={openPetBook}
        onHatchEgg={handleHatchEgg}
        onToggleMute={toggleMute}
      />
    );
  }

  return (
    <>
      {screen}
    </>
  );
}
