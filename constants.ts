/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { Product, JournalArticle } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Aura Harmony',
    tagline: '自然聆聽。',
    description: '感覺像開放空間的音響。採用溫暖的聲學織物和再生砂岩複合材料製成。',
    longDescription: '體驗聲音原本的樣貌——不受拘束且有機。Aura Harmony 耳機採用我們專有的開放式驅動技術，包裹在能適應您溫度的透氣聲學織物中。頭帶由再生砂岩複合材料製成，提供獨特、涼爽的觸感，讓您專注於當下。',
    price: 429,
    category: '音響',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1524678606372-565ae0f98944?auto=format&fit=crop&q=80&w=1000'
    ],
    features: ['有機降噪', '50小時續航', '自然音場']
  },
  {
    id: 'p2',
    name: 'Aura Epoch',
    tagline: '是時刻，而非分秒。',
    description: '為健康設計的時計。陶瓷外殼，搭配永續純素皮革錶帶。',
    longDescription: '時間不是數字的序列，而是時刻的流動。Aura Epoch 重新思考了智慧手錶的介面，使用模仿紙張的平靜電子墨水混合顯示屏。它通過皮膚溫度和心率變異性追蹤壓力，並輕輕震動提醒您呼吸。陶瓷外殼低敏且光滑，經過 48 小時手工拋光。',
    price: 349,
    category: '穿戴',
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1000',
    gallery: [
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1000',
        'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&q=80&w=1000'
    ],
    features: ['壓力監測', '電子墨水混合顯示', '7天續航']
  },
  {
    id: 'p3',
    name: 'Aura Canvas',
    tagline: '捕捉溫暖。',
    description: '模仿紙張特性的顯示屏。視覺柔和，色彩生動，觸感豐富。',
    longDescription: '螢幕不應該感覺像是在盯著燈泡看。Aura Canvas 使用霧面、奈米蝕刻的 OLED 面板，散射環境光，創造出外觀和觸感都像高品質雜誌紙張的顯示效果。非常適合閱讀、素描或展示藝術，為您的數位生活帶來觸覺上的溫暖。',
    price: 1099,
    category: '行動',
    imageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=1000',
    gallery: [
        'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=1000',
        'https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=1000'
    ],
    features: ['類紙 OLED', '人像鏡頭', '砂岩質感']
  },
  {
    id: 'p4',
    name: 'Aura Essence',
    tagline: '回歸自然。',
    description: '兼具雕塑美感的空氣清淨機。極致靜音，在淨化空間的同時擴散微妙的自然香氣。',
    longDescription: '清新的空氣是清晰思維的基礎。Aura Essence 結合苔蘚生物過濾器與 HEPA 技術，清除家中的污染物。它輕柔地擴散天然精油——雪松、佛手柑和雨水——並根據一天中的時間精心調配。',
    price: 599,
    category: '家居',
    imageUrl: 'https://images.pexels.com/photos/8092420/pexels-photo-8092420.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    gallery: [
        'https://images.pexels.com/photos/8092420/pexels-photo-8092420.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1000'
    ],
    features: ['生物 HEPA 過濾', '芳香療法', '靜音夜間模式']
  },
  {
    id: 'p5',
    name: 'Aura Beam',
    tagline: '會呼吸的光。',
    description: '隨太陽運行的智慧晝夜節律照明。在夜晚投射出溫暖如燭光的色調。',
    longDescription: '人造光會擾亂我們的自然節律。Aura Beam 與您當地的日出和日落同步，白天提供涼爽、充滿活力的光線，晚上則過渡到溫暖、不含藍光的琥珀色光芒。採用無觸控操作；只需揮手即可調節亮度。',
    price: 249,
    category: '家居',
    imageUrl: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&q=80&w=1000',
    gallery: [
        'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&q=80&w=1000',
        'https://images.unsplash.com/photo-1540932296235-d84931b6370b?auto=format&fit=crop&q=80&w=1000'
    ],
    features: ['晝夜節律同步', '溫暖調光', '無觸控操作']
  },
  {
    id: 'p6',
    name: 'Aura Scribe',
    tagline: '思緒流動。',
    description: '具有石墨摩擦感的數位觸控筆。磁吸至 Aura Canvas 時可無線充電。',
    longDescription: '手與腦之間的連結是神聖的。Aura Scribe 採用訂製的彈性體筆尖，複製了石墨在紙上的微觀摩擦力。完美的配重平衡，讓它在您手中消失，只留下您的思緒。',
    price: 129,
    category: '行動',
    imageUrl: 'https://images.pexels.com/photos/2647376/pexels-photo-2647376.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    gallery: [
        'https://images.pexels.com/photos/2647376/pexels-photo-2647376.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        'https://images.unsplash.com/photo-1517260487576-8977430081d3?auto=format&fit=crop&q=80&w=1000'
    ],
    features: ['零延遲', '質感筆尖', '無線充電']
  }
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
    {
        id: 1,
        title: "質感的心理學",
        date: "2025年4月12日",
        excerpt: "為什麼在這個充滿玻璃與塑膠的世界裡，我們的指尖渴望自然表面。",
        image: "https://images.unsplash.com/photo-1617791160505-6f00504e3519?auto=format&fit=crop&q=80&w=1000",
        content: React.createElement(React.Fragment, null,
            React.createElement("p", { className: "mb-6 first-letter:text-5xl first-letter:font-serif first-letter:mr-3 first-letter:float-left text-[#5D5A53]" },
                "我們生活在一個無摩擦的世界。我們的手機是光滑的玻璃，筆記型電腦是拋光的鋁，檯面是人造石英。沒有阻力，沒有顆粒，沒有紋理。然而，我們的生物本能卻渴望著它。"
            ),
            React.createElement("p", { className: "mb-8 text-[#5D5A53]" },
                "指尖是人體神經分佈最密集的部位之一。它們被設計來解讀物體的故事——它的年齡、來源、溫度。當我們剝奪這種輸入時，我們會經歷一種微妙的感官剝奪。"
            ),
            React.createElement("blockquote", { className: "border-l-2 border-[#2C2A26] pl-6 italic text-xl text-[#2C2A26] my-10 font-serif" },
                "\"觸摸即是知曉。感受即是腳踏實地。\""
            ),
            React.createElement("p", { className: "mb-6 text-[#5D5A53]" },
                "在 Aura，我們為手而設計，如同為眼而設計。我們選擇有聲音的材料。在掌心溫暖的砂岩。您可以追溯編織紋理的織物。記得森林樣貌的木頭。"
            )
        )
    },
    {
        id: 2,
        title: "少即是多的生活",
        date: "2025年3月28日",
        excerpt: "與建築師中村宏探討留白的藝術。",
        image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=1000",
        content: React.createElement(React.Fragment, null,
            React.createElement("p", { className: "mb-6 text-[#5D5A53]" },
                "空無並非虛無。在日本建築中，",
                React.createElement("em", null, "間 (Ma)"),
                " 的概念指的是事物之間的空間——賦予整體形狀的停頓。"
            ),
            React.createElement("p", { className: "mb-8 text-[#5D5A53]" },
                "「我們傾向於用噪音填滿生活，」中村在他的工作室裡啜飲著茶，俯瞰著京都雨後的街道說道。「我們購買更多設備來節省時間，但最終擁有的時間卻比以往任何時候都少。真正的奢華是沒有干擾。」"
            ),
            React.createElement("div", { className: "my-12 p-8 bg-[#EBE7DE] font-serif text-[#2C2A26] italic text-center" },
                React.createElement("p", null, "房間空無一物"),
                React.createElement("p", null, "卻充滿光線。"),
                React.createElement("p", null, "心靈安靜"),
                React.createElement("p", null, "卻充滿思緒。"),
                React.createElement("p", null, "這就是"),
                React.createElement("p", null, "少即是多的份量。")
            ),
            React.createElement("p", { className: "mb-6 text-[#5D5A53]" },
                "這種哲學驅動著我們新系列的每一個曲線。我們問自己：我們可以移除什麼？我們可以拿走多少，直到只剩下本質？"
            )
        )
    },
    {
        id: 3,
        title: "春季情緒板",
        date: "2025年3月15日",
        excerpt: "設計工作室筆記：晨霧、濕潤的石頭和淺色亞麻。",
        image: "https://images.unsplash.com/photo-1516834474-48c0abc2a902?auto=format&fit=crop&q=80&w=1000",
        content: React.createElement(React.Fragment, null,
            React.createElement("p", { className: "mb-6 text-[#5D5A53]" },
                "工作室的春天是甦醒的時刻。光線從冬天的嚴峻低角轉變為柔和的漫射光芒。我們發現自己被淺色調所吸引——濕潤路面的灰色、未漂白亞麻的奶油色、鼠尾草的灰綠色。"
            ),
            React.createElement("p", { className: "mb-8 text-[#5D5A53]" },
                "這個月的情緒板是對柔軟的研究。它是關於過渡狀態——既不冷也不熱，既不暗也不亮。這是一年的黎明。"
            ),
             React.createElement("div", { className: "my-12 p-8 bg-[#2C2A26] text-[#F5F2EB] font-serif italic text-center" },
                React.createElement("p", null, "綠芽破土而出"),
                React.createElement("p", null, "灰石觸膚生涼"),
                React.createElement("p", null, "陽光溫暖了空氣。")
            )
        )
    }
];

export const BRAND_NAME = 'Aura';
export const PRIMARY_COLOR = 'stone-900'; 
export const ACCENT_COLOR = 'stone-500';