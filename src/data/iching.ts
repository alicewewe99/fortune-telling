export interface TrigramInfo {
  name: string;
  symbol: string;
  nature: string;
  wuxing: string;
  lines: [number, number, number];
  branch: [string, string, string, string, string, string];
  stem: [string, string];
}

// 先天八卦序：1乾 2兌 3離 4震 5巽 6坎 7艮 8坤
// lines 由「初爻到上爻」，1為陽爻，0為陰爻
export const TRIGRAMS: Record<number, TrigramInfo> = {
  1: { name: '乾', symbol: '☰', nature: '天', wuxing: '金', lines: [1, 1, 1], branch: ['子', '寅', '辰', '午', '申', '戌'], stem: ['甲', '壬'] },
  2: { name: '兌', symbol: '☱', nature: '澤', wuxing: '金', lines: [1, 1, 0], branch: ['巳', '卯', '丑', '亥', '酉', '未'], stem: ['丁', '丁'] },
  3: { name: '離', symbol: '☲', nature: '火', wuxing: '火', lines: [1, 0, 1], branch: ['卯', '丑', '亥', '酉', '未', '巳'], stem: ['己', '己'] },
  4: { name: '震', symbol: '☳', nature: '雷', wuxing: '木', lines: [1, 0, 0], branch: ['子', '寅', '辰', '午', '申', '戌'], stem: ['庚', '庚'] },
  5: { name: '巽', symbol: '☴', nature: '風', wuxing: '木', lines: [0, 1, 1], branch: ['丑', '亥', '酉', '未', '巳', '卯'], stem: ['辛', '辛'] },
  6: { name: '坎', symbol: '☵', nature: '水', wuxing: '水', lines: [0, 1, 0], branch: ['寅', '辰', '午', '申', '戌', '子'], stem: ['戊', '戊'] },
  7: { name: '艮', symbol: '☶', nature: '山', wuxing: '土', lines: [0, 0, 1], branch: ['辰', '午', '申', '戌', '子', '寅'], stem: ['丙', '丙'] },
  8: { name: '坤', symbol: '☷', nature: '地', wuxing: '土', lines: [0, 0, 0], branch: ['未', '巳', '卯', '丑', '亥', '酉'], stem: ['乙', '癸'] },
};

export const HEXAGRAM_NAMES: Record<string, string> = {
  '1-1': '乾為天', '1-2': '天澤履', '1-3': '天火同人', '1-4': '天雷無妄', '1-5': '天風姤', '1-6': '天水訟', '1-7': '天山遁', '1-8': '天地否',
  '2-1': '澤天夬', '2-2': '兌為澤', '2-3': '澤火革', '2-4': '澤雷隨', '2-5': '澤風大過', '2-6': '澤水困', '2-7': '澤山咸', '2-8': '澤地萃',
  '3-1': '火天大有', '3-2': '火澤睽', '3-3': '離為火', '3-4': '火雷噬嗑', '3-5': '火風鼎', '3-6': '火水未濟', '3-7': '火山旅', '3-8': '火地晉',
  '4-1': '雷天大壯', '4-2': '雷澤歸妹', '4-3': '雷火豐', '4-4': '震為雷', '4-5': '雷風恆', '4-6': '雷水解', '4-7': '雷山小過', '4-8': '雷地豫',
  '5-1': '風天小畜', '5-2': '風澤中孚', '5-3': '風火家人', '5-4': '風雷益', '5-5': '巽為風', '5-6': '風水渙', '5-7': '風山漸', '5-8': '風地觀',
  '6-1': '水天需', '6-2': '水澤節', '6-3': '水火既濟', '6-4': '水雷屯', '6-5': '水風井', '6-6': '坎為水', '6-7': '水山蹇', '6-8': '水地比',
  '7-1': '山天大畜', '7-2': '山澤損', '7-3': '山火賁', '7-4': '山雷頤', '7-5': '山風蠱', '7-6': '山水蒙', '7-7': '艮為山', '7-8': '山地剝',
  '8-1': '地天泰', '8-2': '地澤臨', '8-3': '地火明夷', '8-4': '地雷復', '8-5': '地風升', '8-6': '地水師', '8-7': '地山謙', '8-8': '坤為地',
};

export const CATEGORIES: { label: string; key: string; rule: string }[] = [
  { label: '感情婚姻', key: '感情婚姻', rule: '男取妻財／女取官鬼' },
  { label: '工作事業', key: '工作', rule: '官鬼' },
  { label: '身體健康', key: '身體健康', rule: '世爻與官鬼' },
  { label: '財運運勢', key: '財運運勢', rule: '妻財' },
  { label: '考試求學', key: '考試求學', rule: '父母' },
  { label: '投資理財', key: '投資', rule: '妻財' },
  { label: '家宅安寧', key: '家宅', rule: '父母' },
  { label: '社會時事', key: '社會', rule: '世應與官鬼' },
  { label: '尋找失物', key: '失物', rule: '妻財（並看伏神）' },
  { label: '自填其他', key: '自填問題', rule: '依問題內容定用神' },
];

export const BRANCH_WUXING: Record<string, string> = {
  子: '水', 丑: '土', 寅: '木', 卯: '木', 辰: '土', 巳: '火',
  午: '火', 未: '土', 申: '金', 酉: '金', 戌: '土', 亥: '水',
};

export const BRANCH_CLASH: Record<string, string> = {
  子: '午', 午: '子', 丑: '未', 未: '丑', 寅: '申', 申: '寅',
  卯: '酉', 酉: '卯', 辰: '戌', 戌: '辰', 巳: '亥', 亥: '巳',
};

export const STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
export const BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
export const SIX_GODS_ORDER = ['青龍', '朱雀', '勾陳', '騰蛇', '白虎', '玄武'];
export const LINE_NAMES = ['初爻', '二爻', '三爻', '四爻', '五爻', '上爻'];

export function getCoinLineInfo(coins: number[]) {
  const heads = coins.filter((c) => c === 1).length;
  if (heads === 3) return { val: 1, moving: true, label: '老陽（○動）', sym: '━━━ ○' };
  if (heads === 2) return { val: 0, moving: false, label: '少陰（靜）', sym: '━　━' };
  if (heads === 1) return { val: 1, moving: false, label: '少陽（靜）', sym: '━━━' };
  return { val: 0, moving: true, label: '老陰（✕動）', sym: '━　━ ✕' };
}

export function linesToTrigramNum(arr3: number[]): number {
  for (let k = 1; k <= 8; k++) {
    const t = TRIGRAMS[k].lines;
    if (t[0] === arr3[0] && t[1] === arr3[1] && t[2] === arr3[2]) return k;
  }
  return 8;
}

export function getWuxingRelation(me: string, other: string) {
  const gen: Record<string, string> = { 木: '火', 火: '土', 土: '金', 金: '水', 水: '木' };
  const ctrl: Record<string, string> = { 木: '土', 土: '水', 水: '火', 火: '金', 金: '木' };
  if (me === other) return { rel: '比和', score: 1, desc: '兩氣相合，平穩助力' };
  if (gen[other] === me) return { rel: '生我（大吉）', score: 2, desc: '得對方相助，順遂省力' };
  if (gen[me] === other) return { rel: '我生（小耗）', score: -1, desc: '需先付出心力或資源' };
  if (ctrl[other] === me) return { rel: '剋我（受阻）', score: -2, desc: '外在壓力較大，宜穩守' };
  if (ctrl[me] === other) return { rel: '我剋（可得）', score: 1, desc: '需努力爭取方能掌控' };
  return { rel: '平', score: 0, desc: '' };
}

export function getSixRelative(palaceWuxing: string, lineWuxing: string): string {
  const gen: Record<string, string> = { 木: '火', 火: '土', 土: '金', 金: '水', 水: '木' };
  const ctrl: Record<string, string> = { 木: '土', 土: '水', 水: '火', 火: '金', 金: '木' };
  if (palaceWuxing === lineWuxing) return '兄弟';
  if (gen[lineWuxing] === palaceWuxing) return '父母';
  if (gen[palaceWuxing] === lineWuxing) return '子孫';
  if (ctrl[lineWuxing] === palaceWuxing) return '官鬼';
  if (ctrl[palaceWuxing] === lineWuxing) return '妻財';
  return '兄弟';
}

export function getXunKong(dayGZ: string): [string, string] {
  if (!dayGZ || dayGZ.length < 2) return ['戌', '亥'];
  const sIdx = STEMS.indexOf(dayGZ[0]);
  const bIdx = BRANCHES.indexOf(dayGZ[1]);
  if (sIdx === -1 || bIdx === -1) return ['戌', '亥'];
  const diff = (bIdx - sIdx + 12) % 12;
  return [BRANCHES[(diff + 10) % 12], BRANCHES[(diff + 11) % 12]];
}

export function getSixGods(dayStem: string): string[] {
  let start = 0;
  if (dayStem === '甲' || dayStem === '乙') start = 0;
  else if (dayStem === '丙' || dayStem === '丁') start = 1;
  else if (dayStem === '戊') start = 2;
  else if (dayStem === '己') start = 3;
  else if (dayStem === '庚' || dayStem === '辛') start = 4;
  else if (dayStem === '壬' || dayStem === '癸') start = 5;
  return Array.from({ length: 6 }, (_, i) => SIX_GODS_ORDER[(start + i) % 6]);
}
