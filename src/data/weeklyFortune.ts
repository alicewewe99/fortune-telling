export interface DailyForecast {
  day: string;
  shortLabel: string;
  keyword: string;
  rating: number; // 1–5
  mood: string;
  tip: string;
  bestFor: string;
}

export interface WeeklyFortuneReading {
  weekRange: string;
  focusLabel: string;
  themeTitle: string;
  overallEnergy: string;
  summarySentence: string;
  aspects: {
    love: { score: number; text: string };
    work: { score: number; text: string };
    wealth: { score: number; text: string };
    health: { score: number; text: string };
  };
  lucky: {
    color: string;
    colorHex: string;
    direction: string;
    day: string;
    item: string;
  };
  daily: DailyForecast[];
  advice: string;
}

export const FOCUS_OPTIONS = [
  '整體運勢',
  '感情與人際',
  '工作與學業',
  '財運與投資',
  '身心與靈性',
];

const THEMES = [
  {
    title: '微風徐徐・蓄勢萌芽週',
    overall: '這週像清晨推開窗戶迎接微光，許多看似停滯的小事開始有了鬆動的跡象。不必急著一口氣跑完全程，把每天的小步驟做好，好結果會自然累積。',
    summary: '溫柔整理步調，好運會在不經意處發芽。',
    advice: '把一週分成前段「整理釐清」與後段「溫柔推進」，週三之後適合主動發出訊號或安排見面。',
  },
  {
    title: '暖陽照耀・貴人相逢週',
    overall: '人際互動與合作能量特別活躍的一週，你在無意間展現的真誠，會吸引願意伸手幫你的人。勇敢說出你的需求，答案往往比想像中溫暖。',
    summary: '敞開心扉多交流，貴人就在身邊轉角處。',
    advice: '多參加輕鬆的聚會或主動聯繫久未聯絡的朋友，一句簡單的問候可能開啟意想不到的好機會。',
  },
  {
    title: '靜水深流・內在定錨週',
    overall: '本週宇宙邀請你放慢外在追逐的速度，把注意力拉回自己身上。當內心安靜下來，先前讓你猶豫不決的選擇，會自然浮現最清晰的輪廓。',
    summary: '越懂得留白，越能看見真正重要的路。',
    advice: '每天留給自己十五分鐘不被打擾的獨處時間，寫下三件讓自己安心的小事，能快速補滿能量。',
  },
  {
    title: '雲開見日・突破轉折週',
    overall: '之前卡住很久的溝通或計劃，這週有機會迎來新的轉機。別怕偶爾的小插曲，那正是提醒你調整方向、走向更適合位置的路標。',
    summary: '轉角遇見新風景，放下執著便見寬闊。',
    advice: '遇到計畫更動時先深呼吸三秒，用「原來有更好的安排」來看待，你會發現事情往更順的方向走。',
  },
  {
    title: '豐收在望・穩健耕耘週',
    overall: '過往投入的心力開始展現回報，這是一週適合檢視成果、收尾舊案並犒賞自己的時光。你的踏實與細心，會贏得身邊人由衷的信任。',
    summary: '每一份溫柔的堅持，都會開出屬於你的花。',
    advice: '記得把功勞分一份給努力的自己，週末安排一頓喜歡的餐點或小旅行，讓好氣場延續到下週。',
  },
  {
    title: '星光點點・靈感迸發週',
    overall: '創意、直覺與感受力都來到高點！腦中閃過的小點子別急著否定，隨手記錄下來，未來幾週很可能會成為讓你發光的契機。',
    summary: '相信直覺的微光，靈感會帶你走向驚喜。',
    advice: '嘗試走一條沒走過的路、換個咖啡廳工作，小小的環境變化會帶來源源不絕的新想法。',
  },
];

const LOVE_POOL = [
  '適合多傾聽對方的弦外之音，溫柔回應會讓關係迅速升溫；單身者可能在日常場所遇見眼神溫柔的新緣分。',
  '把過去的小心結攤在陽光下輕輕說開，真誠比完美的說辭更能拉近兩顆心的距離。',
  '給彼此一點呼吸與獨立的空間，反而會想起對方最珍貴的好，思念會為感情添上暖色。',
  '這週桃花氣場柔和，微笑與主動打招呼是你的秘密武器，不妨答應朋友的邀約走走看看。',
  '在感情裡別急著猜測對方的答案，先照顧好自己的情緒需求，安定感會自然感染身邊的人。',
  '一起完成一件微小的生活儀式，像是散步、煮湯或看一部老電影，就能讓幸福感滿滿溢出。',
];

const WORK_POOL = [
  '先處理最耗神的核心任務，拆解成三個小步驟逐一完成，效率與成就感都會大大提升。',
  '溝通上記得多加一句「我確認一下你的想法」，能避開大半誤會，也讓團隊更信賴你。',
  '本週適合整理資料與規劃藍圖，把基礎打穩之後，下個月的推進會格外省力順暢。',
  '你的細心會被看見，遇到突發狀況保持冷靜，正是展現可靠實力的好時機。',
  '別把所有責任都往自己身上攬，適時求助或分工，能讓品質更好、自己也不會過勞。',
  '學習新工具或新方法的吸收力很強，花點時間投資腦袋，會有長遠而甜美的回報。',
];

const WEALTH_POOL = [
  '正財運平穩，適合檢視固定支出與訂閱清單，把漏掉的小錢補起來會更有安全感。',
  '這週對「質感與實用」的消費很有眼光，但衝動購物前建議先放購物車三天再決定。',
  '有機會接到額外的小合作、回饋或意外小驚喜，記得先存下一部分作為福氣種子。',
  '投資理財宜採分散與長線思維，別受短期波動影響心情，按原定節奏穩健前行即可。',
  '和朋友聚餐或交流情報時，有機會聽到不錯的理財觀念或省錢小技巧。',
  '適合幫自己訂下一個溫柔的小儲蓄目標，每一次達標都會帶來踏實的滿足感。',
];

const HEALTH_POOL = [
  '注意肩頸與眼睛的放鬆，每工作一小時就起身伸展三分鐘，喝杯溫開水潤潤喉嚨。',
  '睡眠品質是這週的能量關鍵，睡前一小時減少滑手機，換成聽輕音樂或簡單拉筋。',
  '腸胃需要溫柔對待，少喝冰飲、多吃溫熱原型食物，身體會用輕盈感感謝你。',
  '情緒起伏較細膩，到公園曬曬太陽、踩踩草地，讓大自然幫你卸下無形壓力。',
  '體力正在回升，適合安排散步、瑜珈或慢跑等溫和有氧，流點汗心情會豁然開朗。',
  '記得多做深長的腹式呼吸，把吸氣的清甜留住、把緊繃慢慢吐出，整個人會安定許多。',
];

const LUCKY_ITEMS = [
  { color: '蜂蜜金', colorHex: '#E9C46A', direction: '東南方', item: '溫熱柑橘茶' },
  { color: '森林鼠尾草綠', colorHex: '#588157', direction: '正東方', item: '木質小書籤' },
  { color: '暖陶磚紅', colorHex: '#C8553D', direction: '正南方', item: '手寫便利貼' },
  { color: '霧藍湖水', colorHex: '#5B8EA3', direction: '正北方', item: '玻璃隨行杯' },
  { color: '杏仁米白', colorHex: '#DFC9A4', direction: '西南方', item: '棉麻手帕' },
  { color: '薰衣草紫灰', colorHex: '#8E7AA8', direction: '西北方', item: '護手霜或精油' },
];

const DAY_KEYWORDS = [
  { keyword: '整裝出發', mood: '清爽', tip: '列出本週最重要的三件事，把雜念先放一邊。', bestFor: '規劃與整理桌面' },
  { keyword: '細心耕耘', mood: '專注', tip: '按部就班完成手邊細節，會有穩定的踏實感。', bestFor: '專注作業與核對文件' },
  { keyword: '轉折微光', mood: '靈動', tip: '保持彈性，突如其來的小變動可能是好機會。', bestFor: '溝通協調與會議' },
  { keyword: '溫暖連結', mood: '舒心', tip: '主動給信任的人一則訊息，好緣分會回應你。', bestFor: '約會、聚餐與請益' },
  { keyword: '收成放緩', mood: '愉悅', tip: '替一週的努力畫下句點，準時休息獎勵自己。', bestFor: '收尾工作與輕鬆小酌' },
  { keyword: '自在充電', mood: '鬆弛', tip: '讓步調慢到你最舒服的速度，去接觸陽光與植物。', bestFor: '踏青、閱讀與逛市集' },
  { keyword: '靜心蓄能', mood: '安穩', tip: '早點躺進溫暖被窩，帶著平靜迎接新的一週。', bestFor: '冥想、泡澡與寫日記' },
];

const DAY_ALT_TIPS = [
  { keyword: '小步前進', mood: '明朗', tip: '先做最容易開始的一件事，動力會跟著起來。', bestFor: '回覆訊息與開啟新任務' },
  { keyword: '靈感敲門', mood: '好奇', tip: '把腦中閃過的點子寫下來，不用急著完美。', bestFor: '發想、筆記與閱讀' },
  { keyword: '溫柔界線', mood: '篤定', tip: '適時說「我晚點再回覆你」，保護好自己的節奏。', bestFor: '獨立思考與整理優先序' },
  { keyword: '驚喜小禮', mood: '溫暖', tip: '留意身邊微小的善意，記得說聲謝謝。', bestFor: '合作洽談與分享喜悅' },
  { keyword: '輕盈釋懷', mood: '暢快', tip: '放下沒必要的完美主義，做到八十分就很棒了。', bestFor: '創意發想與整理思緒' },
  { keyword: '浪漫漫步', mood: '柔和', tip: '去一個讓你覺得可愛或舒服的角落發呆一會兒。', bestFor: '陪伴自己或重要的人' },
  { keyword: '心安歸零', mood: '平靜', tip: '整理下週穿搭或行程，讓明天的自己少點慌張。', bestFor: '居家整理與靜心伸展' },
];

const WEEK_DAYS = [
  { day: '星期一', shortLabel: '週一' },
  { day: '星期二', shortLabel: '週二' },
  { day: '星期三', shortLabel: '週三' },
  { day: '星期四', shortLabel: '週四' },
  { day: '星期五', shortLabel: '週五' },
  { day: '星期六', shortLabel: '週六' },
  { day: '星期日', shortLabel: '週日' },
];

function getWeekRangeLabel(): string {
  const now = new Date();
  const dayOfWeek = now.getDay() === 0 ? 7 : now.getDay();
  const monday = new Date(now);
  monday.setDate(now.getDate() - dayOfWeek + 1);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  const fmt = (d: Date) => `${d.getMonth() + 1}/${d.getDate()}`;
  return `${monday.getFullYear()} 年 ${fmt(monday)} – ${fmt(sunday)}`;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generateWeeklyFortune(focus: string): WeeklyFortuneReading {
  const theme = pick(THEMES);
  const luckyBase = pick(LUCKY_ITEMS);

  // Pick a lucky day index
  const luckyDayIdx = Math.floor(Math.random() * 7);
  const daily: DailyForecast[] = WEEK_DAYS.map((wd, idx) => {
    const useAlt = Math.random() > 0.5;
    const base = useAlt ? DAY_ALT_TIPS[idx] : DAY_KEYWORDS[idx];
    const rating = idx === luckyDayIdx ? 5 : Math.min(5, Math.max(3, 3 + Math.floor(Math.random() * 3)));
    return {
      day: wd.day,
      shortLabel: wd.shortLabel,
      keyword: base.keyword,
      rating,
      mood: base.mood,
      tip: base.tip,
      bestFor: base.bestFor,
    };
  });

  return {
    weekRange: getWeekRangeLabel(),
    focusLabel: focus,
    themeTitle: theme.title,
    overallEnergy: theme.overall,
    summarySentence: theme.summary,
    aspects: {
      love: { score: 3 + Math.floor(Math.random() * 3), text: pick(LOVE_POOL) },
      work: { score: 3 + Math.floor(Math.random() * 3), text: pick(WORK_POOL) },
      wealth: { score: 3 + Math.floor(Math.random() * 3), text: pick(WEALTH_POOL) },
      health: { score: 3 + Math.floor(Math.random() * 3), text: pick(HEALTH_POOL) },
    },
    lucky: {
      color: luckyBase.color,
      colorHex: luckyBase.colorHex,
      direction: luckyBase.direction,
      day: WEEK_DAYS[luckyDayIdx].day,
      item: luckyBase.item,
    },
    daily,
    advice: theme.advice,
  };
}
