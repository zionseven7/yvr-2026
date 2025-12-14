import { DayPlan } from './types';

export const TRIP_START_DATE = '2025-04-03T19:15:00';

export const ITINERARY: DayPlan[] = [
  {
    id: 0,
    date: '4/3',
    weekday: '週五',
    title: '戰略登陸',
    subtitle: 'Arrival & Reset',
    weatherIcon: 'cloud-moon',
    timeline: [
      { time: '19:15', title: '抵達 YVR 機場', description: 'EVA BR10 航班抵達', type: 'transport', location: 'Vancouver International Airport' },
      { time: '20:30', title: '取車', type: 'transport' },
      { time: '21:30', title: 'Check-in', description: 'Holiday Inn Express Vancouver Airport - Richmond', type: 'hotel', location: 'Holiday Inn Express Vancouver Airport Richmond' },
    ],
    strategy: {
      title: '執行長戰略 (CEO Logic)',
      points: [
        '目標：體力重置。嚴禁大餐與晚睡。',
        '效益：紮實的 Day 0 休息 = Day 1 滿血復活。'
      ]
    }
  },
  {
    id: 1,
    date: '4/4',
    weekday: '週六',
    title: '櫻花盛宴 & 家族會師',
    subtitle: 'Warm-up',
    weatherIcon: 'sun',
    timeline: [
      { time: '上午', title: 'Queen Elizabeth Park', description: '東側櫻花大爆發、Quarry Garden (下沉花園)', type: 'activity', location: 'Queen Elizabeth Park', note: '必拍：953 Seasons 觀景台, Quarry Garden 木橋' },
      { time: '午餐', title: 'Seasons in the Park', description: '已預約。大面窗景建立儀式感，哥哥會合點。', type: 'food', location: 'Seasons in the Park' },
      { time: '下午', title: 'UBC 校園 / Spanish Banks 海灘', description: 'UBC Rose Garden, Main Mall, Spanish Banks 退潮大景', type: 'activity', location: 'UBC Rose Garden' },
      { time: '晚餐', title: 'Burnaby 哥哥家探親', description: '考察生活機能、治安。', type: 'food' },
      { time: '晚上', title: '戰略補給', description: '購買水、水果、麵包 (Costco/大統華)', type: 'shopping', note: 'Costco 復活節週日公休，務必今日買齊。' }
    ],
    strategy: {
      title: '執行長戰略 (CEO Logic)',
      points: [
        '週六優勢：哥哥全程陪同。',
        '強度控制：下午全平路，為明日維多利亞儲備體力。',
        '戰術指令：補給品務必今晚買好。'
      ]
    },
    rainPlan: {
      title: '雨備方案',
      options: [
        { name: 'QE Park', description: '躲進 Bloedel Conservatory (溫室植物園)，溫暖乾燥。' },
        { name: 'UBC', description: '改去 MOA (人類學博物館)，世界級展廳，不怕雨。' },
        { name: '替代', description: 'Shaughnessy 豪宅區開車巡禮。' }
      ]
    }
  },
  {
    id: 2,
    date: '4/5',
    weekday: '週日',
    title: '維多利亞英倫日',
    subtitle: 'The British Day',
    weatherIcon: 'sun-cloud',
    timeline: [
      { time: '05:15', title: '起床號', description: '全行程最早起。車上/船上吃早餐。', type: 'activity' },
      { time: '05:45', title: '準時發車', description: 'Richmond 出發', type: 'transport' },
      { time: '06:15', title: '抵達 Tsawwassen 碼頭', description: '死線 06:30 關閘。', type: 'transport', location: 'Tsawwassen Ferry Terminal' },
      { time: '07:00', title: 'BC Ferries 去程', description: 'Spirit of BC 旗艦。去甲板拍 Active Pass 日出。', type: 'transport' },
      { time: '09:15', title: 'Butchart Gardens', description: '黃金時段入園，獨享下沉花園。', type: 'activity', location: 'The Butchart Gardens' },
      { time: '12:15', title: '維多利亞市區午餐', description: 'Steamship Grill & Bar 或 Milestones。', type: 'food', location: 'Victoria Downtown' },
      { time: '13:45', title: 'Inner Harbour 內港巡禮', description: '省議會大廈草坪、帝后飯店外觀。', type: 'activity', location: 'Inner Harbour' },
      { time: '15:30', title: '撤退前往碼頭', description: '不貪玩，復活節車多。', type: 'transport' },
      { time: '17:00', title: 'BC Ferries 回程', description: '欣賞喬治亞海峽夕陽。', type: 'transport' },
      { time: '19:15', title: '抵達飯店', description: '休息，21:00 前洗澡完畢。', type: 'hotel' }
    ],
    strategy: {
      title: '執行長戰略 (CEO Logic)',
      points: [
        '早鳥紅利：換來無人的世界級花園。',
        '體力護城河：17:00 回程確保 Day 3 不崩盤。'
      ]
    },
    rainPlan: {
      title: '雨備方案',
      options: [
        { name: 'Butchart Gardens', description: '照常執行，雨中賞花有詩意。' },
        { name: 'Inner Harbour', description: '改去 Royal BC Museum (皇家卑詩博物館)，沉浸式體驗。' }
      ]
    }
  },
  {
    id: 3,
    date: '4/6',
    weekday: '週一',
    title: '海天公路 & 惠斯勒',
    subtitle: 'The Ground-Level Epic',
    weatherIcon: 'mountain',
    timeline: [
      { time: '上午', title: '海天公路', description: '世界最美公路之一', type: 'transport' },
      { time: 'Stop 1', title: 'Whytecliff Park', description: '暮光之城拍攝地，巨型岩石懸崖。', type: 'activity', location: 'Whytecliff Park' },
      { time: 'Stop 2', title: 'Shannon Falls', description: '步行 5 分鐘達神級瀑布，全平緩步道。', type: 'activity', location: 'Shannon Falls Provincial Park' },
      { time: '午餐', title: 'Whistler Village', description: 'SLCC Thunderbird Café (鹿肉塔可、鮭魚濃湯)。', type: 'food', location: 'Squamish Lil\'wat Cultural Centre' },
      { time: '漫遊', title: '奧運廣場', description: 'COWS 冰淇淋, Roots/Arc\'teryx 逛街。', type: 'activity', location: 'Whistler Olympic Plaza' },
      { time: '回程', title: 'Tantalus Lookout', description: '平視萬年冰川，南下順路停靠。', type: 'photo' },
      { time: '終局', title: 'Cypress Mountain Lookout', description: '上帝視角俯瞰大溫夜景。', type: 'photo', location: 'Cypress Mountain Lookout' }
    ],
    strategy: {
      title: '執行長戰略 (CEO Logic)',
      points: [
        '零恐懼：移除纜車與吊橋，照顧長輩心理。',
        '極致舒適：Model Y 移動，下車即達。',
        '週一優勢：避開週末人潮。'
      ]
    },
    rainPlan: {
      title: '雨備方案',
      options: [
        { name: '若遇大雨', description: '放棄戶外觀景台。' },
        { name: '替代 1', description: 'Britannia Mine Museum 礦山博物館 (地下小火車)。' },
        { name: '替代 2', description: '在惠斯勒 SLCC 文化中心多待，聽原住民導覽。' }
      ]
    }
  },
  {
    id: 4,
    date: '4/7',
    weekday: '週二',
    title: '城市精華 & 深度考察',
    subtitle: 'Local Audit',
    weatherIcon: 'city',
    timeline: [
      { time: '09:30', title: 'Stanley Park', description: '開車環島，圖騰柱、獅門橋觀景台。', type: 'activity', location: 'Stanley Park' },
      { time: '11:00', title: 'Gastown 煤氣鎮', description: '蒸汽鐘、紅磚街景。', type: 'activity', location: 'Gastown Steam Clock', note: '停車建議：EasyPark Lot 2' },
      { time: '12:15', title: '午餐：Miku', description: 'Waterfront 旁，動線完美。', type: 'food', location: 'Miku Vancouver' },
      { time: '下午', title: 'Burnaby 深度導覽', description: 'Deer Lake -> Brentwood -> Metrotown -> Heights。', type: 'activity' }
    ],
    strategy: {
      title: '執行長戰略 (CEO Logic)',
      points: [
        '週二優勢：平日市區無郵輪遊客。',
        '核心價值：模擬市民體驗，供移民參考。',
        '安全禁區：絕對不往南走到 East Hastings St (遊民區)。'
      ]
    }
  },
  {
    id: 5,
    date: '4/8',
    weekday: '週三',
    title: '文創市集 & 兄弟慶功',
    subtitle: 'Celebration',
    weatherIcon: 'cloud-sun',
    timeline: [
      { time: '上午', title: 'Granville Island', description: 'Public Market, 玻璃吹製, Lee’s Donuts。', type: 'activity', location: 'Granville Island' },
      { time: '下午', title: 'Richmond 補眠', description: '強制喘息點。T&T 補貨。', type: 'activity' },
      { time: '晚餐', title: '兄弟慶功宴', description: 'Kirin/頤東/Sea Harbour。全家正裝出席。', type: 'food' }
    ],
    strategy: {
      title: '執行長戰略 (CEO Logic)',
      points: [
        '調節：格蘭佛島適合慢走。',
        '儀式感：晚餐將家族情感推向頂點。'
      ]
    }
  },
  {
    id: 6,
    date: '4/9',
    weekday: '週四',
    title: '豪宅巡禮 & 漁港採購',
    subtitle: 'The Variety Day',
    weatherIcon: 'home',
    timeline: [
      { time: '09:30', title: '高貴林豪宅賞屋', description: 'Westwood Plateau (經典豪宅) -> Queenston Park (現代別墅)。', type: 'activity', location: 'Westwood Plateau' },
      { time: '12:00', title: '午餐：高貴林美食', description: 'Grand Palace/Neptune (飲茶) 或 Insadong (韓烤)。', type: 'food' },
      { time: '13:30', title: '移動', description: 'Hwy 1 轉 Hwy 91 回 Richmond，車上補眠。', type: 'transport' },
      { time: '14:30', title: 'Steveston Village', description: '碼頭買黃金蟹、斑點蝦。Tesla 前車廂保鮮。', type: 'shopping', location: 'Steveston Village' },
      { time: '16:30', title: 'Iona Beach', description: '走前段 500m，感受飛機與海。', type: 'activity', location: 'Iona Beach Regional Park' },
      { time: '18:00', title: '晚餐', description: '飯店海鮮 DIY + BC 白酒。', type: 'food' }
    ]
  },
  {
    id: 7,
    date: '4/10',
    weekday: '週五',
    title: 'Outlet 掃貨 & 撤收',
    subtitle: 'Departure',
    weatherIcon: 'plane',
    timeline: [
      { time: '上午', title: 'McArthurGlen Outlet', description: '始祖鳥, Roots, Coach。離機場近。', type: 'shopping', location: 'McArthurGlen Designer Outlet Vancouver Airport' },
      { time: '19:00', title: '簡單晚餐', type: 'food' },
      { time: '20:30', title: '加油 & 還車', type: 'transport' },
      { time: '22:30', title: 'EVA Air 報到', type: 'transport', location: 'Vancouver International Airport' }
    ],
    strategy: {
      title: '執行長戰略 (CEO Logic)',
      points: [
        '效率：Outlet 離機場僅 5 分鐘，將每一秒利用到極致。',
        '雨備：若暴雨改去 Tsawwassen Mills (全室內)。'
      ]
    }
  }
];
