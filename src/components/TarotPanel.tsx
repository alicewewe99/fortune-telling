import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { TAROT_CARDS, TarotCard, TarotSuit } from '../data/tarot';
import { HistoryEntry } from '../data/types';

interface Props {
  onToast: (msg: string) => void;
  onSaveHistory: (entry: Omit<HistoryEntry, 'id' | 'timestamp'>) => void;
}

function SuitEmblem({ suit, color }: { suit: TarotSuit; color: string }) {
  if (suit === 'wands') {
    return (
      <svg width="56" height="56" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M18 52 L44 12" stroke={color} strokeWidth="5" strokeLinecap="round" />
        <path d="M36 22 C44 18, 48 24, 42 29" stroke="#3A5A40" strokeWidth="3" strokeLinecap="round" fill="#588157" fillOpacity="0.35" />
        <path d="M29 33 C21 29, 17 35, 23 40" stroke="#3A5A40" strokeWidth="3" strokeLinecap="round" fill="#588157" fillOpacity="0.35" />
        <circle cx="46" cy="10" r="4" fill="#E9C46A" stroke="#4A3222" strokeWidth="2" />
      </svg>
    );
  }
  if (suit === 'cups') {
    return (
      <svg width="56" height="56" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M18 16 H46 V28 C46 37 39 42 32 42 C25 42 18 37 18 28 Z" fill="#E9C46A" fillOpacity="0.45" stroke={color} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M32 42 V52 M22 52 H42" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M22 24 H42" stroke={color} strokeWidth="2" strokeDasharray="3 3" />
      </svg>
    );
  }
  if (suit === 'swords') {
    return (
      <svg width="56" height="56" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M32 8 L37 18 V40 H27 V18 Z" fill="#FAF3E3" stroke={color} strokeWidth="3" strokeLinejoin="round" />
        <path d="M18 40 H46" stroke="#4A3222" strokeWidth="4" strokeLinecap="round" />
        <path d="M32 40 V54" stroke="#4A3222" strokeWidth="4" strokeLinecap="round" />
        <circle cx="32" cy="55" r="3" fill="#E9C46A" stroke="#4A3222" strokeWidth="2" />
      </svg>
    );
  }
  if (suit === 'pentacles') {
    return (
      <svg width="56" height="56" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="22" fill="#E9C46A" fillOpacity="0.42" stroke={color} strokeWidth="3.5" />
        <polygon
          points="32,14 37,27 50,27 40,35 44,48 32,40 20,48 24,35 14,27 27,27"
          fill="#FFFBF0"
          stroke="#4A3222"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  // Major arcana sun/moon/star emblem
  return (
    <svg width="60" height="60" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="23" fill="#E9C46A" fillOpacity="0.28" stroke={color} strokeWidth="2.5" strokeDasharray="4 3" />
      <polygon
        points="32,10 36.5,24 51,24 39.2,32.5 43.8,46.5 32,38 20.2,46.5 24.8,32.5 13,24 27.5,24"
        fill="#E9C46A"
        stroke="#4A3222"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="30" r="4.5" fill="#FFFBF0" stroke="#4A3222" strokeWidth="2" />
    </svg>
  );
}

export function TarotPanel({ onToast, onSaveHistory }: Props) {
  const [question, setQuestion] = useState('');
  const [includeReversed, setIncludeReversed] = useState(true);
  const [drawn, setDrawn] = useState<{ card: TarotCard; reversed: boolean; drawId: number } | null>(null);
  const [deckPickIndex, setDeckPickIndex] = useState<number | null>(null);

  function drawCard(pickIdx?: number) {
    const idx = Math.floor(Math.random() * TAROT_CARDS.length);
    const card = TAROT_CARDS[idx];
    const reversed = includeReversed ? Math.random() > 0.5 : false;
    const meaning = reversed ? card.reversed : card.upright;
    setDeckPickIndex(pickIdx ?? null);
    setDrawn({ card, reversed, drawId: Date.now() });
    const dirLabel = reversed ? '逆位' : '正位';
    onToast(`抽到【${card.nameZh}（${dirLabel}）】`);
    onSaveHistory({
      mode: 'tarot',
      modeLabel: `塔羅牌（78張）・${dirLabel}`,
      title: `${card.numeral}・${card.nameZh}`,
      summary: `今日能量主軸：${meaning.axis}`,
      detail: question.trim() ? `問題：${question.trim()}` : card.nameEn,
    });
  }

  const meaning = drawn ? (drawn.reversed ? drawn.card.reversed : drawn.card.upright) : null;

  return (
    <div className="space-y-6">
      <section className="storybook-card p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h2 className="text-xl sm:text-2xl font-black text-cocoa font-serif">塔羅牌占卜</h2>
          <span className="text-xs text-cocoa-light tabular-nums">
            共 {TAROT_CARDS.length} 張牌組（22 大牌＋56 小牌）・每次擇一
          </span>
        </div>

        <p className="text-sm text-cocoa-light leading-relaxed mb-4">
          閉上眼睛默念今天最想了解的主題，再憑直覺從下方牌陣選一張，或直接隨機抽牌。
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3 items-end mb-5">
          <div>
            <label className="block text-xs font-bold text-cocoa mb-1">心中想詢問的焦點（選填）</label>
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="例如：今天的整體能量與感情提醒是什麼？"
              className="storybook-input w-full px-4 py-2.5 text-sm"
            />
          </div>
          <label className="inline-flex items-center gap-2 text-sm font-bold text-cocoa pb-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={includeReversed}
              onChange={(e) => setIncludeReversed(e.target.checked)}
              className="w-4 h-4 accent-brick"
            />
            包含正逆位
          </label>
        </div>

        {/* Intuitive 5-card fan to pick from */}
        <div className="flex justify-center items-center gap-2 sm:gap-3 py-3 mb-4 flex-wrap">
          {[0, 1, 2, 3, 4].map((slot) => {
            const picked = deckPickIndex === slot && drawn;
            return (
              <button
                key={slot}
                type="button"
                onClick={() => drawCard(slot)}
                className={`w-16 h-24 sm:w-20 sm:h-28 rounded-xl border-2 border-cocoa transition-transform duration-200 cursor-pointer flex items-center justify-center shadow-md ${
                  picked
                    ? 'bg-gold -translate-y-2'
                    : 'bg-forest hover:-translate-y-2'
                }`}
                style={
                  picked
                    ? undefined
                    : {
                        backgroundImage:
                          'radial-gradient(circle at center, rgba(233,196,106,0.35) 18%, transparent 19%), repeating-linear-gradient(45deg, rgba(255,251,240,0.08) 0 6px, transparent 6px 12px)',
                      }
                }
                aria-label={`抽取第 ${slot + 1} 張塔羅牌`}
              >
                <span className="text-gold font-serif text-lg font-black">
                  {picked ? '✦' : '✧'}
                </span>
              </button>
            );
          })}
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={() => drawCard()}
            className="storybook-btn bg-brick text-cream px-8 py-3 text-base warm-glow inline-flex items-center gap-2"
          >
            {drawn ? <RefreshCw className="w-4 h-4" /> : null}
            {drawn ? '重新隨機抽一張' : '隨機抽取一張塔羅牌'}
          </button>
        </div>
      </section>

      {drawn && meaning && (
        <section
          key={drawn.drawId}
          className="storybook-card p-6 sm:p-8 animate-slip-rise"
        >
          <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8 items-start">
            {/* Tarot Visual Card */}
            <div className="mx-auto w-full max-w-[240px] animate-card-reveal">
              <div
                className="rounded-2xl border-[3px] border-cocoa bg-[#FFF8E8] p-3 shadow-lg"
                style={{
                  boxShadow: 'inset 0 0 0 5px #FFF8E8, inset 0 0 0 7px rgba(74,50,34,0.22), 0 8px 0 #4A3222',
                }}
              >
                <div className="border-2 border-cocoa/35 rounded-xl px-4 py-6 text-center flex flex-col items-center justify-between min-h-[300px]">
                  <div className="text-xs font-serif font-bold tracking-widest text-cocoa-light">
                    {drawn.card.suitZh} · {drawn.card.numeral}
                  </div>
                  <div className={`my-4 transition-transform ${drawn.reversed ? 'rotate-180' : ''}`}>
                    <SuitEmblem suit={drawn.card.suit} color={drawn.card.accent} />
                  </div>
                  <div>
                    <div className="text-2xl font-black font-serif text-cocoa">
                      {drawn.card.nameZh}
                    </div>
                    <div className="text-xs text-cocoa-light tracking-wide mt-0.5">
                      {drawn.card.nameEn}
                    </div>
                    <div className="mt-2 text-xs font-bold text-brick">
                      {drawn.reversed ? '逆位 Reversed' : '正位 Upright'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Required Tarot Sections */}
            <div className="space-y-5">
              <div className="pb-4 border-b-2 border-cocoa/15">
                <p className="text-xs font-bold text-brick mb-1">今日能量主軸</p>
                <h3 className="text-2xl sm:text-3xl font-black text-cocoa font-serif">
                  {meaning.axis}
                </h3>
              </div>

              <div>
                <h4 className="text-sm font-black text-forest mb-1">抽取牌卡</h4>
                <p className="text-base font-bold text-cocoa">
                  {drawn.card.suitZh} — {drawn.card.nameZh}（{drawn.card.nameEn}）·{' '}
                  <span className="text-brick">{drawn.reversed ? '逆位' : '正位'}</span>
                </p>
              </div>

              <div className="bg-parchment/55 rounded-2xl p-4 border border-cocoa/25">
                <h4 className="text-sm font-black text-forest mb-1">核心意義</h4>
                <p className="text-sm sm:text-base text-cocoa leading-relaxed">{meaning.core}</p>
              </div>

              <div>
                <h4 className="text-sm font-black text-forest mb-1">運勢分析</h4>
                <p className="text-sm sm:text-base text-cocoa leading-relaxed">{meaning.analysis}</p>
              </div>

              <div className="bg-rose-soft rounded-2xl p-4 border border-rose-dust/50">
                <h4 className="text-sm font-black text-brick mb-1">在感情上，這代表</h4>
                <p className="text-sm sm:text-base text-cocoa leading-relaxed">{meaning.love}</p>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
