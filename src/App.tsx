import { useCallback, useEffect, useRef, useState } from 'react';
import { LESSONS, getLesson } from './game/curriculum';
import { setAudioMuted } from './game/audio';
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

type Route =
  | { name: 'map' }
  | { name: 'world'; worldId: WorldId }
  | { name: 'lesson'; lessonId: LessonId; run: number; wasCompletedBefore: boolean }
  | { name: 'quickplay' };

export default function App() {
  const storageRef = useRef<StorageLike | null | undefined>(undefined);
  if (storageRef.current === undefined) storageRef.current = browserStorage();

  const [save, setSave] = useState<SaveState>(() => loadSave(storageRef.current ?? null));
  const [route, setRoute] = useState<Route>({ name: 'map' });
  const runRef = useRef(0);

  // Every save change is written straight to localStorage, so a reload keeps all progress.
  useEffect(() => {
    saveGame(storageRef.current ?? null, save);
    setAudioMuted(save.muted);
  }, [save]);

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

  if (route.name === 'map') {
    return <MapScreen save={save} onOpenWorld={openWorld} onQuickPlay={openQuickPlay} onToggleMute={toggleMute} />;
  }

  if (route.name === 'world') {
    return (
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
  }

  if (route.name === 'quickplay') {
    return (
      <QuickPlayScreen
        key="quickplay"
        save={save}
        onYum={handleYum}
        onExit={backToMap}
        onToggleMute={toggleMute}
      />
    );
  }

  const lesson = getLesson(route.lessonId);
  const hasNext = LESSONS.some((l) => !isLessonCompleted(save, l.id));

  return (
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
}
