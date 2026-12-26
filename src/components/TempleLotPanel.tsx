import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { JiaziLot, SIXTY_JIAZI_LOTS } from '../data/sixtyJiazi';
import { HistoryEntry } from '../data/types';

interface Props {
  onToast: (msg: string) => void;
  onSaveHistory: (entry: Omit<HistoryEntry, 'id' | 'timestamp'>) => void;
}

function BambooTubeSvg({ shaking }: { shaking: boolean }) {
  return (
    <svg
      width="120"
      height="150"
      viewBox="0 0 120 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`mx-auto ${shaking ? 'animate-tube-shake' : ''}`}
      aria-hidden="true"
    >
      {/* Sticks poking out */}
      <g>
        <rect x="36" y="18" width="6" height="58" rx="3" fill="#E9C46A" stroke="#4A3222" strokeWidth="2" transform="rotate(-12 36 18)" />
        <rect x="48" y="12" width="6" height="62" rx="3" fill="#D4A339" stroke="#4A3222" strokeWidth="2" transform="rotate(-5 48 12)" />
        <rect x="60" y="10" width="7" height="64" rx="3" fill="#F2D28B" stroke="#4A3222" strokeWidth="2" />
        <rect x="72" y="14" width="6" height="60" rx="3" fill="#D4A339" stroke="#4A3222" strokeWidth="2" transform="rotate(6 72 14)" />
        <rect x="82" y="20" width="6" height="54" rx="3" fill="#C8553D" stroke="#4A3222" strokeWidth="2" transform="rotate(14 82 20)" />
        <rect x="61.5" y="14" width="4" height="12" rx="1" fill="#A93226" />
      </g>
      {/* Tube body */}
      <path
        d="M28 56 C28 50, 92 50, 92 56 L86 132 C86 138, 34 138, 34 132 Z"
        fill="#A93226"
        stroke="#4A3222"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Gold decorative bands */}
      <path d="M30 72 C46 77, 74 77, 90 72" stroke="#E9C46A" strokeWidth="4" strokeLinecap="round" />
      <path d="M34 118 C48 122, 72 122, 86 118" stroke="#E9C46A" strokeWidth="4" strokeLinecap="round" />
      {/* Rim */}
      <ellipse cx="60" cy="56" rx="32" ry="8" fill="#7B241C" stroke="#4A3222" strokeWidth="3" />
      {/* Center diamond emblem */}
      <rect
        x="48"
        y="84"
        width="24"
        height="24"
        rx="2"
        transform="rotate(45 60 96)"
        fill="#F6EAD1"
        stroke="#E9C46A"
        strokeWidth="2.5"
      />
      <text
        x="60"
        y="101"
        textAnchor="middle"
        fill="#9E2A2B"
        fontSize="14"
        fontWeight="900"
        fontFamily="Noto Serif TC, serif"
      >
        籤
      </text>
    </svg>
  );
}

function MoonBlocks({ result }: { result: 'sheng' | 'xiao' | 'yin' }) {
  const leftFlat = result === 'sheng' || result === 'xiao';
  const rightFlat = result === 'xiao' || result === 'yin';
  const label =
    result === 'sheng'
      ? '聖筊（一平一凸・允籤）'
      : result === 'xiao'
        ? '笑筊（兩平・寬心微笑）'
        : '陰筊（兩凸・再靜心請示）';

  return (
    <div className="inline-flex flex-col items-center gap-2">
      <div className="flex items-center gap-4">
        <div
          className="animate-block-toss w-14 h-7 rounded-t-full border-2 border-cocoa shadow-sm"
          style={{
            backgroundColor: leftFlat ? '#F2D6B3' : '#A93226',
            transform: leftFlat ? 'rotate(-10deg)' : 'rotate(170deg)',
          }}
          title={leftFlat ? '平面朝上' : '凸面朝上'}
        />
        <div
          className="animate-block-toss w-14 h-7 rounded-t-full border-2 border-cocoa shadow-sm"
          style={{
            backgroundColor: rightFlat ? '#F2D6B3' : '#A93226',
            transform: rightFlat ? 'rotate(12deg)' : 'rotate(192deg)',
          }}
          title={rightFlat ? '平面朝上' : '凸面朝上'}
        />
      </div>
      <span className="text-xs font-bold text-vermilion">{label}</span>
    </div>
  );
}

export function TempleLotPanel({ onToast, onSaveHistory }: Props) {
  const [question, setQuestion] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const [lot, setLot] = useState<JiaziLot | null>(null);
  const [jiaobei, setJiaobei] = useState<'sheng' | 'xiao' | 'yin' | null>(null);

  function drawLot() {
    if (isShaking) return;
    setIsShaking(true);
    setJiaobei(null);
    setTimeout(() => {
      const idx = Math.floor(Math.random() * SIXTY_JIAZI_LOTS.length);
      const picked = SIXTY_JIAZI_LOTS[idx];
      setLot(picked);
      setIsShaking(false);
      onToast(`恭請得 ${picked.chineseNum}（${picked.ganzhi}）`);
      onSaveHistory({
        mode: 'jiazi',
        modeLabel: '東港鎮海宮・六十甲子靈籤',
        title: `${picked.chineseNum} ${picked.ganzhi}（${picked.fortune}）`,
        summary: picked.direction,
        detail: `${picked.poem.slice(0, 2).join('，')}${question.trim() ? `・祈問：${question.trim()}` : ''}`,
      });
    }, 950);
  }

  function tossJiaobei() {
    const r = Math.random();
    const res: 'sheng' | 'xiao' | 'yin' = r < 0.65 ? 'sheng' : r < 0.85 ? 'xiao' : 'yin';
    setJiaobei(res);
  }

  return (
    <div className="space-y-6">
      {/* Altar & Drawing Area */}
      <section className="storybook-card p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h2 className="text-xl sm:text-2xl font-black text-vermilion font-serif">
            東港鎮海宮・六十甲子靈籤
          </h2>
          <span className="text-xs text-cocoa-light">六十首傳統靈籤・隨機擇一</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_220px] gap-6 items-center">
          <div className="space-y-4">
            <p className="text-sm text-cocoa-light leading-relaxed">
              誠心默念姓名、想祈問的事情，輕輕點擊下方「搖籤求籤」。六十甲子靈籤將以傳統直式宣紙籤詩為你呈現指引方向、籤詩內容、語譯與情感指引。
            </p>
            <div>
              <label className="block text-xs font-bold text-cocoa mb-1">心中想請示的事（選填）</label>
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="例如：近期感情或工作的方向如何？"
                className="storybook-input w-full px-4 py-2.5 text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={drawLot}
                disabled={isShaking}
                className="storybook-btn bg-vermilion text-cream px-7 py-3 text-base inline-flex items-center gap-2"
              >
                {lot && !isShaking ? <RefreshCw className="w-4 h-4" /> : null}
                {isShaking ? '虔誠搖籤中…' : lot ? '重新求籤' : '搖籤求籤'}
              </button>

              {lot && !isShaking && (
                <button
                  type="button"
                  onClick={tossJiaobei}
                  className="storybook-btn bg-gold text-cocoa px-5 py-3 text-sm"
                >
                  擲筊確認
                </button>
              )}
            </div>

            {jiaobei && (
              <div className="pt-2">
                <MoonBlocks result={jiaobei} />
              </div>
            )}
          </div>

          <div className="text-center py-2">
            <BambooTubeSvg shaking={isShaking} />
            <p className="text-xs text-cocoa-light mt-1">
              {isShaking ? '靈籤感應中…' : '共六十首甲子靈籤'}
            </p>
          </div>
        </div>
      </section>

      {/* Traditional Oracle Poem Slip */}
      {lot && !isShaking && (
        <section
          className="temple-slip rounded-lg p-6 sm:p-10 animate-slip-rise"
          aria-label="東港鎮海宮傳統籤詩"
        >
          {/* Corner ornaments */}
          <span className="absolute top-3 left-3 text-vermilion/60 font-serif text-lg select-none" aria-hidden="true">╔</span>
          <span className="absolute top-3 right-3 text-vermilion/60 font-serif text-lg select-none" aria-hidden="true">╗</span>
          <span className="absolute bottom-3 left-3 text-vermilion/60 font-serif text-lg select-none" aria-hidden="true">╚</span>
          <span className="absolute bottom-3 right-3 text-vermilion/60 font-serif text-lg select-none" aria-hidden="true">╝</span>

          {/* Temple header */}
          <div className="text-center pb-5 border-b-2 border-vermilion/30 mb-6 relative">
            <div className="text-xs tracking-[0.35em] text-vermilion font-serif font-bold">
              七王爺靈籤・傳統古詩
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-vermilion font-serif tracking-[0.18em] mt-1">
              東港鎮海宮
            </h3>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-sm sm:text-base font-serif font-bold text-cocoa">
              <span>{lot.chineseNum}</span>
              <span aria-hidden="true" className="text-vermilion/50">·</span>
              <span>{lot.ganzhi}</span>
              <span aria-hidden="true" className="text-vermilion/50">·</span>
              <span className="text-vermilion font-black">吉運：{lot.fortune}</span>
            </div>
            <div className="text-xs text-cocoa-light font-serif mt-1 tracking-wider">
              {lot.attribute}
            </div>

            {/* Traditional Red Seal */}
            <div
              className="temple-seal hidden sm:flex absolute right-2 top-1 w-14 h-14 rounded-sm items-center justify-center text-xs leading-tight text-center p-1 select-none"
              aria-hidden="true"
            >
              鎮海
              <br />
              靈籤
            </div>
          </div>

          {/* Main layout: Vertical poem calligraphy + Structured readings */}
          <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-8 items-start">
            {/* Vertical Classical Poem Scroll */}
            <div className="mx-auto lg:mx-0 bg-[#fbf3e1] border-2 border-vermilion/50 rounded px-6 py-7 flex justify-center gap-5 sm:gap-7 shadow-inner">
              {lot.poem
                .slice()
                .reverse()
                .map((line, i) => (
                  <p
                    key={i}
                    className="writing-vertical font-serif text-xl sm:text-2xl font-black text-cocoa leading-none select-text"
                  >
                    {line}
                  </p>
                ))}
            </div>

            {/* Reading Details */}
            <div className="space-y-5 font-serif">
              <div className="pb-4 border-b border-vermilion/25">
                <h4 className="text-sm font-black text-vermilion tracking-widest mb-1.5">
                  指引方向
                </h4>
                <p className="text-xl sm:text-2xl font-black text-cocoa">
                  {lot.direction}
                </p>
              </div>

              <div className="pb-4 border-b border-vermilion/25">
                <h4 className="text-sm font-black text-vermilion tracking-widest mb-1.5">
                  籤詩第幾首・籤詩吉運
                </h4>
                <p className="text-base text-cocoa font-bold tabular-nums">
                  {lot.chineseNum}（第 {lot.number} 首・{lot.ganzhi}）　／　籤詩吉運：
                  <span className="text-vermilion font-black">{lot.fortune}</span>
                </p>
              </div>

              <div className="pb-4 border-b border-vermilion/25">
                <h4 className="text-sm font-black text-vermilion tracking-widest mb-1.5">
                  籤詩內容
                </h4>
                <p className="text-base text-cocoa leading-loose font-bold">
                  {lot.poem.map((line, i) => (
                    <span key={i} className="block sm:inline sm:mr-2">
                      {line}
                      {i % 2 === 0 ? '，' : i === 3 ? '。' : '；'}
                    </span>
                  ))}
                </p>
              </div>

              <div className="pb-4 border-b border-vermilion/25">
                <h4 className="text-sm font-black text-vermilion tracking-widest mb-1.5">
                  語譯
                </h4>
                <p className="text-[15px] text-cocoa leading-relaxed font-sans">
                  {lot.translation}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-black text-vermilion tracking-widest mb-1.5">
                  情感指引
                </h4>
                <p className="text-[15px] text-cocoa leading-relaxed font-sans">
                  {lot.loveGuidance}
                </p>
              </div>
            </div>
          </div>

          <p className="text-center text-xs text-cocoa-light/80 font-sans mt-8 pt-4 border-t border-vermilion/20">
            籤詩為傳統文化指引參考，願你心懷平靜與善念，走出屬於自己的平安大道。
          </p>
        </section>
      )}
    </div>
  );
}
