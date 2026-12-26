import { useRef, useState } from 'react';
import { Heart, RefreshCw } from 'lucide-react';
import {
  HEXAGRAM_NAMES,
  TRIGRAMS,
  getWuxingRelation,
  linesToTrigramNum,
} from '../data/iching';
import { YUELAO_LOTS, YueLaoLot } from '../data/yuelaoLots';
import { ROMANCE_ANGEL_CARDS, RomanceAngelCard } from '../data/romanceAngels';
import { TAROT_CARDS, TarotCard } from '../data/tarot';
import { RAINBOW_CARDS, RainbowCard } from '../data/rainbowCards';
import { HistoryEntry } from '../data/types';

interface Props {
  onToast: (msg: string) => void;
  onSaveHistory: (entry: Omit<HistoryEntry, 'id' | 'timestamp'>) => void;
}

type LoveStatus = '單身期待中' | '曖昧互動中' | '穩定交往中' | '療癒整理中';

interface PlumLoveResult {
  calcText: string;
  origName: string;
  origLines: number[];
  mutName: string;
  mutLines: number[];
  changedName: string;
  changedLines: number[];
  movingLine: number;
  tiName: string;
  tiWX: string;
  yongName: string;
  yongWX: string;
  isMovingUpper: boolean;
  relation: { rel: string; score: number; desc: string };
  loveReading: string;
  timing: string;
}

interface FullDestinyReading {
  status: LoveStatus;
  question: string;
  dateStr: string;
  yuelao: YueLaoLot;
  plum: PlumLoveResult;
  romance: RomanceAngelCard;
  tarot: { card: TarotCard; reversed: boolean };
  rainbow: RainbowCard;
  synthesis: {
    overallTitle: string;
    overview: string;
    actionSteps: [string, string, string];
  };
}

const STATUS_OPTIONS: LoveStatus[] = ['單身期待中', '曖昧互動中', '穩定交往中', '療癒整理中'];

function MiniHexagramBars({ lines, movingIdx = -1 }: { lines: number[]; movingIdx?: number }) {
  return (
    <div className="flex flex-col-reverse items-center gap-1.5 my-2">
      {lines.map((val, idx) => {
        const isMoving = idx === movingIdx;
        const barColor = isMoving ? '#C8553D' : '#4A3222';
        return (
          <div key={idx} className="flex items-center justify-center gap-1">
            {val === 1 ? (
              <div style={{ width: 64, height: 7, backgroundColor: barColor, borderRadius: 4 }} />
            ) : (
              <div className="flex items-center" style={{ width: 64 }}>
                <div style={{ width: 27, height: 7, backgroundColor: barColor, borderRadius: 4 }} />
                <div style={{ width: 10 }} />
                <div style={{ width: 27, height: 7, backgroundColor: barColor, borderRadius: 4 }} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function buildPlumLove(n1Raw: string, n2Raw: string): PlumLoveResult {
  const now = new Date();
  const useManual = n1Raw.trim() !== '' && n2Raw.trim() !== '';
  const n1 = useManual ? Math.max(1, parseInt(n1Raw, 10) || 1) : now.getHours() + now.getDate();
  const n2 = useManual ? Math.max(1, parseInt(n2Raw, 10) || 1) : now.getMinutes() + now.getSeconds() + 1;
  const upper = n1 % 8 === 0 ? 8 : n1 % 8;
  const lower = n2 % 8 === 0 ? 8 : n2 % 8;
  const moving = (n1 + n2) % 6 === 0 ? 6 : (n1 + n2) % 6;

  const origLines = [...TRIGRAMS[lower].lines, ...TRIGRAMS[upper].lines];
  const changedLines = [...origLines];
  changedLines[moving - 1] = changedLines[moving - 1] === 1 ? 0 : 1;

  const mutLowerNum = linesToTrigramNum(origLines.slice(1, 4));
  const mutUpperNum = linesToTrigramNum(origLines.slice(2, 5));
  const mutLines = [...TRIGRAMS[mutLowerNum].lines, ...TRIGRAMS[mutUpperNum].lines];

  const cLowerNum = linesToTrigramNum(changedLines.slice(0, 3));
  const cUpperNum = linesToTrigramNum(changedLines.slice(3, 6));

  const origName = HEXAGRAM_NAMES[`${upper}-${lower}`];
  const mutName = HEXAGRAM_NAMES[`${mutUpperNum}-${mutLowerNum}`];
  const changedName = HEXAGRAM_NAMES[`${cUpperNum}-${cLowerNum}`];

  const isMovingUpper = moving > 3;
  const tiNum = isMovingUpper ? lower : upper;
  const yongNum = isMovingUpper ? upper : lower;
  const tiWX = TRIGRAMS[tiNum].wuxing;
  const yongWX = TRIGRAMS[yongNum].wuxing;
  const relation = getWuxingRelation(tiWX, yongWX);

  const loveReading =
    relation.score >= 2
      ? `用卦生體卦，代表這段緣分或你想遇見的對象帶著主動靠近、溫柔滋養你的力量。過程看互卦《${mutName}》，結果走向變卦《${changedName}》，整體是非常順勢而溫暖的相處格局。`
      : relation.score === 1 && relation.rel === '比和'
        ? `體用比和，代表彼此頻率相似、容易像朋友兼戀人一樣輕鬆契合！互動過程（互卦《${mutName}》）只要保持真誠不逞強，結果（變卦《${changedName}》）會自然朝穩定和諧展開。`
        : relation.score === 1
          ? `體剋用，代表你在這段感情中擁有主導權，只要願意多花一點主動與細心（參考互卦《${mutName}》），就能慢慢化解距離，往變卦《${changedName}》的預期推進。`
          : relation.rel === '我生（小耗）'
            ? `體生用，代表近期你在感情中可能付出得比對方多一點、容易心思牽掛。記得透過互卦《${mutName}》適度調整給與收的比例，才不會在變卦《${changedName}》裡感到疲憊。`
            : `用剋體，代表眼前的感情節奏略有一點外在壓力或彼此想法不同步。先在互卦《${mutName}》的階段放慢腳步、穩住自己的心，反而能讓變卦《${changedName}》轉向平穩舒心。`;

  return {
    calcText: useManual
      ? `靈數起卦（${n1}、${n2}）：上卦 ${TRIGRAMS[upper].name}、下卦 ${TRIGRAMS[lower].name}、第 ${moving} 爻動。`
      : `當下感應起卦（時日數 ${n1}、分秒數 ${n2}）：上卦 ${TRIGRAMS[upper].name}、下卦 ${TRIGRAMS[lower].name}、第 ${moving} 爻動。`,
    origName,
    origLines,
    mutName,
    mutLines,
    changedName,
    changedLines,
    movingLine: moving,
    tiName: TRIGRAMS[tiNum].name,
    tiWX,
    yongName: TRIGRAMS[yongNum].name,
    yongWX,
    isMovingUpper,
    relation,
    loveReading,
    timing: `依體用卦數參考：近期可留意與數字 ${tiNum}、${yongNum} 相關的日子，或約 ${tiNum + yongNum} 天前後，觀察關係出現微妙轉折或新訊號的時機。`,
  };
}

function buildSynthesis(
  status: LoveStatus,
  yuelao: YueLaoLot,
  plum: PlumLoveResult,
  romance: RomanceAngelCard,
  tarot: { card: TarotCard; reversed: boolean },
  rainbow: RainbowCard,
) {
  const tarotMeaning = tarot.reversed ? tarot.card.reversed : tarot.card.upright;
  const goodScore =
    (yuelao.luck === '上上' || yuelao.luck === '上吉' ? 2 : yuelao.luck === '中吉' ? 1 : 0) +
    (plum.relation.score >= 1 ? 1 : 0) +
    (tarot.reversed ? 0 : 1);

  const overallTitle =
    goodScore >= 3
      ? '紅線暖亮・雙向祝福的甜蜜期'
      : goodScore === 2
        ? '溫柔醞釀・穩步靠近的正緣期'
        : '靜心整理・先愛自己的轉折期';

  const overview = `綜合五套系統來看，你目前在「${status}」的階段，月老賜下《${yuelao.label}・${yuelao.luck}》（${yuelao.keyword}），呼應梅花易數《${plum.origName}》變《${plum.changedName}》的「${plum.relation.rel}」氣場。浪漫天使以【${romance.titleZh}】提醒感情核心，塔羅【${tarot.card.nameZh}（${tarot.reversed ? '逆位' : '正位'}）】點出「${tarotMeaning.axis}」，最後彩虹卡的【${rainbow.colorName}】為你的心靈送上祝福：「${rainbow.soulQuote}」。整體指引非常一致——先守住內心的安定與真實，溫柔的好緣分會用最舒服的方式與你相會。`;

  const actionSteps: [string, string, string] = [
    `依月老與天使指引：面對感情時，將【${romance.titleZh}】放在心上——${romance.guidance}`,
    `依梅花易數與塔羅節奏：在互動中維持體卦（${plum.tiName}・${plum.tiWX}）的穩健步調，並留意塔羅的提醒：「${tarotMeaning.love}」`,
    `依彩虹卡處方箋：今天就從這件療癒小事開始——${rainbow.prescription}`,
  ];

  return { overallTitle, overview, actionSteps };
}

export function YueLaoDestinyPanel({ onToast, onSaveHistory }: Props) {
  const [status, setStatus] = useState<LoveStatus>('單身期待中');
  const [question, setQuestion] = useState('');
  const [plumNum1, setPlumNum1] = useState('');
  const [plumNum2, setPlumNum2] = useState('');
  const [isDrawing, setIsDrawing] = useState(false);
  const [reading, setReading] = useState<FullDestinyReading | null>(null);
  const [jiaobei, setJiaobei] = useState<'sheng' | 'xiao' | 'yin' | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  function generateFullReading() {
    if (isDrawing) return;
    setIsDrawing(true);
    setJiaobei(null);

    setTimeout(() => {
      const yuelao = YUELAO_LOTS[Math.floor(Math.random() * YUELAO_LOTS.length)];
      const plum = buildPlumLove(plumNum1, plumNum2);
      const romance = ROMANCE_ANGEL_CARDS[Math.floor(Math.random() * ROMANCE_ANGEL_CARDS.length)];
      const tarotCard = TAROT_CARDS[Math.floor(Math.random() * TAROT_CARDS.length)];
      const tarotReversed = Math.random() > 0.5;
      const rainbow = RAINBOW_CARDS[Math.floor(Math.random() * RAINBOW_CARDS.length)];
      const synthesis = buildSynthesis(
        status,
        yuelao,
        plum,
        romance,
        { card: tarotCard, reversed: tarotReversed },
        rainbow,
      );

      const next: FullDestinyReading = {
        status,
        question: question.trim(),
        dateStr: new Date().toLocaleString('zh-TW', { hour12: false }),
        yuelao,
        plum,
        romance,
        tarot: { card: tarotCard, reversed: tarotReversed },
        rainbow,
        synthesis,
      };

      setReading(next);
      setIsDrawing(false);
      onToast(`五合一姻緣總盤已完成！月老賜得 ${yuelao.label}`);
      onSaveHistory({
        mode: 'yuelao',
        modeLabel: '我的姻緣運勢詳細分析',
        title: `${yuelao.label}（${yuelao.luck}）・《${plum.origName}》`,
        summary: synthesis.overallTitle,
        detail: `天使：${romance.titleZh}｜塔羅：${tarotCard.nameZh}｜彩虹：${rainbow.colorName}`,
      });

      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    }, 850);
  }

  function tossJiaobei() {
    const r = Math.random();
    setJiaobei(r < 0.68 ? 'sheng' : r < 0.86 ? 'xiao' : 'yin');
  }

  function redrawSingle(part: 'yuelao' | 'romance' | 'tarot' | 'rainbow') {
    if (!reading) return;
    let next = { ...reading };
    if (part === 'yuelao') {
      next.yuelao = YUELAO_LOTS[Math.floor(Math.random() * YUELAO_LOTS.length)];
      setJiaobei(null);
      onToast(`已重新請得月老 ${next.yuelao.label}`);
    } else if (part === 'romance') {
      next.romance = ROMANCE_ANGEL_CARDS[Math.floor(Math.random() * ROMANCE_ANGEL_CARDS.length)];
      onToast(`已重新抽取浪漫天使卡【${next.romance.titleZh}】`);
    } else if (part === 'tarot') {
      const card = TAROT_CARDS[Math.floor(Math.random() * TAROT_CARDS.length)];
      next.tarot = { card, reversed: Math.random() > 0.5 };
      onToast(`已重新抽取塔羅【${card.nameZh}】`);
    } else if (part === 'rainbow') {
      next.rainbow = RAINBOW_CARDS[Math.floor(Math.random() * RAINBOW_CARDS.length)];
      onToast(`已重新抽取彩虹卡【${next.rainbow.colorName}】`);
    }
    next.synthesis = buildSynthesis(
      next.status,
      next.yuelao,
      next.plum,
      next.romance,
      next.tarot,
      next.rainbow,
    );
    setReading(next);
  }

  return (
    <div className="space-y-6">
      {/* Control Card */}
      <section
        className="storybook-card p-5 sm:p-6"
        style={{ background: 'linear-gradient(155deg, #FFFBF0 0%, #FCF0F2 100%)' }}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <h2 className="text-xl sm:text-2xl font-black text-vermilion font-serif">
            我的姻緣運勢詳細分析
          </h2>
          <span className="text-xs text-cocoa-light">
            月老靈籤・梅花易數・浪漫天使・塔羅・彩虹卡 五合一點盤
          </span>
        </div>

        <p className="text-sm text-cocoa-light leading-relaxed mb-4">
          一次整合「日月潭龍鳳宮月老籤詩（60 首）」、「梅花易數（姻緣體用占）」、「浪漫天使指引卡（44 張）」、「塔羅牌（78 張正逆位）」與「彩虹指引卡（245 張）」，為你的感情現況、正緣特質與下一步方向做一份溫柔又完整的詳細分析。
        </p>

        {/* Love status */}
        <div className="mb-4">
          <label className="block text-xs font-bold text-cocoa mb-1.5">目前感情狀態</label>
          <div className="flex flex-wrap gap-2">
            {STATUS_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setStatus(opt)}
                className={`storybook-btn px-4 py-2 text-sm whitespace-nowrap ${
                  status === opt ? 'bg-rose-dust text-white' : 'bg-cream-soft text-cocoa hover:bg-parchment'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
          <div className="sm:col-span-1">
            <label className="block text-xs font-bold text-cocoa mb-1">心中想問的姻緣問題（選填）</label>
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="例如：近期會遇到正緣嗎？"
              className="storybook-input w-full px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-cocoa mb-1">梅花易數靈數 1（選填）</label>
            <input
              type="number"
              min={1}
              value={plumNum1}
              onChange={(e) => setPlumNum1(e.target.value)}
              placeholder="留空則以當下時間起卦"
              className="storybook-input w-full px-3.5 py-2.5 text-sm tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-cocoa mb-1">梅花易數靈數 2（選填）</label>
            <input
              type="number"
              min={1}
              value={plumNum2}
              onChange={(e) => setPlumNum2(e.target.value)}
              placeholder="留空則以當下時間起卦"
              className="storybook-input w-full px-3.5 py-2.5 text-sm tabular-nums"
            />
          </div>
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={generateFullReading}
            disabled={isDrawing}
            className="storybook-btn bg-vermilion text-cream px-9 py-3.5 text-base warm-glow inline-flex items-center gap-2"
          >
            {isDrawing ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Heart className="w-4 h-4" />
            )}
            {isDrawing ? '虔誠點盤感應中…' : reading ? '重新展開五合一姻緣分析' : '開始我的姻緣詳細分析'}
          </button>
        </div>
      </section>

      {/* Complete 5-in-1 Reading */}
      {reading && !isDrawing && (
        <div ref={resultRef} className="space-y-6 animate-slip-rise">
          {/* Synthesis Overview Banner */}
          <section
            className="storybook-card p-6 sm:p-8"
            style={{ background: 'linear-gradient(145deg, #FFFBF0 0%, #FCEEF2 100%)' }}
          >
            <div className="flex flex-wrap items-end justify-between gap-2 pb-4 mb-4 border-b-2 border-rose-dust/30">
              <div>
                <p className="text-xs font-bold text-brick">
                  五合一姻緣總盤 · {reading.status}
                </p>
                <h3 className="text-2xl sm:text-3xl font-black text-cocoa font-serif mt-1">
                  {reading.synthesis.overallTitle}
                </h3>
              </div>
              <div className="text-xs text-cocoa-light tabular-nums">{reading.dateStr}</div>
            </div>

            {reading.question && (
              <p className="text-sm font-bold text-forest mb-3">
                所問：{reading.question}
              </p>
            )}

            <p className="text-sm sm:text-base leading-relaxed text-cocoa mb-5">
              {reading.synthesis.overview}
            </p>

            <div className="bg-white/85 rounded-2xl p-4 border border-rose-dust/45">
              <h4 className="text-sm font-black text-vermilion mb-2">給你的三條溫柔行動建議</h4>
              <ol className="space-y-1.5 text-sm text-cocoa leading-relaxed list-decimal list-inside">
                {reading.synthesis.actionSteps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>
          </section>

          {/* 1. 日月潭龍鳳宮月老籤詩 */}
          <section className="temple-slip rounded-lg p-6 sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b-2 border-vermilion/30">
              <div>
                <div className="text-xs tracking-[0.28em] text-vermilion font-serif font-bold">
                  一、日月潭龍鳳宮・月下老人靈籤
                </div>
                <h3 className="text-2xl font-black text-vermilion font-serif mt-1">
                  {reading.yuelao.label} · {reading.yuelao.luck} · {reading.yuelao.keyword}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={tossJiaobei}
                  className="storybook-btn bg-gold text-cocoa px-3.5 py-1.5 text-xs"
                >
                  擲筊確認
                </button>
                <button
                  type="button"
                  onClick={() => redrawSingle('yuelao')}
                  className="storybook-btn bg-cream text-vermilion px-3.5 py-1.5 text-xs inline-flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" />
                  重抽月老籤
                </button>
              </div>
            </div>

            {jiaobei && (
              <div className="mb-5 text-center">
                <span className="inline-block text-xs font-black text-vermilion bg-vermilion-soft border border-vermilion/40 rounded-full px-4 py-1.5">
                  {jiaobei === 'sheng'
                    ? '聖筊（一平一凸・月老允籤祝福）'
                    : jiaobei === 'xiao'
                      ? '笑筊（兩平・月老微笑，放寬心）'
                      : '陰筊（兩凸・靜心沉澱再請示）'}
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-7 items-start">
              <div className="mx-auto lg:mx-0 bg-[#fbf3e1] border-2 border-vermilion/50 rounded px-6 py-6 flex justify-center gap-5 shadow-inner">
                {reading.yuelao.poem
                  .slice()
                  .reverse()
                  .map((line, i) => (
                    <p
                      key={i}
                      className="writing-vertical font-serif text-lg sm:text-xl font-black text-cocoa leading-none select-text"
                    >
                      {line}
                    </p>
                  ))}
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-black text-vermilion tracking-widest mb-1">白話語譯</h4>
                  <p className="text-sm sm:text-[15px] text-cocoa leading-relaxed">
                    {reading.yuelao.translation}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-black text-vermilion tracking-widest mb-1">月老姻緣詳解</h4>
                  <p className="text-sm sm:text-[15px] text-cocoa leading-relaxed">
                    {reading.yuelao.destinyAnalysis}
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-vermilion/20">
                  <div>
                    <h4 className="text-xs font-black text-vermilion tracking-widest mb-1">正緣對象特質</h4>
                    <p className="text-sm text-cocoa leading-relaxed">{reading.yuelao.partnerTrait}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-vermilion tracking-widest mb-1">紅線時機提醒</h4>
                    <p className="text-sm text-cocoa leading-relaxed">{reading.yuelao.timingHint}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. 梅花易數（姻緣體用占） */}
          <section className="storybook-card p-6 sm:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 mb-4 border-b-2 border-cocoa/15">
              <div>
                <div className="text-xs font-bold text-forest">二、梅花易數（姻緣體用占）</div>
                <h3 className="text-xl sm:text-2xl font-black text-cocoa font-serif mt-0.5">
                  《{reading.plum.origName}》變《{reading.plum.changedName}》
                </h3>
              </div>
              <span className="text-xs font-bold text-brick">{reading.plum.relation.rel}</span>
            </div>

            <p className="text-xs text-cocoa-light mb-4">{reading.plum.calcText}</p>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-4 mb-5">
              <div className="bg-white/85 rounded-2xl border-2 border-cocoa/60 p-3 text-center">
                <div className="text-[11px] font-bold text-cocoa-light">本卦（現況）</div>
                <div className="text-sm sm:text-base font-black text-brick font-serif mt-0.5">
                  {reading.plum.origName}
                </div>
                <MiniHexagramBars
                  lines={reading.plum.origLines}
                  movingIdx={reading.plum.movingLine - 1}
                />
                <div className="text-[11px] text-cocoa-light">
                  {reading.plum.isMovingUpper ? '下體上用' : '上體下用'}
                </div>
              </div>

              <div className="bg-parchment/45 rounded-2xl border-2 border-dashed border-cocoa/45 p-3 text-center">
                <div className="text-[11px] font-bold text-cocoa-light">互卦（過程）</div>
                <div className="text-sm sm:text-base font-black text-forest font-serif mt-0.5">
                  {reading.plum.mutName}
                </div>
                <MiniHexagramBars lines={reading.plum.mutLines} />
                <div className="text-[11px] text-cocoa-light">互動磨合節奏</div>
              </div>

              <div className="bg-white/85 rounded-2xl border-2 border-cocoa/60 p-3 text-center">
                <div className="text-[11px] font-bold text-cocoa-light">變卦（走向）</div>
                <div className="text-sm sm:text-base font-black text-forest font-serif mt-0.5">
                  {reading.plum.changedName}
                </div>
                <MiniHexagramBars lines={reading.plum.changedLines} />
                <div className="text-[11px] text-cocoa-light">關係發展趨勢</div>
              </div>
            </div>

            <div className="space-y-2 text-sm text-cocoa leading-relaxed">
              <p>
                <strong>體卦（自己）：</strong>{reading.plum.tiName}（屬{reading.plum.tiWX}） ／{' '}
                <strong>用卦（對方・緣分）：</strong>{reading.plum.yongName}（屬{reading.plum.yongWX}） —{' '}
                <span className="font-bold text-brick">{reading.plum.relation.rel}</span>（{reading.plum.relation.desc}）
              </p>
              <p>{reading.plum.loveReading}</p>
              <p className="text-xs text-cocoa-light">{reading.plum.timing}</p>
            </div>
          </section>

          {/* 3. 浪漫天使指引卡 + 4. 塔羅牌 + 5. 彩虹卡指引 */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            {/* 3. Romance Angel */}
            <section
              className="storybook-card p-5 flex flex-col justify-between gap-4"
              style={{ background: 'linear-gradient(155deg, #FFFBF0 0%, #FDF1F4 100%)' }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold text-brick">三、浪漫天使指引卡</span>
                  <button
                    type="button"
                    onClick={() => redrawSingle('romance')}
                    className="text-xs font-bold text-cocoa-light hover:text-brick inline-flex items-center gap-1 cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    重抽
                  </button>
                </div>
                <div
                  className="rounded-xl border-2 p-3 text-center mb-4 bg-white/85"
                  style={{ borderColor: reading.romance.accent }}
                >
                  <div className="text-[11px] text-cocoa-light tabular-nums">
                    第 {reading.romance.id} / 44 張
                  </div>
                  <div className="text-xl font-black font-serif text-cocoa mt-1">
                    {reading.romance.titleZh}
                  </div>
                </div>
                <p className="text-sm font-serif font-bold text-cocoa leading-relaxed mb-2">
                  {reading.romance.guidance}
                </p>
                <p className="text-xs sm:text-sm text-cocoa-light leading-relaxed">
                  {reading.romance.detail}
                </p>
              </div>
            </section>

            {/* 4. Tarot */}
            <section className="storybook-card p-5 flex flex-col justify-between gap-4 bg-[#FFF9EC]">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold text-forest">四、塔羅牌（78張）</span>
                  <button
                    type="button"
                    onClick={() => redrawSingle('tarot')}
                    className="text-xs font-bold text-cocoa-light hover:text-brick inline-flex items-center gap-1 cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    重抽
                  </button>
                </div>
                <div className="rounded-xl border-2 border-cocoa/50 p-3 text-center mb-4 bg-white/85">
                  <div className="text-[11px] text-cocoa-light">
                    {reading.tarot.card.suitZh} · {reading.tarot.card.numeral}
                  </div>
                  <div className="text-xl font-black font-serif text-cocoa mt-1">
                    {reading.tarot.card.nameZh}
                  </div>
                  <div className="text-xs font-bold text-brick mt-0.5">
                    {reading.tarot.reversed ? '逆位 Reversed' : '正位 Upright'}
                  </div>
                </div>
                <p className="text-xs font-bold text-forest mb-1">
                  能量主軸：{(reading.tarot.reversed ? reading.tarot.card.reversed : reading.tarot.card.upright).axis}
                </p>
                <p className="text-xs sm:text-sm text-cocoa leading-relaxed">
                  在感情上：{(reading.tarot.reversed ? reading.tarot.card.reversed : reading.tarot.card.upright).love}
                </p>
              </div>
            </section>

            {/* 5. Rainbow Card */}
            <section
              className="storybook-card p-5 flex flex-col justify-between gap-4"
              style={{ backgroundColor: reading.rainbow.softBg }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold" style={{ color: reading.rainbow.hex }}>
                    五、彩虹卡指引（245張）
                  </span>
                  <button
                    type="button"
                    onClick={() => redrawSingle('rainbow')}
                    className="text-xs font-bold text-cocoa-light hover:text-brick inline-flex items-center gap-1 cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    重抽
                  </button>
                </div>
                <div
                  className="rounded-xl border-2 border-cocoa p-3.5 text-center mb-4 text-cream"
                  style={{ backgroundColor: reading.rainbow.hex }}
                >
                  <div className="text-[11px] opacity-90">{reading.rainbow.colorName}</div>
                  <p className="text-sm font-black font-serif leading-relaxed mt-1">
                    「{reading.rainbow.soulQuote}」
                  </p>
                </div>
                <p className="text-xs sm:text-sm text-cocoa leading-relaxed mb-2">
                  <strong>指引：</strong>{reading.rainbow.guidance}
                </p>
                <p className="text-xs sm:text-sm text-cocoa-light leading-relaxed">
                  <strong className="text-cocoa">心靈處方箋：</strong>{reading.rainbow.prescription}
                </p>
              </div>
            </section>
          </div>

          <p className="text-center text-xs text-cocoa-light">
            本份五合一姻緣總盤已收入右上角「占卜手帳」。占卜為心靈陪伴與文化參考，願你的每一份真心都被溫柔接住。
          </p>
        </div>
      )}
    </div>
  );
}
