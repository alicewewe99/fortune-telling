import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import {
  RAINBOW_CARDS,
  RAINBOW_COLORS,
  RainbowCard,
  RainbowColorKey,
} from '../data/rainbowCards';
import { HistoryEntry } from '../data/types';

interface Props {
  onToast: (msg: string) => void;
  onSaveHistory: (entry: Omit<HistoryEntry, 'id' | 'timestamp'>) => void;
}

export function RainbowCardPanel({ onToast, onSaveHistory }: Props) {
  const [filterColor, setFilterColor] = useState<'all' | RainbowColorKey>('all');
  const [drawn, setDrawn] = useState<{ card: RainbowCard; drawId: number } | null>(null);

  function drawCard(specificKey?: RainbowColorKey) {
    const target = specificKey ?? filterColor;
    const pool =
      target === 'all'
        ? RAINBOW_CARDS
        : RAINBOW_CARDS.filter((c) => c.colorKey === target);
    const picked = pool[Math.floor(Math.random() * pool.length)];
    setDrawn({ card: picked, drawId: Date.now() });
    onToast(`抽到【${picked.colorName}】彩虹指引卡（第 ${picked.id} 張）`);
    onSaveHistory({
      mode: 'rainbow',
      modeLabel: `彩虹指引卡（${picked.colorName}）`,
      title: picked.soulQuote,
      summary: picked.prescription,
      detail: picked.chakra,
    });
  }

  return (
    <div className="space-y-6">
      <section className="storybook-card p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h2 className="text-xl sm:text-2xl font-black text-cocoa font-serif">彩虹指引卡</h2>
          <span className="text-xs text-cocoa-light tabular-nums">
            共 {RAINBOW_CARDS.length} 張卡牌（七色 × 各 35 張）・每次擇一
          </span>
        </div>

        <p className="text-sm text-cocoa-light leading-relaxed mb-4">
          你可以從全部 245 張彩虹卡中隨機感應一張，也可以先選擇此刻最吸引你眼睛的脈輪顏色來抽取專屬祝福。
        </p>

        {/* Color Filter Bar */}
        <div className="flex flex-wrap gap-2 mb-5">
          <button
            type="button"
            onClick={() => setFilterColor('all')}
            className={`storybook-btn px-3.5 py-1.5 text-xs sm:text-sm ${
              filterColor === 'all' ? 'bg-cocoa text-cream' : 'bg-cream text-cocoa'
            }`}
          >
            全部七色（245）
          </button>
          {RAINBOW_COLORS.map((c) => {
            const active = filterColor === c.key;
            return (
              <button
                key={c.key}
                type="button"
                onClick={() => setFilterColor(c.key)}
                className="storybook-btn px-3.5 py-1.5 text-xs sm:text-sm inline-flex items-center gap-1.5"
                style={{
                  backgroundColor: active ? c.hex : '#FAF3E3',
                  color: active ? '#FFFBF0' : '#4A3222',
                }}
              >
                <span
                  className="inline-block w-2.5 h-2.5 rounded-full border border-white/80"
                  style={{ backgroundColor: active ? '#FFFBF0' : c.hex }}
                />
                {c.nameZh}
              </button>
            );
          })}
        </div>

        {/* Visual 7-color Rainbow Deck Bar */}
        <div className="grid grid-cols-7 gap-2 mb-5">
          {RAINBOW_COLORS.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => drawCard(c.key)}
              className="h-20 sm:h-24 rounded-xl border-2 border-cocoa transition-transform hover:-translate-y-1.5 cursor-pointer flex flex-col items-center justify-center shadow-sm"
              style={{ backgroundColor: c.hex }}
              title={`直接從${c.nameZh}（35張）抽一張`}
            >
              <span className="text-cream font-serif font-black text-sm sm:text-base">{c.nameZh[0]}</span>
              <span className="text-[10px] text-cream/85 mt-0.5 tabular-nums">35</span>
            </button>
          ))}
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={() => drawCard()}
            className="storybook-btn bg-forest text-cream px-8 py-3 text-base warm-glow inline-flex items-center gap-2"
          >
            {drawn ? <RefreshCw className="w-4 h-4" /> : null}
            {drawn
              ? '再抽一張彩虹指引卡'
              : filterColor === 'all'
                ? '從全部 245 張中隨機抽取'
                : `從${RAINBOW_COLORS.find((x) => x.key === filterColor)?.nameZh}牌組抽取`}
          </button>
        </div>
      </section>

      {drawn && (
        <section
          key={drawn.drawId}
          className="storybook-card p-6 sm:p-8 animate-slip-rise"
          style={{ backgroundColor: drawn.card.softBg }}
        >
          <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8 items-center">
            {/* Vibrant Color Card */}
            <div className="mx-auto w-full max-w-[240px] animate-card-reveal">
              <div
                className="rounded-2xl border-[3px] border-cocoa p-5 text-center flex flex-col items-center justify-between min-h-[280px] text-cream"
                style={{
                  backgroundColor: drawn.card.hex,
                  boxShadow: `inset 0 0 0 5px ${drawn.card.hex}, inset 0 0 0 7px rgba(255,255,255,0.45), 0 8px 0 #4A3222`,
                }}
              >
                <div className="text-xs tracking-widest opacity-90 tabular-nums">
                  NO. {drawn.card.id} / {RAINBOW_CARDS.length}
                </div>
                <p className="font-serif text-lg sm:text-xl font-black leading-relaxed my-4">
                  「{drawn.card.soulQuote}」
                </p>
                <div className="text-xs opacity-90 font-bold tracking-wide">
                  {drawn.card.colorName}
                </div>
              </div>
            </div>

            {/* Required Rainbow Card Sections */}
            <div className="space-y-5">
              <div className="pb-4 border-b-2 border-cocoa/15">
                <h4 className="text-xs font-bold mb-1" style={{ color: drawn.card.hex }}>
                  靈魂的一句話
                </h4>
                <h3 className="text-xl sm:text-2xl font-black font-serif text-cocoa leading-relaxed">
                  「{drawn.card.soulQuote}」
                </h3>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="text-sm font-black text-cocoa">顏色：</span>
                <span
                  className="inline-block w-4 h-4 rounded-full border-2 border-cocoa"
                  style={{ backgroundColor: drawn.card.hex }}
                />
                <span className="text-base font-bold text-cocoa">
                  {drawn.card.colorName}
                </span>
                <span aria-hidden="true" className="text-cocoa-light">·</span>
                <span className="text-sm text-cocoa-light">{drawn.card.chakra}</span>
              </div>

              <div className="bg-white/85 rounded-2xl p-4 border border-cocoa/20">
                <h4 className="text-sm font-black text-forest mb-1">指引</h4>
                <p className="text-sm sm:text-base text-cocoa leading-relaxed">
                  {drawn.card.guidance}
                </p>
              </div>

              <div className="bg-white/75 rounded-2xl p-4 border border-cocoa/20">
                <h4 className="text-sm font-black text-brick mb-1">心靈處方箋</h4>
                <p className="text-sm sm:text-base text-cocoa leading-relaxed">
                  {drawn.card.prescription}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
