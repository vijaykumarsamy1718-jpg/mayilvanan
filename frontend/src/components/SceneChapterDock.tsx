import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { SCENE_CHAPTERS, type Language } from '../data/bilingualCopy';

interface SceneChapterDockProps {
  lang: Language;
  activeSceneIndex: number;
  onJumpToScene: (sectionId: string) => void;
}

export const SceneChapterDock: React.FC<SceneChapterDockProps> = ({
  lang,
  activeSceneIndex,
  onJumpToScene,
}) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[92vw] hidden sm:flex flex-col items-center"
      aria-label="3D Camera Scene Navigation"
    >
      <button
        type="button"
        onClick={() => setCollapsed((prev) => !prev)}
        className="mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-medium text-[#CBD5E1] hover:text-white bg-[#0B0D18]/95 border border-white/12 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        {collapsed ? (
          <>
            <ChevronUp className="w-3.5 h-3.5 text-[#FB923C]" aria-hidden="true" />
            <span>{lang === 'ta' ? '3D காட்சி வழிகாட்டி' : '3D Camera Scenes'}</span>
          </>
        ) : (
          <>
            <ChevronDown className="w-3.5 h-3.5 text-[#FB923C]" aria-hidden="true" />
            <span>{lang === 'ta' ? 'மறை' : 'Hide Scenes'}</span>
          </>
        )}
      </button>

      {!collapsed && (
        <div className="flex items-center gap-1 p-1.5 rounded-xl bg-[#0B0D18]/94 border border-white/14 shadow-2xl">
          {SCENE_CHAPTERS.map((chapter, idx) => {
            const active = activeSceneIndex === idx;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onJumpToScene(chapter.sectionId)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                  active
                    ? 'bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white'
                    : 'text-[#9BA3B8] hover:text-white'
                }`}
              >
                <span className="font-mono tabular-nums text-[11px] opacity-85">
                  {chapter.number}
                </span>
                <span>{chapter.label[lang]}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
