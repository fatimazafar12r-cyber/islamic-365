"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { LoadingScreen } from "@/components/LoadingScreen";
import { MainMenu } from "@/components/MainMenu";
import { LevelSelect } from "@/components/LevelSelect";
import { ProgressPanel } from "@/components/ProgressPanel";
import { QuizPlayer, levelToItems } from "@/components/QuizPlayer";
import {
  StoryList,
  StoryReader,
  storyToItems,
} from "@/components/StoriesView";
import { getLevels, modeMeta, type Level, type ModeId } from "@/content/quiz";
import { stories, getStory, type Story } from "@/content/stories";
import { useGame } from "@/lib/useGame";
import type { ProgressPayload } from "@/lib/types";

type View =
  | { name: "loading" }
  | { name: "menu" }
  | { name: "progress" }
  | { name: "levels"; mode: "quiz" | "truefalse" | "quran" }
  | { name: "play"; mode: "quiz" | "truefalse" | "quran"; levelId: string }
  | { name: "storyList" }
  | { name: "story"; storyId: string }
  | { name: "storyQuiz"; storyId: string };

type QuizMode = "quiz" | "truefalse" | "quran";

export default function Islamic365Page() {
  const [view, setView] = useState<View>({ name: "loading" });
  const [levelKey, setLevelKey] = useState(0);
  const {
    ready,
    progress,
    submitLevel,
    submitStory,
    saveChapters,
    levelsFor,
    storyState,
    fallbackProgress,
  } = useGame();

  useEffect(() => {
    document.title = "ISLAMIC 365 — Learn Islam, One Day at a Time";
  }, []);

  const data: ProgressPayload = progress ?? fallbackProgress;

  const openMenu = useCallback(() => setView({ name: "menu" }), []);

  const selectMode = useCallback((mode: ModeId) => {
    if (mode === "stories") {
      setView({ name: "storyList" });
      return;
    }
    setView({ name: "levels", mode });
  }, []);

  const currentLevel = useMemo(() => {
    if (view.name !== "play") return undefined;
    return getLevels(view.mode).find((level) => level.id === view.levelId);
  }, [view]);

  const nextLevel = useMemo(() => {
    if (!currentLevel || view.name !== "play") return undefined;
    const all = getLevels(view.mode);
    const index = all.findIndex((level) => level.id === currentLevel.id);
    return index >= 0 ? all[index + 1] : undefined;
  }, [currentLevel, view]);

  const currentStory = useMemo(() => {
    if (view.name !== "story" && view.name !== "storyQuiz") return undefined;
    return getStory(view.storyId);
  }, [view]);

  if (view.name === "loading" || !ready) {
    return <LoadingScreen onFinish={openMenu} />;
  }

  return (
    <main className="geo-bg min-h-screen w-full">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col">
        {view.name === "menu" ? (
          <MainMenu
            progress={data}
            onSelectMode={selectMode}
            onOpenProgress={() => setView({ name: "progress" })}
          />
        ) : null}

        {view.name === "progress" ? (
          <ProgressPanel progress={data} onBack={openMenu} />
        ) : null}

        {view.name === "levels" ? (
          <LevelSelect
            mode={view.mode}
            levels={getLevels(view.mode)}
            states={levelsFor(view.mode)}
            onBack={openMenu}
            onStart={(level: Level) => {
              setLevelKey((key) => key + 1);
              setView({
                name: "play",
                mode: view.mode,
                levelId: level.id,
              });
            }}
          />
        ) : null}

        {view.name === "play" && currentLevel ? (
          <QuizPlayer
            key={`level-${levelKey}`}
            eyebrow={`${modeMeta[view.mode].title} · Level ${currentLevel.order}`}
            title={currentLevel.title}
            items={levelToItems(currentLevel)}
            cards={currentLevel.cards}
            onExit={() => setView({ name: "levels", mode: view.mode })}
            onComplete={(correct, total) => {
              void submitLevel(view.mode, currentLevel.id, correct, total);
            }}
            onNext={
              nextLevel
                ? () => {
                    setLevelKey((key) => key + 1);
                    setView({
                      name: "play",
                      mode: view.mode,
                      levelId: nextLevel.id,
                    });
                  }
                : undefined
            }
            nextLabel={
              nextLevel ? `Next level: ${nextLevel.title}` : undefined
            }
          />
        ) : null}

        {view.name === "storyList" ? (
          <StoryList
            stories={stories}
            states={data.stories}
            onBack={openMenu}
            onOpen={(story: Story) => setView({ name: "story", storyId: story.id })}
          />
        ) : null}

        {view.name === "story" && currentStory ? (
          <StoryReader
            key={`story-${currentStory.id}`}
            story={currentStory}
            initialState={storyState(currentStory.id)}
            onExit={() => setView({ name: "storyList" })}
            onChapterRead={(chaptersRead) => {
              void saveChapters(currentStory.id, chaptersRead);
            }}
            onStartQuiz={() => setView({ name: "storyQuiz", storyId: currentStory.id })}
          />
        ) : null}

        {view.name === "storyQuiz" && currentStory ? (
          <QuizPlayer
            key={`story-quiz-${currentStory.id}`}
            eyebrow={`Prophets Stories · ${currentStory.prophet} ${currentStory.honorific}`}
            title={`${currentStory.prophet} ${currentStory.honorific} — Story Quiz`}
            items={storyToItems(currentStory)}
            onExit={() => setView({ name: "story", storyId: currentStory.id })}
            onComplete={(correct, total) => {
              const state = storyState(currentStory.id);
              void submitStory(
                currentStory.id,
                correct,
                total,
                state?.chaptersRead ?? currentStory.chapters.length,
              );
            }}
            onNext={() => setView({ name: "storyList" })}
            nextLabel="Back to the stories"
          />
        ) : null}

        <footer className="mt-auto px-4 pb-6 pt-2 text-center">
          <p className="text-[11px] leading-relaxed text-cream/40">
            ISLAMIC 365 · Learn Islam, One Day at a Time · References verified
            against the standard 604-page Madani Mushaf
          </p>
        </footer>
      </div>
    </main>
  );
}
