import { useCallback, useEffect, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { MascotSvg } from './components/MascotSvg';
import { IChingPanel } from './components/IChingPanel';
import { WeeklyFortunePanel } from './components/WeeklyFortunePanel';
import { DailyFortunePanel } from './components/DailyFortunePanel';
import { YueLaoDestinyPanel } from './components/YueLaoDestinyPanel';
import { TempleLotPanel } from './components/TempleLotPanel';
import { TarotPanel } from './components/TarotPanel';
import { RomanceAngelPanel } from './components/RomanceAngelPanel';
import { RainbowCardPanel } from './components/RainbowCardPanel';
import { HistoryDrawer } from './components/HistoryDrawer';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import { DivinationMode, HistoryEntry } from './data/types';

const HISTORY_KEY = 'warm-retro-oracle-history-v1';

const NAV_MODES: { key: DivinationMode; label: string; subtitle: string }[] = [
  { key: 'iching', label: '易經占卜', subtitle: '金錢・梅花・時間' },
  { key: 'daily', label: '每日運勢', subtitle: '早午晚・幸運指南' },
  { key: 'weekly', label: '一週運勢', subtitle: '七日流轉節奏' },
  { key: 'yuelao', label: '姻緣詳細分析', subtitle: '月老五合一總盤' },
  { key: 'jiazi', label: '六十甲子靈籤', subtitle: '東港鎮海宮・60籤' },
  { key: 'tarot', label: '塔羅牌', subtitle: '78張・正逆位' },
  { key: 'romance', label: '浪漫天使卡', subtitle: '44張・中文指引' },
  { key: 'rainbow', label: '彩虹指引卡', subtitle: '245張・七色處方' },
];

export default function App() {
  const [mode, setMode] = useState<DivinationMode>('iching');
  const [toast, setToast] = useState<string | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [history, setHistory] = useState<HistoryEntry[]>(() => {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      return raw ? (JSON.parse(raw) as HistoryEntry[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors
    }
  }, [history]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  const saveHistory = useCallback((entry: Omit<HistoryEntry, 'id' | 'timestamp'>) => {
    const record: HistoryEntry = {
      ...entry,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: new Date().toLocaleString('zh-TW', { hour12: false }),
    };
    setHistory((prev) => [record, ...prev].slice(0, 40));
  }, []);

  const removeHistory = useCallback((id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    showToast('已清空占卜手帳');
  }, [showToast]);

  return (
    <div className="min-h-screen pb-16">
      {/* Top Bunting Garland */}
      <div
        className="w-full overflow-hidden flex justify-center gap-3 py-2.5 pointer-events-none opacity-90"
        aria-hidden="true"
      >
        <span className="inline-block w-4 h-4 rounded-full bg-gold border-2 border-cocoa" />
        <span className="inline-block w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[16px] border-t-brick" />
        <span className="inline-block w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[16px] border-t-forest" />
        <span className="inline-block w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[16px] border-t-gold" />
        <span className="inline-block w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[16px] border-t-brick" />
        <span className="inline-block w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[16px] border-t-forest" />
        <span className="inline-block w-4 h-4 rounded-full bg-gold border-2 border-cocoa" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-2">
        {/* Compact utility bar for PWA install and reading journal */}
        <div className="flex flex-wrap items-center justify-end gap-2.5 mb-2">
          <PWAInstallButton />
          <button
            type="button"
            onClick={() => setHistoryOpen(true)}
            className="storybook-btn bg-cream-soft text-cocoa px-4 py-1.5 text-xs sm:text-sm inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4 text-brick" />
            占卜手帳
            {history.length > 0 && (
              <span className="tabular-nums text-brick font-black">({history.length})</span>
            )}
          </button>
        </div>

        {/* Hero / Gouache Chipmunk Illustration Header */}
        <header className="text-center mb-7">
          <div className="inline-block relative animate-float mb-3">
            {heroImgFailed ? (
              <MascotSvg />
            ) : (
              <div
                className="w-32 h-32 sm:w-36 sm:h-36 mx-auto rounded-[28px] border-[3px] border-cocoa overflow-hidden bg-cream"
                style={{
                  boxShadow:
                    '0 6px 0 #4A3222, 0 0 34px 8px rgba(233, 196, 106, 0.35)',
                }}
              >
                <img
                  src="/src/assets/images/chipmunk_crystal_ball_1798270390589.jpg"
                  alt="花栗鼠摸著發光水晶球的水粉童話插畫"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-cocoa tracking-wide mb-2 font-serif">
            溫暖復古・占卜屋
          </h1>
          <p className="text-cocoa-light font-medium text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            收錄易經三套獨立起卦、每日與一週運勢、日月潭龍鳳宮月老五合一姻緣分析、東港鎮海宮六十甲子靈籤、78張塔羅牌、44張浪漫天使指引卡與245張彩虹指引卡。靜下心來，為今天的自己點一盞暖燈。
          </p>
        </header>

        {/* Main 8-Mode Navigation Switcher */}
        <nav
          aria-label="選擇占卜方式"
          className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-7"
        >
          {NAV_MODES.map((item) => {
            const active = mode === item.key;
            const activeClass =
              item.key === 'jiazi' || item.key === 'yuelao'
                ? 'bg-vermilion text-cream'
                : item.key === 'romance'
                  ? 'bg-rose-dust text-white'
                  : item.key === 'rainbow' || item.key === 'daily'
                    ? 'bg-forest text-cream'
                    : 'bg-brick text-cream';
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setMode(item.key)}
                className={`storybook-btn py-3 px-2.5 flex flex-col items-center justify-center text-center ${
                  active ? `${activeClass} -translate-y-0.5` : 'bg-cream-soft text-cocoa hover:bg-parchment'
                }`}
              >
                <span className="text-sm font-black whitespace-nowrap">{item.label}</span>
                <span className="text-[11px] opacity-85 font-normal mt-0.5 whitespace-nowrap">
                  {item.subtitle}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Active Divination Panel */}
        <main>
          {mode === 'iching' && (
            <IChingPanel onToast={showToast} onSaveHistory={saveHistory} />
          )}
          {mode === 'daily' && (
            <DailyFortunePanel onToast={showToast} onSaveHistory={saveHistory} />
          )}
          {mode === 'weekly' && (
            <WeeklyFortunePanel onToast={showToast} onSaveHistory={saveHistory} />
          )}
          {mode === 'yuelao' && (
            <YueLaoDestinyPanel onToast={showToast} onSaveHistory={saveHistory} />
          )}
          {mode === 'jiazi' && (
            <TempleLotPanel onToast={showToast} onSaveHistory={saveHistory} />
          )}
          {mode === 'tarot' && (
            <TarotPanel onToast={showToast} onSaveHistory={saveHistory} />
          )}
          {mode === 'romance' && (
            <RomanceAngelPanel onToast={showToast} onSaveHistory={saveHistory} />
          )}
          {mode === 'rainbow' && (
            <RainbowCardPanel onToast={showToast} onSaveHistory={saveHistory} />
          )}
        </main>

        {/* Quiet footer */}
        <footer className="mt-12 pt-6 border-t-2 border-dashed border-cocoa/20 text-center text-xs text-cocoa-light space-y-1">
          <p>小栗鼠的復古占卜屋 · 所有占卜紀錄僅保留於你的本機瀏覽器中</p>
          <p>占卜內容僅供心靈陪伴與文化參考，重大醫療、投資與法律決定請另尋專業意見。</p>
        </footer>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-cocoa text-cream px-6 py-3 rounded-2xl border-2 border-gold shadow-xl font-bold text-sm max-w-[90vw] text-center animate-slip-rise"
        >
          {toast}
        </div>
      )}

      {/* Offline Mode Indicator */}
      <OfflineIndicator />

      {/* Local Reading Journal Drawer */}
      <HistoryDrawer
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
        entries={history}
        onClear={clearHistory}
        onRemove={removeHistory}
      />
    </div>
  );
}
