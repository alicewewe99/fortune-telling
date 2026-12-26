import { useState } from 'react';
import { RefreshCw, Star } from 'lucide-react';
import {
  FOCUS_OPTIONS,
  WeeklyFortuneReading,
  generateWeeklyFortune,
} from '../data/weeklyFortune';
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

export function WeeklyFortunePanel({ onToast, onSaveHistory }: Props) {
  const [focus, setFocus] = useState(FOCUS_OPTIONS[0]);
  const [question, setQuestion] = useState('');
  const [reading, setReading] = useState<WeeklyFortuneReading | null>(null);
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);

  function handleDraw() {
    const next = generateWeeklyFortune(focus);
    setReading(next);
    setSelectedDayIdx(0);
    onToast('本週運勢已為你展開！');
    onSaveHistory({
      mode: 'weekly',
      modeLabel: `一週運勢・${focus}`,
      title: next.themeTitle,
      summary: next.summarySentence,
      detail: `${next.weekRange}${question.trim() ? `・想問：${question.trim()}` : ''}`,
    });
  }

  return (
    <div className="space-y-6">
      <section className="storybook-card p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h2 className="text-xl sm:text-2xl font-black text-cocoa font-serif">一週運勢占卜</h2>
          <span className="text-xs text-cocoa-light">七日流轉節奏・愛情・事業・財運・身心</span>
        </div>

        <p className="text-sm text-cocoa-light leading-relaxed mb-4">
          選擇這週你最想關注的主題，靜心想著未來七天的生活，為你展開這週的整體氣場、每日提醒與幸運線索。
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {FOCUS_OPTIONS.map((opt) => (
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
          <label className="block text-xs font-bold text-cocoa mb-1">這週想特別許願或詢問的事（選填）</label>
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="例如：這週適合主動約喜歡的人嗎？"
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
            {reading ? '重新抽取本週運勢' : '抽取本週運勢'}
          </button>
        </div>
      </section>

      {reading && (
        <section className="storybook-card p-6 sm:p-8 animate-slip-rise space-y-6">
          {/* Header */}
          <div className="flex flex-wrap items-end justify-between gap-3 pb-4 border-b-2 border-cocoa/15">
            <div>
              <p className="text-xs text-cocoa-light tabular-nums">
                {reading.weekRange} · 關注：{reading.focusLabel}
              </p>
              <h3 className="text-2xl sm:text-3xl font-black text-cocoa font-serif mt-1">
                {reading.themeTitle}
              </h3>
            </div>
            <div className="text-sm font-bold text-forest">
              幸運日：{reading.lucky.day}
            </div>
          </div>

          {/* Overall Energy */}
          <div className="bg-parchment/55 rounded-2xl p-5 border border-cocoa/25">
            <h4 className="font-black text-cocoa text-base mb-2">本週整體氣場</h4>
            <p className="text-sm leading-relaxed text-cocoa">{reading.overallEnergy}</p>
            <p className="text-xs text-cocoa-light mt-3 leading-relaxed">
              溫柔叮嚀：{reading.advice}
            </p>
          </div>

          {/* 4 Aspects */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: '感情與人際', data: reading.aspects.love },
              { label: '工作與學業', data: reading.aspects.work },
              { label: '財運與理財', data: reading.aspects.wealth },
              { label: '身心與健康', data: reading.aspects.health },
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

          {/* 7-day Rhythm */}
          <div>
            <h4 className="font-black text-cocoa text-base mb-3">七日能量節奏（點選看當日提醒）</h4>
            <div className="grid grid-cols-7 gap-1.5 sm:gap-2 mb-4">
              {reading.daily.map((d, idx) => {
                const active = selectedDayIdx === idx;
                return (
                  <button
                    key={d.day}
                    type="button"
                    onClick={() => setSelectedDayIdx(idx)}
                    className={`rounded-2xl border-2 py-2.5 px-1 flex flex-col items-center justify-between transition-all cursor-pointer ${
                      active
                        ? 'bg-brick text-cream border-cocoa -translate-y-0.5 shadow-md'
                        : 'bg-cream text-cocoa border-cocoa/30 hover:bg-parchment'
                    }`}
                  >
                    <span className="text-[11px] font-bold whitespace-nowrap">{d.shortLabel}</span>
                    <div className="flex items-end gap-0.5 h-8 my-1.5" aria-hidden="true">
                      <div
                        className={`w-3 rounded-t-sm transition-all ${
                          active ? 'bg-gold' : 'bg-forest/70'
                        }`}
                        style={{ height: `${(d.rating / 5) * 100}%` }}
                      />
                    </div>
                    <span className="text-[10px] tabular-nums opacity-90">{d.rating}/5</span>
                  </button>
                );
              })}
            </div>

            {reading.daily[selectedDayIdx] && (
              <div className="bg-cream rounded-2xl p-4 border-2 border-cocoa/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-sm font-black text-cocoa">
                    <span>{reading.daily[selectedDayIdx].day}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-brick">{reading.daily[selectedDayIdx].keyword}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-xs font-medium text-cocoa-light">
                      氛圍：{reading.daily[selectedDayIdx].mood}
                    </span>
                  </div>
                  <p className="text-sm text-cocoa mt-1.5 leading-relaxed">
                    {reading.daily[selectedDayIdx].tip}
                  </p>
                </div>
                <div className="text-xs text-cocoa-light shrink-0 sm:text-right">
                  <div className="font-bold text-forest">今日最適合</div>
                  <div>{reading.daily[selectedDayIdx].bestFor}</div>
                </div>
              </div>
            )}
          </div>

          {/* Lucky hints */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t-2 border-dashed border-cocoa/20">
            <div className="text-center p-2">
              <div className="text-xs text-cocoa-light">幸運色</div>
              <div className="mt-1 inline-flex items-center gap-1.5 font-bold text-sm text-cocoa">
                <span
                  className="inline-block w-3.5 h-3.5 rounded-full border border-cocoa/40"
                  style={{ backgroundColor: reading.lucky.colorHex }}
                />
                {reading.lucky.color}
              </div>
            </div>
            <div className="text-center p-2">
              <div className="text-xs text-cocoa-light">幸運方位</div>
              <div className="mt-1 font-bold text-sm text-cocoa">{reading.lucky.direction}</div>
            </div>
            <div className="text-center p-2">
              <div className="text-xs text-cocoa-light">幸運日</div>
              <div className="mt-1 font-bold text-sm text-cocoa">{reading.lucky.day}</div>
            </div>
            <div className="text-center p-2">
              <div className="text-xs text-cocoa-light">幸運小物</div>
              <div className="mt-1 font-bold text-sm text-cocoa">{reading.lucky.item}</div>
            </div>
          </div>

          <div className="bg-forest text-cream p-5 rounded-2xl border-2 border-cocoa text-center">
            <div className="text-xs opacity-90 mb-1">本週一句祝福</div>
            <div className="text-lg sm:text-xl font-black font-serif">{reading.summarySentence}</div>
          </div>
        </section>
      )}
    </div>
  );
}
