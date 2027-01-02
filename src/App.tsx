import { useCallback, useEffect, useRef, useState } from 'react';
import { MATH_WORLDS, WORLDS, getLesson, getWorld } from './game/curriculum';
import { cleanPipVoice, type PipVoiceId } from './game/pip-voice';
import { setAudioMuted, setChosenVoice, setPipVoiceStyle, sfx } from './game/audio';
import { chooseActivePet, hatchPet } from './game/pets';
import type { PetId } from './game/pet-data';
import { setActiveLevel, type AgeLevel } from './game/levels';
import {
  addYummies,
  browserStorage,
  completeLesson,
  completedWorlds,
  isLessonCompleted,
  isWorldCompleted,
  nextLessonInWorldAfter,
  setMuted,
  setPipVoice,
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
import { feedScale, stageForWorlds, totalYummies } from './game/growth';
import type { LessonId, WorldId } from './game/types';
import {
  advanceDaily as advanceDailyState,
  dailyStreak,
  ensureDaily,
  getProfileDaily,
  loadDaily,
  saveDaily,
  todayKey,
  type DailyState,
} from './game/daily';
import {
  buyDecor as buyHomeDecor,
  buyOutfit as buyHomeOutfit,
  equipOutfit as equipHomeOutfit,
  getProfileHome,
  loadHome,
  markHomeNudge,
  placeDecor as placeHomeDecor,
  removeDecor as removeHomeDecor,
  saveHome,
  setActivePipOutfit,
  takeOffSlot as takeOffHomeSlot,
  wearOutfit as wearHomeOutfit,
  type DecorId,
  type HomeState,
  type OutfitId,
  type OutfitSlot,
  type SpotId,
} from './game/home';
import { LessonScreen } from './components/LessonScreen';
import { DailyScreen } from './components/DailyScreen';
import { HomeRoomScreen } from './components/HomeRoomScreen';
import { TeachPipScreen } from './components/TeachPipScreen';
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
import { WorldCelebration } from './components/WorldCelebration';

type Route =
  | { name: 'home' }
  | { name: 'subject'; subject: SubjectId }
  | { name: 'world'; worldId: WorldId }
  | { name: 'lesson'; lessonId: LessonId; run: number; wasCompletedBefore: boolean }
  | { name: 'quickplay' }
  | { name: 'daily' }
  | { name: 'home-room' }
  | { name: 'teach-pip' }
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
  const dailyRef = useRef<DailyState | null>(null);
  if (dailyRef.current === null) dailyRef.current = loadDaily(storageRef.current ?? null);
  const [daily, setDaily] = useState<DailyState>(dailyRef.current);
  const homeRef = useRef<HomeState | null>(null);
  if (homeRef.current === null) homeRef.current = loadHome(storageRef.current ?? null);
  const [home, setHome] = useState<HomeState>(homeRef.current);
  const [view, setView] = useState<'game' | 'profiles'>(() => (activeProfile(initialRef.current!) ? 'game' : 'profiles'));
  const [route, setRoute] = useState<Route>({ name: 'home' });
  const [celebration, setCelebration] = useState<{ worldId: WorldId } | null>(null);
  const runRef = useRef(0);

  const active = activeProfile(profiles);
  const save: SaveState | null = active ? active.save : null;
  // Round 40: the generators read the active kid's age level.
  setActiveLevel(active?.level ?? 'medium');
  // Round 38: Pip wears the active profile's outfit everywhere Mathling is drawn.
  setActivePipOutfit(active ? getProfileHome(home, active.id).wear : null);

  // Daily quests live under their own key, so old saves and profiles stay as they are.
  useEffect(() => {
    saveDaily(storageRef.current ?? null, daily);
  }, [daily]);

  // Pip's Home state also has its own key, so old saves stay as they are.
  useEffect(() => {
    saveHome(storageRef.current ?? null, home);
  }, [home]);

  // Every change to any profile is written straight to localStorage, so a reload keeps all progress.
  useEffect(() => {
    saveProfiles(storageRef.current ?? null, profiles);
    const activeSave = activeProfile(profiles)?.save;
    setAudioMuted(activeSave?.muted ?? false);
    setChosenVoice(activeSave?.voice ?? null);
    setPipVoiceStyle(cleanPipVoice(activeSave?.pipVoice));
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
  const openDaily = useCallback(() => {
    if (!active || !save) return;
    setDaily((prev) => ensureDaily(prev, active.id, save, Date.now(), active.level));
    setRoute({ name: 'daily' });
  }, [active, save]);
  const handleDailyCorrect = useCallback(() => {
    if (!active) return;
    setDaily((prev) => advanceDailyState(prev, active.id, Date.now()));
  }, [active]);
  const openPetBook = useCallback(() => setRoute({ name: 'petbook' }), []);
  const openPipHome = useCallback(() => setRoute({ name: 'home-room' }), []);
  const openTeachPip = useCallback(() => setRoute({ name: 'teach-pip' }), []);
  const backToHome = useCallback(() => setRoute({ name: 'home' }), []);

  const handleBuyHomeDecor = useCallback((id: DecorId) => {
    if (!active || !save) return;
    setHome((prev) => buyHomeDecor(prev, active.id, id, save));
  }, [active, save]);
  const handlePlaceHomeDecor = useCallback((itemId: DecorId, spotId: SpotId) => {
    if (!active) return;
    setHome((prev) => placeHomeDecor(prev, active.id, itemId, spotId));
  }, [active]);
  const handleRemoveHomeDecor = useCallback((spotId: SpotId) => {
    if (!active) return;
    setHome((prev) => removeHomeDecor(prev, active.id, spotId));
  }, [active]);
  const handleBuyHomeOutfit = useCallback((id: OutfitId) => {
    if (!active || !save) return;
    setHome((prev) => buyHomeOutfit(prev, active.id, id, save));
  }, [active, save]);
  const handleEquipHomeOutfit = useCallback((id: OutfitId | null) => {
    if (!active) return;
    setHome((prev) => equipHomeOutfit(prev, active.id, id));
  }, [active]);
  const handleWearHomeOutfit = useCallback((id: OutfitId) => {
    if (!active) return;
    setHome((prev) => wearHomeOutfit(prev, active.id, id));
  }, [active]);
  const handleTakeOffHomeSlot = useCallback((slot: OutfitSlot) => {
    if (!active) return;
    setHome((prev) => takeOffHomeSlot(prev, active.id, slot));
  }, [active]);
  const handleHomeNudge = useCallback(() => {
    if (!active) return;
    setHome((prev) => markHomeNudge(prev, active.id));
  }, [active]);

  const handleYum = useCallback((lessonId: LessonId) => {
    changeSave((prev) => addYummies(prev, lessonId, 1));
  }, [changeSave]);

  const handleComplete = useCallback((lessonId: LessonId) => {
    const current = save;
    if (!current) return;
    const lesson = getLesson(lessonId);
    const worldId = lesson.worldId;
    const wasDone = worldId ? isWorldCompleted(current, worldId) : true;
    changeSave((prev) => completeLesson(prev, lessonId));
    // The last lesson of a world opens the big world-finish celebration.
    if (worldId && !wasDone && isWorldCompleted(completeLesson(current, lessonId), worldId)) {
      setCelebration({ worldId });
    }
  }, [save, changeSave]);

  const handleWorldKeepGoing = useCallback(() => {
    if (!celebration || !save) return;
    const { worldId } = celebration;
    setCelebration(null);
    const subject = subjectOfWorld(worldId);
    const region = subject === 'reading' ? 'woods' : subject;
    const list = subject === 'math' ? MATH_WORLDS : WORLDS.filter((w) => w.region === region);
    const at = list.findIndex((w) => w.id === worldId);
    const order = at >= 0 ? [...list.slice(at + 1), ...list.slice(0, at)] : list;
    const next = order.find((w) => !isWorldCompleted(save, w.id));
    if (next) openWorld(next.id);
    else openSubject(subject);
  }, [celebration, save, openWorld, openSubject]);

  const handleWorldBackToTrail = useCallback(() => {
    if (!celebration) return;
    const subject = subjectOfWorld(celebration.worldId);
    setCelebration(null);
    openSubject(subject);
  }, [celebration, openSubject]);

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

  /** Save the Pip voice style a parent picked in the Pet Book. */
  const handleChoosePipVoice = useCallback((voice: PipVoiceId) => {
    setPipVoiceStyle(voice);
    changeSave((prev) => setPipVoice(prev, voice));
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

  const handleSetLevel = useCallback((id: string, level: AgeLevel) => {
    setProfiles((prev) => updateProfile(prev, id, { level }));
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
        onSetLevel={handleSetLevel}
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
        onChoosePipVoice={handleChoosePipVoice}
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
  } else if (route.name === 'teach-pip') {
    screen = (
      <TeachPipScreen
        key={`teach-pip-${active.id}`}
        save={save}
        profileId={active.id}
        level={active.level}
        onBack={backToHome}
        onToggleMute={toggleMute}
      />
    );
  } else if (route.name === 'home-room') {
    screen = (
      <HomeRoomScreen
        key={`home-room-${active.id}`}
        save={save}
        profileName={active.name}
        home={getProfileHome(home, active.id)}
        onBack={backToHome}
        onBuyDecor={handleBuyHomeDecor}
        onPlaceDecor={handlePlaceHomeDecor}
        onRemoveDecor={handleRemoveHomeDecor}
        onBuyOutfit={handleBuyHomeOutfit}
        onEquipOutfit={handleEquipHomeOutfit}
        onWearOutfit={handleWearHomeOutfit}
        onTakeOffSlot={handleTakeOffHomeSlot}
        onNudgeDone={handleHomeNudge}
        onToggleMute={toggleMute}
      />
    );
  } else if (route.name === 'daily') {
    const profileDaily = getProfileDaily(daily, active.id);
    const day = profileDaily.current && profileDaily.current.date === todayKey(Date.now()) ? profileDaily.current : null;
    if (day) {
      const worldsDone = completedWorlds(save);
      screen = (
        <DailyScreen
          key={`daily-${active.id}-${day.date}`}
          save={save}
          profileName={active.name}
          day={day}
          stickers={profileDaily.stickers}
          stage={stageForWorlds(worldsDone)}
          feed={feedScale(totalYummies(save.lessons))}
          onCorrect={handleDailyCorrect}
          onExit={backToHome}
          onToggleMute={toggleMute}
        />
      );
    } else {
      screen = (
        <HomeScreen
          save={save}
          profile={{ name: active.name, avatar: active.avatar }}
          dailyDone={false}
          dailyStreak={dailyStreak(profileDaily.stickers, Date.now())}
          level={active.level}
          onOpenDaily={openDaily}
          onOpenProfiles={openProfiles}
          onOpenSubject={openSubject}
          onQuickPlay={openQuickPlay}
          onOpenPetBook={openPetBook}
          onOpenPipHome={openPipHome}
          onOpenTeachPip={openTeachPip}
          onHatchEgg={handleHatchEgg}
          onToggleMute={toggleMute}
        />
      );
    }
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
        level={active.level}
        onBack={backFromLesson}
        onYum={handleYum}
        onComplete={handleComplete}
        onNextLesson={handleNextLesson}
        onToggleMute={toggleMute}
        wasCompletedBefore={route.wasCompletedBefore}
      />
    );
  } else {
    const profileDaily = getProfileDaily(daily, active.id);
    const today = todayKey(Date.now());
    const dailyDone = profileDaily.current?.date === today && profileDaily.current.done === true;
    screen = (
      <HomeScreen
        save={save}
        profile={{ name: active.name, avatar: active.avatar }}
        dailyDone={dailyDone}
        dailyStreak={dailyStreak(profileDaily.stickers, Date.now())}
        level={active.level}
        onOpenDaily={openDaily}
        onOpenProfiles={openProfiles}
        onOpenSubject={openSubject}
        onQuickPlay={openQuickPlay}
        onOpenPetBook={openPetBook}
        onOpenPipHome={openPipHome}
        onOpenTeachPip={openTeachPip}
        onHatchEgg={handleHatchEgg}
        onToggleMute={toggleMute}
      />
    );
  }

  return (
    <>
      {screen}
      {celebration && save && (
        <WorldCelebration
          world={getWorld(celebration.worldId)}
          save={save}
          onKeepGoing={handleWorldKeepGoing}
          onBackToTrail={handleWorldBackToTrail}
        />
      )}
    </>
  );
}
