import { useState } from 'react';
import { RefreshCw, Star } from 'lucide-react';
import {
  DAILY_FOCUS_OPTIONS,
  DailyFortuneReading,
  generateDailyFortune,
} from '../data/dailyFortune';
import { HistoryEntry } from '../data/types';

interface Props {
  onToast: (msg: string) => void;
  onSaveHistory: (entry: Omit<HistoryEntry, 'id' | 'timestamp'>) => void;
}

function StarRating({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${value} 分（滿分 5 分）`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`w-3.5 h-3.5 ${
            n <= value ? 'fill-gold-deep text-gold-deep' : 'text-cocoa/20'
          }`}
        />
      ))}
    </span>
  );
}

export function DailyFortunePanel({ onToast, onSaveHistory }: Props) {
  const [focus, setFocus] = useState(DAILY_FOCUS_OPTIONS[0]);
  const [wish, setWish] = useState('');
  const [reading, setReading] = useState<DailyFortuneReading | null>(null);

  function handleDraw() {
    const next = generateDailyFortune(focus);
    setReading(next);
    onToast('今日運勢已為你展開！');
    onSaveHistory({
      mode: 'daily',
      modeLabel: `每日運勢・${focus}`,
      title: `${next.dateLabel}｜${next.themeTitle}`,
      summary: next.summarySentence,
      detail: wish.trim() ? `今日心願：${wish.trim()}` : `${next.weekdayLabel}・整體 ${next.overallScore}/5`,
    });
  }

  return (
    <div className="space-y-6">
      <section className="storybook-card p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h2 className="text-xl sm:text-2xl font-black text-cocoa font-serif">每日運勢占卜</h2>
          <span className="text-xs text-cocoa-light">今日能量主軸・早午晚節奏・幸運指南</span>
        </div>

        <p className="text-sm text-cocoa-light leading-relaxed mb-4">
          選一個今天最想關注的方向，深呼吸三秒，讓小栗鼠為你點開今天的能量提醒、三時段小叮嚀與幸運線索。
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {DAILY_FOCUS_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setFocus(opt)}
              className={`storybook-btn px-4 py-2 text-sm whitespace-nowrap ${
                focus === opt ? 'bg-forest text-cream' : 'bg-cream text-cocoa hover:bg-parchment'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        <div className="mb-5">
          <label className="block text-xs font-bold text-cocoa mb-1">今天的小心願或想問的事（選填）</label>
          <input
            type="text"
            value={wish}
            onChange={(e) => setWish(e.target.value)}
            placeholder="例如：今天面試或見面會順利嗎？"
            className="storybook-input w-full px-4 py-2.5 text-sm"
          />
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={handleDraw}
            className="storybook-btn bg-brick text-cream px-8 py-3 text-base warm-glow inline-flex items-center gap-2"
          >
            {reading ? <RefreshCw className="w-4 h-4" /> : null}
            {reading ? '重新抽取今日運勢' : '開啟今日運勢'}
          </button>
        </div>
      </section>

      {reading && (
        <section className="storybook-card p-6 sm:p-8 animate-slip-rise space-y-6">
          {/* Header */}
          <div className="flex flex-wrap items-end justify-between gap-3 pb-4 border-b-2 border-cocoa/15">
            <div>
              <p className="text-xs text-cocoa-light tabular-nums">
                {reading.dateLabel} · {reading.weekdayLabel} · 關注：{reading.focusLabel}
              </p>
              <h3 className="text-2xl sm:text-3xl font-black text-cocoa font-serif mt-1">
                {reading.themeTitle}
              </h3>
            </div>
            <div className="text-right">
              <div className="text-xs text-cocoa-light mb-0.5">今日整體指數</div>
              <StarRating value={reading.overallScore} />
            </div>
          </div>

          {/* Overall */}
          <div className="bg-parchment/55 rounded-2xl p-5 border border-cocoa/25">
            <h4 className="font-black text-cocoa text-base mb-2">今日整體能量</h4>
            <p className="text-sm sm:text-base leading-relaxed text-cocoa">{reading.overallEnergy}</p>
          </div>

          {/* 4 Aspects */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: '愛情與人際', data: reading.aspects.love },
              { label: '工作與學業', data: reading.aspects.work },
              { label: '財運與理財', data: reading.aspects.wealth },
              { label: '身心與能量', data: reading.aspects.health },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-white/85 rounded-2xl p-4 border-2 border-cocoa/25 flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-black text-cocoa text-sm">{item.label}</span>
                  <StarRating value={item.data.score} />
                </div>
                <p className="text-sm text-cocoa-light leading-relaxed">{item.data.text}</p>
              </div>
            ))}
          </div>

          {/* Morning / Afternoon / Evening Rhythm */}
          <div>
            <h4 className="font-black text-cocoa text-base mb-3">今日三時段節奏提醒</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[reading.periods.morning, reading.periods.afternoon, reading.periods.evening].map(
                (slot) => (
                  <div
                    key={slot.label}
                    className="bg-cream rounded-2xl p-4 border-2 border-cocoa/25"
                  >
                    <div className="text-xs font-black text-brick tabular-nums mb-1.5">
                      {slot.label}
                    </div>
                    <p className="text-sm text-cocoa leading-relaxed">{slot.tip}</p>
                  </div>
                ),
              )}
            </div>
          </div>

          {/* Lucky guide */}
          <div className="bg-white/80 rounded-2xl p-5 border-2 border-cocoa/25 space-y-4">
            <h4 className="font-black text-cocoa text-base">今日幸運指南</h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div>
                <div className="text-xs text-cocoa-light">幸運色</div>
                <div className="mt-1 inline-flex items-center gap-1.5 font-bold text-sm text-cocoa">
                  <span
                    className="inline-block w-3.5 h-3.5 rounded-full border border-cocoa/40"
                    style={{ backgroundColor: reading.lucky.colorHex }}
                  />
                  {reading.lucky.color}
                </div>
              </div>
              <div>
                <div className="text-xs text-cocoa-light">幸運數字</div>
                <div className="mt-1 font-bold text-sm text-cocoa tabular-nums">
                  {reading.lucky.number}
                </div>
              </div>
              <div>
                <div className="text-xs text-cocoa-light">幸運方位</div>
                <div className="mt-1 font-bold text-sm text-cocoa">{reading.lucky.direction}</div>
              </div>
              <div>
                <div className="text-xs text-cocoa-light">幸運小物</div>
                <div className="mt-1 font-bold text-sm text-cocoa">{reading.lucky.item}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-dashed border-cocoa/20 text-sm">
              <div>
                <span className="font-black text-forest mr-2">今日宜</span>
                <span className="text-cocoa">{reading.lucky.doText}</span>
              </div>
              <div>
                <span className="font-black text-brick mr-2">今日忌</span>
                <span className="text-cocoa">{reading.lucky.avoidText}</span>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="bg-forest text-cream p-5 rounded-2xl border-2 border-cocoa text-center">
            <div className="text-xs opacity-90 mb-1">今日一句祝福</div>
            <div className="text-lg sm:text-xl font-black font-serif">{reading.summarySentence}</div>
          </div>
        </section>
      )}
    </div>
  );
}
