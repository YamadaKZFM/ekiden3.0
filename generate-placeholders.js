import fs from 'fs';
import path from 'path';

const sections = [
  { id: 1, name: '1区 芦ノ湖〜小涌谷' },
  { id: 2, name: '2区 〜宮城' },
  { id: 3, name: '3区 〜富士見' },
  { id: 4, name: '4区 〜大磯駅' },
  { id: 5, name: '5区 〜辻堂駅' },
  { id: 6, name: '6区 〜RC江ノ島' },
  { id: 6.5, name: '6.5区 〜藤沢駅' },
  { id: 7, name: '7区 〜磯駅' },
  { id: 8, name: '8区 〜川崎駅前' },
  { id: 9, name: '9区 〜新宿南口' },
  { id: 10, name: '10区 〜天皇杯' },
];

const imagesDir = path.join(process.cwd(), 'public', 'images');

// ディレクトリが存在しない場合は作成
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

sections.forEach(section => {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
  <!-- 背景 -->
  <rect width="800" height="600" fill="#f0f4f8"/>

  <!-- グリッド -->
  <defs>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#d1d5db" stroke-width="0.5"/>
    </pattern>
  </defs>
  <rect width="800" height="600" fill="url(#grid)"/>

  <!-- タイトル背景 -->
  <rect x="0" y="0" width="800" height="80" fill="#1e3a8a" opacity="0.9"/>
  <text x="400" y="50" font-family="Arial, sans-serif" font-size="32" font-weight="bold" fill="white" text-anchor="middle">
    ${section.name}
  </text>

  <!-- 地図プレースホルダー -->
  <g transform="translate(400, 350)">
    <!-- 道路 -->
    <path d="M -300 0 Q -150 -100, 0 -50 Q 150 0, 300 -20"
          stroke="#3b82f6" stroke-width="8" fill="none" stroke-linecap="round"/>

    <!-- スタート地点 -->
    <circle cx="-300" cy="0" r="20" fill="#10b981"/>
    <text x="-300" y="40" font-family="Arial, sans-serif" font-size="16" fill="#065f46" text-anchor="middle" font-weight="bold">
      スタート
    </text>

    <!-- ゴール地点 -->
    <circle cx="300" cy="-20" r="20" fill="#ef4444"/>
    <text x="300" y="20" font-family="Arial, sans-serif" font-size="16" fill="#991b1b" text-anchor="middle" font-weight="bold">
      ゴール
    </text>

    <!-- ランナーアイコン -->
    <g transform="translate(0, -50)">
      <circle cx="0" cy="0" r="15" fill="#fbbf24"/>
      <text x="0" y="6" font-family="Arial, sans-serif" font-size="20" fill="white" text-anchor="middle">
        🏃
      </text>
    </g>
  </g>

  <!-- 注意書き -->
  <rect x="50" y="520" width="700" height="60" fill="white" opacity="0.9" rx="8"/>
  <text x="400" y="550" font-family="Arial, sans-serif" font-size="18" fill="#374151" text-anchor="middle">
    ⚠️ これはプレースホルダー画像です
  </text>
  <text x="400" y="570" font-family="Arial, sans-serif" font-size="14" fill="#6b7280" text-anchor="middle">
    実際の地図画像に置き換えてください
  </text>
</svg>`;

  const filename = `map_section${section.id}.jpg`;
  const filepath = path.join(imagesDir, filename);

  fs.writeFileSync(filepath, svg);
  console.log(`Created: ${filename}`);
});

console.log('\\nAll placeholder images created successfully!');
