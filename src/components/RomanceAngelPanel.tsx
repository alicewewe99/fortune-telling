import { useState } from 'react';
import { Heart, RefreshCw } from 'lucide-react';
import { ROMANCE_ANGEL_CARDS, RomanceAngelCard } from '../data/romanceAngels';
import { HistoryEntry } from '../data/types';

interface Props {
  onToast: (msg: string) => void;
  onSaveHistory: (entry: Omit<HistoryEntry, 'id' | 'timestamp'>) => void;
}

function AngelWingsSvg({ color }: { color: string }) {
  return (
    <svg width="92" height="62" viewBox="0 0 110 72" fill="none" aria-hidden="true">
      {/* Left wing */}
      <path
        d="M52 38 C38 14, 14 10, 8 24 C16 26, 20 30, 14 36 C24 36, 28 40, 24 46 C34 45, 42 44, 52 42 Z"
        fill="#FFFBF0"
        stroke={color}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Right wing */}
      <path
        d="M58 38 C72 14, 96 10, 102 24 C94 26, 90 30, 96 36 C86 36, 82 40, 86 46 C76 45, 68 44, 58 42 Z"
        fill="#FFFBF0"
        stroke={color}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Center heart */}
      <path
        d="M55 52 C42 42, 38 28, 47 23 C51 21, 54 24, 55 27 C56 24, 59 21, 63 23 C72 28, 68 42, 55 52 Z"
        fill={color}
        stroke="#4A3222"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Small halo */}
      <ellipse cx="55" cy="12" rx="11" ry="3.5" stroke="#D4A339" strokeWidth="2.2" />
    </svg>
  );
}

export function RomanceAngelPanel({ onToast, onSaveHistory }: Props) {
  const [question, setQuestion] = useState('');
  const [drawn, setDrawn] = useState<{ card: RomanceAngelCard; drawId: number } | null>(null);

  function handleDraw() {
    const idx = Math.floor(Math.random() * ROMANCE_ANGEL_CARDS.length);
    const card = ROMANCE_ANGEL_CARDS[idx];
    setDrawn({ card, drawId: Date.now() });
    onToast(`浪漫天使為你帶來【${card.titleZh}】`);
    onSaveHistory({
      mode: 'romance',
      modeLabel: '浪漫天使指引卡（44張）',
      title: card.titleZh,
      summary: card.guidance,
      detail: question.trim() ? `心中所問：${question.trim()}` : undefined,
    });
  }

  return (
    <div className="space-y-6">
      <section className="storybook-card p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h2 className="text-xl sm:text-2xl font-black text-brick font-serif">浪漫天使指引卡</h2>
          <span className="text-xs text-cocoa-light tabular-nums">
            共 {ROMANCE_ANGEL_CARDS.length} 張中文卡牌・每次隨機擇一
          </span>
        </div>

        <p className="text-sm text-cocoa-light leading-relaxed mb-4">
          把雙手輕輕放在胸口，想著你此刻最在乎的感情、關係或對愛情的祝福，讓浪漫天使送給你今天最溫柔的感情提醒。
        </p>

        <div className="mb-5">
          <label className="block text-xs font-bold text-cocoa mb-1">想請問天使的感情問題（選填）</label>
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="例如：今天的感情運勢有什麼提醒呢？"
            className="storybook-input w-full px-4 py-2.5 text-sm"
          />
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={handleDraw}
            className="storybook-btn bg-rose-dust text-white px-8 py-3 text-base inline-flex items-center gap-2 warm-glow"
          >
            {drawn ? <RefreshCw className="w-4 h-4" /> : <Heart className="w-4 h-4" />}
            {drawn ? '再抽一張浪漫天使卡' : '抽取浪漫天使指引卡'}
          </button>
        </div>
      </section>

      {drawn && (
        <section
          key={drawn.drawId}
          className="storybook-card p-6 sm:p-8 animate-slip-rise"
          style={{
            background: 'linear-gradient(145deg, #FFFBF0 0%, #FDF0F3 100%)',
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8 items-center">
            {/* Romantic Card Frame */}
            <div className="mx-auto w-full max-w-[240px] animate-card-reveal">
              <div
                className="rounded-2xl border-[3px] border-cocoa p-3 shadow-lg bg-white"
                style={{
                  boxShadow: `inset 0 0 0 5px #FFFBF0, inset 0 0 0 7px ${drawn.card.accent}, 0 8px 0 #4A3222`,
                }}
              >
                <div
                  className="rounded-xl px-4 py-8 text-center flex flex-col items-center justify-between min-h-[290px]"
                  style={{ backgroundColor: '#FDF4F6' }}
                >
                  <div className="text-xs font-serif tracking-widest text-cocoa-light tabular-nums">
                    第 {drawn.card.id} / {ROMANCE_ANGEL_CARDS.length} 張
                  </div>

                  <div className="my-3">
                    <AngelWingsSvg color={drawn.card.accent} />
                  </div>

                  <div>
                    <div
                      className="text-2xl font-black font-serif leading-snug"
                      style={{ color: '#4A3222' }}
                    >
                      {drawn.card.titleZh}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Required Sections */}
            <div className="space-y-5">
              <div className="pb-4 border-b-2 border-rose-dust/30">
                <h4 className="text-xs font-bold text-brick mb-1">抽取牌卡</h4>
                <h3 className="text-2xl sm:text-3xl font-black font-serif text-cocoa">
                  {drawn.card.titleZh}
                </h3>
              </div>

              <div className="bg-white/85 rounded-2xl p-4 border border-rose-dust/45">
                <h4 className="text-sm font-black text-brick mb-1">指引</h4>
                <p className="text-base font-serif font-bold text-cocoa leading-relaxed">
                  {drawn.card.guidance}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-black text-forest mb-1.5">
                  詳細解讀：今天的感情運勢提醒
                </h4>
                <p className="text-sm sm:text-base text-cocoa leading-relaxed">
                  {drawn.card.detail}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
