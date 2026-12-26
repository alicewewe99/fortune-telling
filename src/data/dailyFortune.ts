export interface DailyAspect {
  score: number;
  text: string;
}

export interface DailyFortuneReading {
  dateLabel: string;
  weekdayLabel: string;
  focusLabel: string;
  themeTitle: string;
  overallEnergy: string;
  overallScore: number;
  summarySentence: string;
  aspects: {
    love: DailyAspect;
    work: DailyAspect;
    wealth: DailyAspect;
    health: DailyAspect;
  };
  periods: {
    morning: { label: string; tip: string };
    afternoon: { label: string; tip: string };
    evening: { label: string; tip: string };
  };
  lucky: {
    color: string;
    colorHex: string;
    number: string;
    direction: string;
    item: string;
    doText: string;
    avoidText: string;
  };
}

export const DAILY_FOCUS_OPTIONS = [
  '整體運勢',
  '愛情與人際',
  '工作與學業',
  '財運與理財',
  '身心與能量',
];

const DAILY_THEMES = [
  {
    title: '晨光清朗・順心開展日',
    overall: '今天的氣場像剛推開窗的早晨，空氣裡有股清爽的流動感。先前有點拖延的小事，今天做起來會特別順手，適合帶著微笑把重要的事情優雅推進。',
    summary: '保持輕盈與專注，好消息正在路邊等你遇見。',
  },
  {
    title: '暖陽微煦・貴人輕叩門',
    overall: '人際溫度特別柔和的一天！你的真誠與細心很容易被身邊人看見，適時開口討論或請求一點協助，往往能獲得超出預期的善意回應。',
    summary: '多給世界一個微笑，溫柔會用雙倍的方式回來。',
  },
  {
    title: '靜水沉澱・直覺發亮日',
    overall: '今天適合把腳步放慢半拍，不要急著被外界的急躁帶著走。當你安靜下來整理思緒，那個一直找不到的靈感或答案會自己悄悄浮現。',
    summary: '安靜不是停滯，而是讓心看得更清楚的魔法。',
  },
  {
    title: '微風轉折・小驚喜降臨',
    overall: '今天的日常裡可能藏著一個可愛的小插曲或新變化！別急著抗拒臨時調整，用好奇心去接住它，往往會帶來意想不到的收穫與好心情。',
    summary: '把小插曲當成彩蛋，轉角或許遇見更美風景。',
  },
  {
    title: '踏實聚財・穩健耕耘日',
    overall: '今天的能量非常適合整理、規劃與收尾。把散落的小細節一一歸位，你的內心會生出滿滿的踏實感，也為接下來的突破打好最穩的根基。',
    summary: '一步一腳印最安心，你累積的每一分都算數。',
  },
  {
    title: '星光柔和・療癒充電日',
    overall: '這是一段被溫柔包圍的日子，特別適合替心靈鬆鬆綁。不用要求自己每一刻都滿分，允許自己偶爾偷個小懶、喝杯暖飲，能量會迅速滿格。',
    summary: '好好照顧自己的感覺，就是今天最重要的事。',
  },
];

const LOVE_POOL = [
  '今天散發著柔和舒服的親和力，主動傳一則簡單的問候，能迅速拉近彼此距離。',
  '適合多傾聽對方的想法、少一點急著猜測，溫柔回應會讓關係明顯升溫。',
  '單身者留意日常通勤或買飲料時的小互動，輕鬆的眼神交流就有機會種下好緣分。',
  '給彼此一點呼吸空間反而更有思念溫度，把重心先放回讓自己開心的事上吧。',
  '如果心裡有個小小在意的事，今天適合用平靜柔軟的語氣輕輕說開。',
  '一起吃頓暖暖的飯、散個小步或分享好笑的貼圖，就能為感情添上甜味。',
];

const WORK_POOL = [
  '先挑出今天最關鍵的一件事專注做完，成就感會帶動你後面的好效率。',
  '溝通時多加一句「我確認一下細節喔」，可以輕鬆避開大半誤會與重工。',
  '今天適合整理筆記、收尾舊案與規劃明天，基礎打穩之後會輕鬆很多。',
  '腦中的靈感特別活躍，隨手記下今天冒出來的小點子，未來會派上大用場。',
  '遇到突發的小麻煩先深呼吸三秒，冷靜處理的你會讓人覺得特別可靠。',
  '別把所有事情都自己扛，適度請夥伴或前輩幫忙確認會更省力。',
];

const WEALTH_POOL = [
  '正財穩定，今天適合核對帳單、整理錢包或檢視本月預算，會很有安全感。',
  '對質感好物很有眼光，但看到想買的小東西建議先放進購物車冷靜一晚。',
  '可能會有小回饋、折價驚喜或請客暖意出現，記得開心收下並道謝。',
  '理財宜走穩健長線步調，不被旁人急躁的話題帶著跑，守成就是賺到。',
  '把省下來的零錢存進小豬或儲蓄帳戶，替自己累積一顆幸福小種子。',
  '今天非常適合做實質且能提升生活品質的小投資（像是好茶、好書或睡眠）。',
];

const HEALTH_POOL = [
  '每坐一小時記得起身伸展肩頸、喝兩口溫水，眼睛會舒服很多喔。',
  '今天的身體喜歡溫暖的食物，少一點冰飲、多一點溫熱湯品或熱茶吧。',
  '情緒細膩度偏高，午後去窗邊看看天空或綠意五分鐘，能立刻放鬆心情。',
  '今晚非常適合早一點離開螢幕，拉個簡單的筋、讓身體安穩睡個好覺。',
  '注意補水與深呼吸，當覺得有點悶時，吸氣四秒、吐氣六秒能馬上安神。',
  '活動筋骨的恢復力不錯，傍晚散步十五分鐘會讓整個人神清氣爽。',
];

const MORNING_TIPS = [
  '喝一杯溫開水再開始看訊息，替今天留出從容的第一口氣。',
  '先列出今天最重要的三件小事，其餘的不用急著一口氣塞滿。',
  '給自己一頓好好吃過的早餐，穩定血糖心情也會變得更柔和。',
  '出門前挑一件讓你覺得舒服有精神的顏色，自信會自然亮起來。',
];

const AFTERNOON_TIPS = [
  '適合處理需要溝通與協調的事項，你的語氣今天特別容易被接受。',
  '如果感覺精神有點飄，起身活動三分鐘、曬點自然光就能立刻充電。',
  '留意午後冒出的小靈感或朋友的訊息，裡面可能藏著不錯的提示。',
  '替自己泡杯暖茶或吃一小口喜歡的點心，把步調穩在最舒服的速度。',
];

const EVENING_TIPS = [
  '準時收尾工作，把今晚的時光完整留給自己或喜歡的人吧。',
  '寫下今天一件值得感謝的小事，哪怕只是天氣剛剛好也算喔。',
  '洗個舒舒服服的熱水澡，想像今天的疲憊隨著水霧慢慢散掉。',
  '少滑一點會讓人焦慮的動態，聽點輕音樂或翻幾頁喜歡的書早點休息。',
];

const LUCKY_SETS = [
  { color: '蜂蜜暖金', colorHex: '#E9C46A', number: '3、8', direction: '東南方', item: '溫熱柑橘茶', doText: '整理桌面、傳一則暖心問候', avoidText: '在饑餓或疲憊時做重大決定' },
  { color: '森林鼠尾草綠', colorHex: '#588157', number: '2、7', direction: '正東方', item: '木質小梳或書籤', doText: '散步接觸植物、完成收尾小事', avoidText: '過度在意別人的無心一句話' },
  { color: '暖陶磚紅', colorHex: '#C8553D', number: '1、9', direction: '正南方', item: '手寫便利貼', doText: '勇敢表達想法、嘗試一件小新事', avoidText: '太快把沒把握的事全答應下來' },
  { color: '霧藍晴空', colorHex: '#5B8EA3', number: '4、6', direction: '正北方', item: '玻璃隨行杯', doText: '安靜獨處十分鐘、認真傾聽', avoidText: '熬夜反覆回想過去的小遺憾' },
  { color: '杏仁奶油白', colorHex: '#DFC9A4', number: '5、0', direction: '西南方', item: '棉麻手帕或圍巾', doText: '對自己說謝謝、簡化待辦清單', avoidText: '衝動消費或同時攬太多責任' },
  { color: '藕粉莓果', colorHex: '#D98296', number: '2、6', direction: '西北方', item: '淡淡香氣的護手霜', doText: '微笑對視、安排輕鬆的小約會', avoidText: '壓抑真實感受並獨自悶著猜測' },
];

const WEEKDAYS = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generateDailyFortune(focus: string): DailyFortuneReading {
  const now = new Date();
  const theme = pick(DAILY_THEMES);
  const lucky = pick(LUCKY_SETS);
  const loveScore = 3 + Math.floor(Math.random() * 3);
  const workScore = 3 + Math.floor(Math.random() * 3);
  const wealthScore = 3 + Math.floor(Math.random() * 3);
  const healthScore = 3 + Math.floor(Math.random() * 3);
  const overallScore = Math.max(3, Math.min(5, Math.round((loveScore + workScore + wealthScore + healthScore) / 4)));

  return {
    dateLabel: `${now.getFullYear()} 年 ${now.getMonth() + 1} 月 ${now.getDate()} 日`,
    weekdayLabel: WEEKDAYS[now.getDay()],
    focusLabel: focus,
    themeTitle: theme.title,
    overallEnergy: theme.overall,
    overallScore,
    summarySentence: theme.summary,
    aspects: {
      love: { score: loveScore, text: pick(LOVE_POOL) },
      work: { score: workScore, text: pick(WORK_POOL) },
      wealth: { score: wealthScore, text: pick(WEALTH_POOL) },
      health: { score: healthScore, text: pick(HEALTH_POOL) },
    },
    periods: {
      morning: { label: '早晨 06:00–12:00', tip: pick(MORNING_TIPS) },
      afternoon: { label: '午後 12:00–18:00', tip: pick(AFTERNOON_TIPS) },
      evening: { label: '夜晚 18:00–24:00', tip: pick(EVENING_TIPS) },
    },
    lucky,
  };
}
