import { useRef, useState } from 'react';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import {
  BRANCH_CLASH,
  BRANCH_WUXING,
  CATEGORIES,
  HEXAGRAM_NAMES,
  LINE_NAMES,
  TRIGRAMS,
  getCoinLineInfo,
  getSixGods,
  getSixRelative,
  getWuxingRelation,
  getXunKong,
  linesToTrigramNum,
} from '../data/iching';
import { HistoryEntry } from '../data/types';

interface Props {
  onToast: (msg: string) => void;
  onSaveHistory: (entry: Omit<HistoryEntry, 'id' | 'timestamp'>) => void;
}

type SystemType = 'coin' | 'plum' | 'time';
type PlumMode = 'num' | 'time' | 'rand';

interface NaJiaRow {
  lineName: string;
  sixGod: string;
  sixRel: string;
  ganzhi: string;
  sym: string;
  shiYing: string;
  tags: string;
}

interface DivinationResult {
  systemBadge: string;
  mainTitle: string;
  category: string;
  dateStr: string;
  calcLines: string[];
  origName: string;
  origLines: number[];
  origMovingIdx: number;
  origMeta: string;
  middleTitle: string;
  middleName: string;
  middleLines: number[] | null;
  middleMeta: string;
  middleInfo?: { palaceWuxing: string; xunKong: string; monthClash: string };
  changedName: string;
  changedLines: number[];
  changedMeta: string;
  naJiaRows?: NaJiaRow[];
  analysis: string[];
  advice: string;
  timing: string;
  summary: string;
}

function HexagramBars({ lines, movingIdx = -1 }: { lines: number[]; movingIdx?: number }) {
  return (
    <div className="flex flex-col-reverse items-center gap-2 my-3">
      {lines.map((val, idx) => {
        const isMoving = idx === movingIdx;
        const barColor = isMoving ? '#C8553D' : '#4A3222';
        return (
          <div key={idx} className="flex items-center justify-center w-full gap-1.5">
            {val === 1 ? (
              <div style={{ width: 92, height: 10, backgroundColor: barColor, borderRadius: 5 }} />
            ) : (
              <div className="flex items-center" style={{ width: 92 }}>
                <div style={{ width: 39, height: 10, backgroundColor: barColor, borderRadius: 5 }} />
                <div style={{ width: 14 }} />
                <div style={{ width: 39, height: 10, backgroundColor: barColor, borderRadius: 5 }} />
              </div>
            )}
            {isMoving && <span className="text-[11px] font-black text-brick">動</span>}
          </div>
        );
      })}
    </div>
  );
}

export function IChingPanel({ onToast, onSaveHistory }: Props) {
  const [category, setCategory] = useState('');
  const [yongShenRule, setYongShenRule] = useState('');
  const [question, setQuestion] = useState('');
  const [gender, setGender] = useState<'男' | '女'>('男');

  const [showPrayer, setShowPrayer] = useState(false);
  const [pDeity, setPDeity] = useState('');
  const [pName, setPName] = useState('');
  const [pBirth, setPBirth] = useState('');
  const [pAddr, setPAddr] = useState('');
  const [prayerText, setPrayerText] = useState('');

  const [system, setSystem] = useState<SystemType>('coin');
  const [plumMode, setPlumMode] = useState<PlumMode>('num');

  // Coin system state (index 0 = 初爻, 5 = 上爻)
  const [coinLines, setCoinLines] = useState<(number[] | null)[]>([null, null, null, null, null, null]);
  const [coinMonthBranch, setCoinMonthBranch] = useState('子月');
  const [coinDayGZ, setCoinDayGZ] = useState('丙寅');

  // Plum blossom state
  const [plumN1, setPlumN1] = useState('');
  const [plumN2, setPlumN2] = useState('');
  const [plumN3, setPlumN3] = useState('');
  const [plumYear, setPlumYear] = useState(7);
  const [plumMonth, setPlumMonth] = useState(11);
  const [plumDay, setPlumDay] = useState(18);
  const [plumHour, setPlumHour] = useState(9);
  const [plumSeason, setPlumSeason] = useState('冬');

  // Time HMS state
  const nowInit = new Date();
  const [hmsH, setHmsH] = useState(nowInit.getHours());
  const [hmsM, setHmsM] = useState(nowInit.getMinutes());
  const [hmsS, setHmsS] = useState(nowInit.getSeconds());

  const [result, setResult] = useState<DivinationResult | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  function selectCategory(key: string, rule: string) {
    setCategory(key);
    setYongShenRule(rule);
  }

  function handleGeneratePrayer() {
    const deity = pDeity.trim() || '諸天聖神與易經先聖';
    const name = pName.trim() || '（請填姓名）';
    const birth = pBirth.trim() || '（請填生辰）';
    const addr = pAddr.trim() || '（現居地）';
    const q = question.trim() || '心中所惑之事';
    setPrayerText(
      `伏以，\n恭請 ${deity} 慈悲鑑察。\n\n信士／信女 ${name}，生於 ${birth}，現居 ${addr}。\n今誠心虔意，為「${q}」一事迷惘，\n伏祈指點迷津，賜下明卦，指示吉凶與行事方向，\n令信士／信女能心安順行。謹此拜請！`,
    );
  }

  function manualSetLine(idx: number, headsCount: number) {
    const arr = [0, 0, 0];
    for (let k = 0; k < headsCount; k++) arr[k] = 1;
    setCoinLines((prev) => prev.map((v, i) => (i === idx ? arr : v)));
  }

  function tossOneLine() {
    const nextIdx = coinLines.findIndex((x) => x === null);
    if (nextIdx === -1) {
      onToast('六爻已全數擲滿囉！請點擊「開始解卦」');
      return;
    }
    const tossed = [Math.round(Math.random()), Math.round(Math.random()), Math.round(Math.random())];
    setCoinLines((prev) => prev.map((v, i) => (i === nextIdx ? tossed : v)));
  }

  function tossAllLines() {
    const all = Array.from({ length: 6 }, () => [
      Math.round(Math.random()),
      Math.round(Math.random()),
      Math.round(Math.random()),
    ]);
    setCoinLines(all);
    onToast('六爻已代擲完成！');
  }

  function resetCoinLines() {
    setCoinLines([null, null, null, null, null, null]);
  }

  function fillCurrentHMS() {
    const now = new Date();
    setHmsH(now.getHours());
    setHmsM(now.getMinutes());
    setHmsS(now.getSeconds());
    onToast('已帶入當下點分秒');
  }

  function buildPlumOrTime(
    sysLabel: string,
    q: string,
    upper: number,
    lower: number,
    moving: number,
    calcText: string,
    dateStr: string,
  ): DivinationResult {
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
    const rel = getWuxingRelation(tiWX, yongWX);

    return {
      systemBadge: sysLabel,
      mainTitle: `《${origName}》變《${changedName}》`,
      category,
      dateStr,
      calcLines: [`問事：${q}`, `計算過程：${calcText}`],
      origName,
      origLines,
      origMovingIdx: moving - 1,
      origMeta: isMovingUpper ? '下卦為體／上卦為用' : '上卦為體／下卦為用',
      middleTitle: '互卦（過程）',
      middleName: mutName,
      middleLines: mutLines,
      middleMeta: `上${TRIGRAMS[mutUpperNum].name}下${TRIGRAMS[mutLowerNum].name}`,
      changedName,
      changedLines,
      changedMeta: `上${TRIGRAMS[cUpperNum].name}下${TRIGRAMS[cLowerNum].name}`,
      analysis: [
        `體卦為 ${TRIGRAMS[tiNum].name}（五行屬${tiWX}），代表你自己；用卦為 ${TRIGRAMS[yongNum].name}（五行屬${yongWX}），代表所問之事。`,
        `體用關係：用卦對體卦為「${rel.rel}」—— ${rel.desc}。`,
        `過程看互卦《${mutName}》，結果看變卦《${changedName}》；目前月令為${plumSeason}，請參考體卦五行在當季的旺相休囚。`,
      ],
      advice: `以「${rel.rel}」的氣場來看，對於「${q}」，${
        rel.score >= 1
          ? '整體助力不錯，保持信心、順勢推進即可！'
          : '過程中可能需要多一點耐心與緩衝，先顧好自己的步調，避免操之過急。'
      }`,
      timing: `（推估）依體用卦數參考：近期可留意與數字 ${tiNum}、${yongNum} 相關的日期或天數（例如 ${tiNum + yongNum} 天內），作為事情出現轉折的觀察點。`,
      summary: rel.score >= 1 ? '順勢而行遇暖光，好消息正在路上。' : '放慢腳步理思緒，轉角自會見晴天。',
    };
  }

  function performDivination() {
    if (!category) {
      onToast('請先在「步驟 1」選擇要問的類別喔！');
      return;
    }
    const q = question.trim() || `${category}運勢`;
    const dateStr = new Date().toLocaleString('zh-TW', { hour12: false });
    let nextResult: DivinationResult;

    if (system === 'coin') {
      let activeCoins = coinLines.map((c) => c);
      if (activeCoins.some((x) => x === null)) {
        onToast('六爻尚未擲滿，先為你補齊剩餘爻位');
        activeCoins = activeCoins.map(
          (x) => x ?? [Math.round(Math.random()), Math.round(Math.random()), Math.round(Math.random())],
        );
        setCoinLines(activeCoins);
      }
      const finalized = activeCoins as number[][];
      const monthB = (coinMonthBranch || '子月').replace('月', '');
      const dayGZ = coinDayGZ || '丙寅';
      const dayStem = dayGZ[0] || '丙';
      const dayBranch = dayGZ[1] || '寅';
      const xunKong = getXunKong(dayGZ);
      const sixGods = getSixGods(dayStem);

      const origLines = finalized.map((c) => getCoinLineInfo(c).val);
      const movingIndices: number[] = [];
      finalized.forEach((c, i) => {
        if (getCoinLineInfo(c).moving) movingIndices.push(i);
      });
      const changedLines = origLines.map((v, i) => (movingIndices.includes(i) ? (v === 1 ? 0 : 1) : v));

      const lowerNum = linesToTrigramNum(origLines.slice(0, 3));
      const upperNum = linesToTrigramNum(origLines.slice(3, 6));
      const cLowerNum = linesToTrigramNum(changedLines.slice(0, 3));
      const cUpperNum = linesToTrigramNum(changedLines.slice(3, 6));

      const origName = HEXAGRAM_NAMES[`${upperNum}-${lowerNum}`] || '未知名';
      const changedName = HEXAGRAM_NAMES[`${cUpperNum}-${cLowerNum}`] || '未知名';
      const palaceWuxing = TRIGRAMS[upperNum].wuxing;
      const shiPos = movingIndices.length > 0 ? 5 : 4;
      const yingPos = (shiPos + 3) % 6;

      const resolvedRule = category === '感情婚姻' ? (gender === '男' ? '妻財' : '官鬼') : yongShenRule;

      const naJiaRows: NaJiaRow[] = [];
      for (let i = 5; i >= 0; i--) {
        const tri = i < 3 ? TRIGRAMS[lowerNum] : TRIGRAMS[upperNum];
        const branch = tri.branch[i];
        const stem = i < 3 ? tri.stem[0] : tri.stem[1];
        const bw = BRANCH_WUXING[branch];
        const rel = getSixRelative(palaceWuxing, bw);
        const info = getCoinLineInfo(finalized[i]);
        const tags: string[] = [];
        if (xunKong.includes(branch)) tags.push('旬空');
        if (BRANCH_CLASH[monthB] === branch) tags.push('月破');
        if (BRANCH_CLASH[dayBranch] === branch) tags.push('日沖');
        if (info.moving) tags.push('動');

        naJiaRows.push({
          lineName: LINE_NAMES[i],
          sixGod: sixGods[i],
          sixRel: rel,
          ganzhi: `${stem}${branch}${bw}`,
          sym: info.sym,
          shiYing: i === shiPos ? '世' : i === yingPos ? '應' : '',
          tags: tags.join('・') || '-',
        });
      }

      nextResult = {
        systemBadge: '金錢卦（六爻納甲）',
        mainTitle: `《${origName}》之《${changedName}》`,
        category,
        dateStr,
        calcLines: [
          `問事：${q}`,
          `問卦月建：${monthB}月 ／ 日干支：${dayGZ} ／ 旬空：${xunKong.join('、')}`,
          `動爻位置：${movingIndices.length ? movingIndices.map((i) => `第${i + 1}爻`).join('、') : '靜卦（無動爻）'}`,
        ],
        origName,
        origLines,
        origMovingIdx: movingIndices[0] ?? -1,
        origMeta: `上${TRIGRAMS[upperNum].name}下${TRIGRAMS[lowerNum].name}`,
        middleTitle: '用神基準',
        middleName: resolvedRule,
        middleLines: null,
        middleInfo: {
          palaceWuxing,
          xunKong: xunKong.join(''),
          monthClash: BRANCH_CLASH[monthB] || '無',
        },
        middleMeta: `日沖：${BRANCH_CLASH[dayBranch] || '無'}`,
        changedName,
        changedLines,
        changedMeta: `上${TRIGRAMS[cUpperNum].name}下${TRIGRAMS[cLowerNum].name}`,
        naJiaRows,
        analysis: [
          `本次以「${resolvedRule}」為用神。卦中動爻有 ${movingIndices.length} 個，${
            movingIndices.length
              ? '代表事情正在醞釀變化，需留意動爻對用神的生剋牽引。'
              : '為六爻安靜之卦，宜看世應與月令、日辰的生扶。'
          }`,
          `日干支 ${dayGZ} 旬空在 ${xunKong.join('、')}；若用神落空或遇月破，短期內進展較慢，需待出空、填實之時。`,
        ],
        advice: `整體卦象顯示目前處於「先整頓、再前進」的節奏。面對「${q}」，建議先穩住手邊基本功，別急著做一次性的大幅度更動，多與信任的長輩或夥伴確認細節，事情會自然朝有利的方向轉動。`,
        timing: `（推估）若卦中有動爻，可留意近期逢「${xunKong[0]}」或「${dayBranch}」之日；若求中長期變化，則可觀察未來 1～3 個月內的節氣轉換點。`,
        summary: '靜心紮根蓄能量，待風吹起自然成。',
      };
    } else if (system === 'plum') {
      let upper = 1;
      let lower = 1;
      let moving = 1;
      let calcText = '';
      if (plumMode === 'num') {
        const n1 = parseInt(plumN1, 10) || Math.floor(Math.random() * 90) + 10;
        const n2 = parseInt(plumN2, 10) || Math.floor(Math.random() * 90) + 10;
        const mSum = plumN3.trim() ? parseInt(plumN3, 10) : n1 + n2;
        upper = n1 % 8 === 0 ? 8 : n1 % 8;
        lower = n2 % 8 === 0 ? 8 : n2 % 8;
        moving = mSum % 6 === 0 ? 6 : mSum % 6;
        calcText = `數字起卦：上卦 ${n1} ÷ 8 餘 ${upper}（${TRIGRAMS[upper].name}）；下卦 ${n2} ÷ 8 餘 ${lower}（${TRIGRAMS[lower].name}）；動爻 ${mSum} ÷ 6 餘 ${moving}（第 ${moving} 爻動）。`;
      } else if (plumMode === 'time') {
        const sumUp = plumYear + plumMonth + plumDay;
        const sumAll = sumUp + plumHour;
        upper = sumUp % 8 === 0 ? 8 : sumUp % 8;
        lower = sumAll % 8 === 0 ? 8 : sumAll % 8;
        moving = sumAll % 6 === 0 ? 6 : sumAll % 6;
        calcText = `農曆時間起卦：上卦 (${plumYear}+${plumMonth}+${plumDay})=${sumUp} ÷ 8 餘 ${upper}（${TRIGRAMS[upper].name}）；下卦 (${sumUp}+${plumHour})=${sumAll} ÷ 8 餘 ${lower}（${TRIGRAMS[lower].name}）；動爻 ${sumAll} ÷ 6 餘 ${moving}（第 ${moving} 爻動）。`;
      } else {
        upper = Math.floor(Math.random() * 8) + 1;
        lower = Math.floor(Math.random() * 8) + 1;
        moving = Math.floor(Math.random() * 6) + 1;
        calcText = `隨機感應起卦：上卦 ${upper}（${TRIGRAMS[upper].name}），下卦 ${lower}（${TRIGRAMS[lower].name}），動爻第 ${moving} 爻。`;
      }
      nextResult = buildPlumOrTime('梅花易數', q, upper, lower, moving, calcText, dateStr);
    } else {
      const upper = hmsH % 8 === 0 ? 8 : hmsH % 8;
      const lower = hmsM % 8 === 0 ? 8 : hmsM % 8;
      const sum = hmsH + hmsM + hmsS;
      const moving = sum % 6 === 0 ? 6 : sum % 6;
      const calcText = `24小時制時間取卦（${hmsH}點 ${hmsM}分 ${hmsS}秒）：上卦 ${hmsH} ÷ 8 餘 ${upper}（${TRIGRAMS[upper].name}）；下卦 ${hmsM} ÷ 8 餘 ${lower}（${TRIGRAMS[lower].name}）；變爻 (${hmsH}+${hmsM}+${hmsS})=${sum} ÷ 6 餘 ${moving}（第 ${moving} 爻動）。`;
      nextResult = buildPlumOrTime('時間取卦（點分秒）', q, upper, lower, moving, calcText, dateStr);
    }

    setResult(nextResult);
    onSaveHistory({
      mode: 'iching',
      modeLabel: `易經・${nextResult.systemBadge}`,
      title: nextResult.mainTitle,
      summary: nextResult.summary,
      detail: `問事：${q}`,
    });

    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }

  return (
    <div className="space-y-6">
      {/* Step 1 */}
      <section className="storybook-card p-5 sm:p-6">
        <div className="flex items-center gap-2.5 mb-4">
          <span className="bg-gold text-cocoa border-2 border-cocoa rounded-full w-8 h-8 flex items-center justify-center font-black shrink-0">
            1
          </span>
          <h2 className="text-xl font-black text-cocoa font-serif">想問什麼事呢？（先定用神）</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-4">
          {CATEGORIES.map((cat) => {
            const active = category === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => selectCategory(cat.key, cat.rule)}
                className={`storybook-btn py-2.5 px-2 text-sm whitespace-nowrap ${
                  active ? 'bg-forest text-cream' : 'bg-cream text-cocoa hover:bg-parchment'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-cocoa mb-1">具體想問的問題</label>
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="例如：近期換工作是否順利？"
              className="storybook-input w-full px-4 py-2.5 text-sm"
            />
          </div>
          {category === '感情婚姻' && (
            <div>
              <label className="block text-sm font-bold text-cocoa mb-1">感情問卦性別（金錢卦取用神用）</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as '男' | '女')}
                className="storybook-input w-full px-4 py-2.5 text-sm"
              >
                <option value="男">男（以妻財為用神）</option>
                <option value="女">女（以官鬼為用神）</option>
              </select>
            </div>
          )}
        </div>

        {/* Prayer section */}
        <div className="mt-4 pt-4 border-t-2 border-dashed border-cocoa/25">
          <button
            type="button"
            onClick={() => setShowPrayer((v) => !v)}
            className="text-sm font-bold text-brick hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            {showPrayer ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            展開／收合「拜請文」（選填）
          </button>

          {showPrayer && (
            <div className="mt-3 bg-parchment/60 p-4 rounded-2xl border-2 border-cocoa/35">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                <input
                  type="text"
                  value={pDeity}
                  onChange={(e) => setPDeity(e.target.value)}
                  placeholder="敬請神明（例：文昌帝君、關聖帝君）"
                  className="storybook-input px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  value={pName}
                  onChange={(e) => setPName(e.target.value)}
                  placeholder="弟子／信女姓名"
                  className="storybook-input px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  value={pBirth}
                  onChange={(e) => setPBirth(e.target.value)}
                  placeholder="農曆生辰（例：民國85年5月初3）"
                  className="storybook-input px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  value={pAddr}
                  onChange={(e) => setPAddr(e.target.value)}
                  placeholder="現居地（例：南投縣草屯鎮）"
                  className="storybook-input px-3 py-2 text-sm"
                />
              </div>
              <button
                type="button"
                onClick={handleGeneratePrayer}
                className="storybook-btn bg-gold text-cocoa px-4 py-1.5 text-sm"
              >
                產生拜請文
              </button>
              {prayerText && (
                <div className="mt-3 p-3 bg-white/85 rounded-xl border-2 border-cocoa/30 text-sm leading-relaxed whitespace-pre-line font-serif">
                  {prayerText}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Step 2 */}
      <section className="storybook-card p-5 sm:p-6">
        <div className="flex items-center gap-2.5 mb-4">
          <span className="bg-gold text-cocoa border-2 border-cocoa rounded-full w-8 h-8 flex items-center justify-center font-black shrink-0">
            2
          </span>
          <h2 className="text-xl font-black text-cocoa font-serif">選擇起卦系統（三套獨立，絕不混用）</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          {(
            [
              { key: 'coin', title: '金錢卦', sub: '六爻納甲・銅錢六擲' },
              { key: 'plum', title: '梅花易數', sub: '數字／時間／隨機・體用生剋' },
              { key: 'time', title: '時間取卦', sub: '24小時制・點分秒獨立起卦' },
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setSystem(item.key)}
              className={`storybook-btn py-3 px-4 flex flex-col items-center ${
                system === item.key ? 'bg-brick text-cream' : 'bg-cream text-cocoa hover:bg-parchment'
              }`}
            >
              <span className="text-base font-black">{item.title}</span>
              <span className="text-xs opacity-90 font-normal mt-0.5">{item.sub}</span>
            </button>
          ))}
        </div>

        {/* Coin Panel */}
        {system === 'coin' && (
          <div>
            <div className="bg-parchment/70 p-4 rounded-2xl border-2 border-cocoa/25 mb-4">
              <p className="text-sm font-bold text-cocoa mb-1">規則說明：由「初爻（最底）」開始往上擲滿六爻。</p>
              <p className="text-xs text-cocoa-light leading-relaxed">
                三正＝老陽（動 ○）、兩正一反＝少陰（靜 --）、一正兩反＝少陽（靜 —）、三反＝老陰（動 ✕）
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              <div>
                <label className="block text-xs font-bold text-cocoa mb-1">問卦日「月建」（例如：子月、丑月）</label>
                <input
                  type="text"
                  value={coinMonthBranch}
                  onChange={(e) => setCoinMonthBranch(e.target.value)}
                  placeholder="例：子月"
                  className="storybook-input w-full px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-cocoa mb-1">問卦日「日干支」（例如：甲子、乙丑）</label>
                <input
                  type="text"
                  value={coinDayGZ}
                  onChange={(e) => setCoinDayGZ(e.target.value)}
                  placeholder="例：丙寅"
                  className="storybook-input w-full px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="space-y-2 mb-4">
              {[5, 4, 3, 2, 1, 0].map((i) => {
                const c = coinLines[i];
                const info = c ? getCoinLineInfo(c) : null;
                return (
                  <div
                    key={i}
                    className="flex flex-wrap items-center justify-between gap-2 bg-white/85 border-2 border-cocoa/25 rounded-xl px-3 py-2 text-sm"
                  >
                    <div className="font-bold text-cocoa w-11">{LINE_NAMES[i]}</div>
                    <div className="flex gap-1.5 items-center min-w-[92px]">
                      {c ? (
                        c.map((v, idx) => (
                          <span
                            key={idx}
                            className={`inline-flex items-center justify-center w-6 h-6 rounded-full border-2 border-cocoa text-xs font-bold ${
                              v === 1 ? 'bg-gold text-cocoa' : 'bg-parchment text-cocoa-light'
                            }`}
                          >
                            {v === 1 ? '正' : '反'}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-cocoa-light/65">尚未擲出</span>
                      )}
                    </div>
                    <div
                      className={`text-xs font-bold w-24 text-right ${
                        info?.moving ? 'text-brick' : 'text-forest'
                      }`}
                    >
                      {info ? info.label : '—'}
                    </div>
                    <div className="flex gap-1">
                      {[3, 2, 1, 0].map((h) => (
                        <button
                          key={h}
                          type="button"
                          onClick={() => manualSetLine(i, h)}
                          className="text-[11px] font-bold px-2 py-1 rounded-lg bg-parchment border border-cocoa/35 hover:bg-gold transition-colors cursor-pointer"
                        >
                          {h}正
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-3 justify-center">
              <button
                type="button"
                onClick={tossOneLine}
                className="storybook-btn bg-gold text-cocoa px-5 py-2.5 text-sm"
              >
                代擲下一爻
              </button>
              <button
                type="button"
                onClick={tossAllLines}
                className="storybook-btn bg-forest text-cream px-5 py-2.5 text-sm"
              >
                一鍵代擲六爻
              </button>
              <button
                type="button"
                onClick={resetCoinLines}
                className="storybook-btn bg-cream text-cocoa px-4 py-2.5 text-sm inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                重置
              </button>
            </div>
          </div>
        )}

        {/* Plum Blossom Panel */}
        {system === 'plum' && (
          <div>
            <div className="bg-parchment/70 p-4 rounded-2xl border-2 border-cocoa/25 mb-4 text-xs text-cocoa-light leading-relaxed">
              <strong className="text-cocoa text-sm">先天八卦數：</strong>
              乾1、兌2、離3、震4、巽5、坎6、艮7、坤8。先定上卦、再裝下卦；除八取餘（餘0作8），動爻除六取餘（餘0作6）。
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {(
                [
                  { key: 'num', label: '數字起卦' },
                  { key: 'time', label: '農曆時間起卦' },
                  { key: 'rand', label: '隨機起卦' },
                ] as const
              ).map((m) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => setPlumMode(m.key)}
                  className={`storybook-btn px-4 py-1.5 text-sm ${
                    plumMode === m.key ? 'bg-gold text-cocoa' : 'bg-cream text-cocoa'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {plumMode === 'num' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                <div>
                  <label className="block text-xs font-bold mb-1">第一數（上卦）</label>
                  <input
                    type="number"
                    value={plumN1}
                    onChange={(e) => setPlumN1(e.target.value)}
                    placeholder="例：12"
                    className="storybook-input w-full px-3 py-2 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">第二數（下卦）</label>
                  <input
                    type="number"
                    value={plumN2}
                    onChange={(e) => setPlumN2(e.target.value)}
                    placeholder="例：25"
                    className="storybook-input w-full px-3 py-2 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">第三數（動爻，選填）</label>
                  <input
                    type="number"
                    value={plumN3}
                    onChange={(e) => setPlumN3(e.target.value)}
                    placeholder="不填則取前兩數和"
                    className="storybook-input w-full px-3 py-2 text-sm tabular-nums"
                  />
                </div>
              </div>
            )}

            {plumMode === 'time' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                <div>
                  <label className="block text-xs font-bold mb-1">年支數 (子1~亥12)</label>
                  <input
                    type="number"
                    min={1}
                    max={12}
                    value={plumYear}
                    onChange={(e) => setPlumYear(Number(e.target.value) || 1)}
                    className="storybook-input w-full px-3 py-2 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">農曆月數 (1~12)</label>
                  <input
                    type="number"
                    min={1}
                    max={12}
                    value={plumMonth}
                    onChange={(e) => setPlumMonth(Number(e.target.value) || 1)}
                    className="storybook-input w-full px-3 py-2 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">農曆日數 (1~30)</label>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    value={plumDay}
                    onChange={(e) => setPlumDay(Number(e.target.value) || 1)}
                    className="storybook-input w-full px-3 py-2 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">時辰數 (子1~亥12)</label>
                  <input
                    type="number"
                    min={1}
                    max={12}
                    value={plumHour}
                    onChange={(e) => setPlumHour(Number(e.target.value) || 1)}
                    className="storybook-input w-full px-3 py-2 text-sm tabular-nums"
                  />
                </div>
              </div>
            )}

            {plumMode === 'rand' && (
              <div className="text-center p-4 bg-white/65 rounded-2xl border-2 border-dashed border-cocoa/30 mb-4 text-sm text-cocoa">
                靜心默念所問之事三秒，點擊下方「開始解卦」將為你隨機感應上下卦與動爻。
              </div>
            )}

            <div className="text-xs text-cocoa-light flex flex-wrap items-center gap-2">
              <label className="font-bold text-cocoa">當前月令（看卦氣旺衰用）：</label>
              <select
                value={plumSeason}
                onChange={(e) => setPlumSeason(e.target.value)}
                className="storybook-input px-3 py-1.5 text-xs"
              >
                <option value="冬">冬（水旺、金相、木休、火囚、土死）</option>
                <option value="春">春（木旺、水相、火休、土囚、金死）</option>
                <option value="夏">夏（火旺、木相、土休、金囚、水死）</option>
                <option value="秋">秋（金旺、土相、水休、木囚、火死）</option>
                <option value="四季月">四季月（土旺、金相、火休、水囚、木死）</option>
              </select>
            </div>
          </div>
        )}

        {/* Time HMS Panel */}
        {system === 'time' && (
          <div>
            <div className="bg-parchment/70 p-4 rounded-2xl border-2 border-cocoa/25 mb-4 text-xs text-cocoa-light leading-relaxed space-y-0.5">
              <p className="text-cocoa font-bold text-sm mb-1">獨立規則（與梅花時間法不同）：使用 24 小時制「點、分、秒」</p>
              <p>上卦＝點數 ÷ 8 取餘（餘 0 作 8 坤）</p>
              <p>下卦＝分數 ÷ 8 取餘（餘 0 作 8 坤）</p>
              <p>變爻＝（點＋分＋秒）÷ 6 取餘（餘 0 作六爻）</p>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4">
              <div>
                <label className="block text-xs font-bold mb-1">點 (0~23)</label>
                <input
                  type="number"
                  min={0}
                  max={23}
                  value={hmsH}
                  onChange={(e) => setHmsH(Math.max(0, Math.min(23, Number(e.target.value) || 0)))}
                  className="storybook-input w-full px-3 py-2 text-center text-lg font-bold tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">分 (0~59)</label>
                <input
                  type="number"
                  min={0}
                  max={59}
                  value={hmsM}
                  onChange={(e) => setHmsM(Math.max(0, Math.min(59, Number(e.target.value) || 0)))}
                  className="storybook-input w-full px-3 py-2 text-center text-lg font-bold tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">秒 (0~59)</label>
                <input
                  type="number"
                  min={0}
                  max={59}
                  value={hmsS}
                  onChange={(e) => setHmsS(Math.max(0, Math.min(59, Number(e.target.value) || 0)))}
                  className="storybook-input w-full px-3 py-2 text-center text-lg font-bold tabular-nums"
                />
              </div>
            </div>

            <div className="text-center">
              <button
                type="button"
                onClick={fillCurrentHMS}
                className="storybook-btn bg-gold text-cocoa px-5 py-2 text-sm"
              >
                帶入當下點分秒
              </button>
            </div>
          </div>
        )}

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={performDivination}
            className="storybook-btn bg-brick text-cream text-base sm:text-lg px-10 py-3.5 warm-glow"
          >
            誠心起卦・開始解卦
          </button>
        </div>
      </section>

      {/* Result */}
      {result && (
        <section ref={resultRef} className="storybook-card p-6 sm:p-8 animate-slip-rise">
          <div className="flex flex-wrap items-end justify-between gap-2 pb-4 mb-6 border-b-2 border-cocoa/15">
            <div>
              <p className="text-xs font-bold text-brick mb-1">{result.systemBadge}</p>
              <h2 className="text-2xl sm:text-3xl font-black text-cocoa font-serif">{result.mainTitle}</h2>
            </div>
            <div className="text-right text-xs text-cocoa-light tabular-nums">
              <div className="font-bold text-forest text-sm">問事類別：{result.category}</div>
              <div>{result.dateStr}</div>
            </div>
          </div>

          <div className="mb-6 bg-parchment/55 p-4 rounded-2xl border border-cocoa/25">
            <h3 className="font-black text-cocoa text-base mb-2">1. 起卦方式與計算過程</h3>
            <div className="text-sm leading-relaxed text-cocoa space-y-1">
              {result.calcLines.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-black text-cocoa text-base mb-3">2. 本卦與變卦卦名・卦象</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
              <div className="bg-white/85 p-4 rounded-2xl border-2 border-cocoa/80 text-center flex flex-col justify-between">
                <div className="text-xs font-bold text-cocoa-light">本卦</div>
                <div className="text-xl font-black text-brick mt-1 font-serif">{result.origName}</div>
                <HexagramBars lines={result.origLines} movingIdx={result.origMovingIdx} />
                <div className="text-xs text-cocoa-light">{result.origMeta}</div>
              </div>

              <div className="bg-parchment/45 p-4 rounded-2xl border-2 border-dashed border-cocoa/45 text-center flex flex-col justify-between">
                <div className="text-xs font-bold text-cocoa-light">{result.middleTitle}</div>
                <div className="text-lg font-black text-forest mt-1 font-serif">{result.middleName}</div>
                {result.middleLines ? (
                  <HexagramBars lines={result.middleLines} />
                ) : result.middleInfo ? (
                  <div className="text-sm text-cocoa-light py-4 space-y-1">
                    <div>
                      八宮五行：<strong className="text-cocoa">{result.middleInfo.palaceWuxing}</strong>
                    </div>
                    <div>
                      旬空：<strong className="text-cocoa">{result.middleInfo.xunKong}</strong>
                    </div>
                    <div>
                      月破：<strong className="text-cocoa">{result.middleInfo.monthClash}</strong>
                    </div>
                  </div>
                ) : null}
                <div className="text-xs text-cocoa-light">{result.middleMeta}</div>
              </div>

              <div className="bg-white/85 p-4 rounded-2xl border-2 border-cocoa/80 text-center flex flex-col justify-between">
                <div className="text-xs font-bold text-cocoa-light">變卦</div>
                <div className="text-xl font-black text-forest mt-1 font-serif">{result.changedName}</div>
                <HexagramBars lines={result.changedLines} />
                <div className="text-xs text-cocoa-light">{result.changedMeta}</div>
              </div>
            </div>
          </div>

          {result.naJiaRows && (
            <div className="mb-6 overflow-x-auto">
              <h4 className="font-bold text-cocoa text-sm mb-2">六爻納甲裝卦明細（自上六爻至初爻）</h4>
              <table className="w-full text-xs sm:text-sm border-collapse border-2 border-cocoa rounded-xl overflow-hidden bg-white tabular-nums">
                <thead className="bg-parchment text-cocoa">
                  <tr>
                    <th className="border border-cocoa/40 p-2">爻位</th>
                    <th className="border border-cocoa/40 p-2">六神</th>
                    <th className="border border-cocoa/40 p-2">六親</th>
                    <th className="border border-cocoa/40 p-2">納甲干支</th>
                    <th className="border border-cocoa/40 p-2">本卦爻象</th>
                    <th className="border border-cocoa/40 p-2">世應</th>
                    <th className="border border-cocoa/40 p-2">狀態標記</th>
                  </tr>
                </thead>
                <tbody className="text-center">
                  {result.naJiaRows.map((row) => (
                    <tr key={row.lineName}>
                      <td className="border border-cocoa/30 p-2 font-bold">{row.lineName}</td>
                      <td className="border border-cocoa/30 p-2">{row.sixGod}</td>
                      <td className="border border-cocoa/30 p-2 font-bold text-forest">{row.sixRel}</td>
                      <td className="border border-cocoa/30 p-2">{row.ganzhi}</td>
                      <td className="border border-cocoa/30 p-2 font-mono">{row.sym}</td>
                      <td className="border border-cocoa/30 p-2 font-bold text-brick">{row.shiYing}</td>
                      <td className="border border-cocoa/30 p-2 text-xs text-brick font-bold">{row.tags}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-parchment/40 p-4 rounded-2xl border border-cocoa/25">
              <h3 className="font-black text-cocoa text-base mb-2">3. 用神與體用分析</h3>
              <div className="text-sm leading-relaxed space-y-1.5">
                {result.analysis.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>

            <div className="bg-white/85 p-4 rounded-2xl border border-cocoa/25">
              <h3 className="font-black text-cocoa text-base mb-2">4. 吉凶判斷與溫柔建議</h3>
              <p className="text-sm leading-relaxed">{result.advice}</p>
            </div>
          </div>

          <div className="mb-6 bg-gold/25 p-4 rounded-2xl border-2 border-gold-deep/50">
            <h3 className="font-black text-cocoa text-base mb-1">5. 應期提示（推估）</h3>
            <p className="text-sm leading-relaxed text-cocoa">{result.timing}</p>
          </div>

          <div className="bg-forest text-cream p-5 rounded-2xl border-2 border-cocoa text-center mb-4">
            <div className="text-xs opacity-90 mb-1">一句總結</div>
            <div className="text-lg sm:text-xl font-black font-serif tracking-wide">{result.summary}</div>
          </div>

          <p className="text-center text-xs text-cocoa-light">
            本結果已自動收入右上角「占卜手帳」，方便日後回顧對照。占卜為文化參考，重大決定請另尋專業意見。
          </p>
        </section>
      )}
    </div>
  );
}
