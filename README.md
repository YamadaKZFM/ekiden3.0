# 箱根駅伝風イベントガイドアプリ

React + Tailwind CSS で作成された、完全に静的な箱根駅伝風イベントガイドアプリです。

## 特徴

- **完全に静的**: API通信なし、すべてのデータはハードコード
- **スマホ対応**: 縦画面表示に最適化
- **区間リスト表示**: 1区〜10区までのカード形式で表示
- **詳細モーダル**: 各区間の詳細情報を表示
  - 手書き地図画像の表示
  - Google Mapsへのリンク
  - 走者・ドライバー情報
  - コースの特徴
  - 物流・駐車情報

## 技術スタック

- **React** 19.0.0
- **Vite** 7.3.0
- **Tailwind CSS** 4.x
- **PostCSS** + **Autoprefixer**

## セットアップ

### 依存関係のインストール

```bash
npm install
```

### 開発サーバーの起動

```bash
npm run dev
```

ブラウザで `http://localhost:5173` を開きます。

### ビルド

```bash
npm run build
```

ビルドされたファイルは `dist/` ディレクトリに出力されます。

### プレビュー

```bash
npm run preview
```

ビルドされたアプリを `http://localhost:4173` でプレビューできます。

## データのカスタマイズ

### リレーデータの編集

`src/data/relayData.js` ファイルを編集して、区間情報をカスタマイズできます。

```javascript
export const RELAY_DATA = [
  {
    id: 1,
    section: "1区",
    label: "芦ノ湖〜小涌谷",
    time: "7:30-8:40",
    runner: "A ほぼのぼ",
    driver: "B きや",
    distance: "10.2km",
    transportCode: "CD 8:30",
    description: "細道のぼり。ホテルの前の坂道がきついので注意。",
    mapImage: "/images/map_section1.jpg",
    coordinates: "35.19,139.02",
    logistics: "【車】AB→湖へ(C正午の洗礼) / AB→湖へ～小涌谷を経由して陸送の峠り",
    detailUrl: "https://x.gd/LUqNu",
    googleMaps: "35.19,139.02"
  },
  // ... 他の区間
];
```

### 地図画像の置き換え

`public/images/` ディレクトリに、各区間の地図画像を配置してください。

- `map_section1.jpg` - 1区の地図
- `map_section2.jpg` - 2区の地図
- ... など

現在はプレースホルダー画像（SVG）が使用されています。実際の手書き地図画像や写真に置き換えてください。

## プロジェクト構造

```
ekiden3.0/
├── public/
│   └── images/              # 地図画像
│       ├── map_section1.jpg
│       ├── map_section2.jpg
│       └── ...
├── src/
│   ├── data/
│   │   └── relayData.js     # リレーデータ（ハードコード）
│   ├── App.jsx              # メインアプリコンポーネント
│   ├── index.css            # Tailwind CSS設定
│   └── main.jsx             # エントリーポイント
├── index.html
├── package.json
├── tailwind.config.js       # Tailwind設定
├── postcss.config.js        # PostCSS設定
└── vite.config.js           # Vite設定
```

## 主な機能

### トップ画面

- 10区間のカードを縦に並べて表示
- 各カードには以下の情報を表示:
  - 区間名
  - 時間
  - ルート
  - 走者・ドライバー名
  - 距離

### 詳細モーダル

各カードをタップすると、詳細モーダルが表示されます:

1. **詳細マップ画像**: 手書きメモ付きの地図を大きく表示
2. **Google Mapsボタン**: スマホの地図アプリを直接起動
3. **メンバー情報**: 走者、ドライバー、距離、時間、車両コード
4. **コースの特徴**: 注意事項や特徴
5. **物流・駐車情報**: 駐車場所やタスキリレーの場所
6. **詳細リンク**: 追加情報へのリンク

## カスタマイズ

### 色の変更

`tailwind.config.js` または `src/App.jsx` のクラス名を編集して、色をカスタマイズできます。

現在のカラースキーム:
- プライマリ: `blue-900` (紺色)
- アクセント: `green-600` (緑色)
- 背景: `blue-50` 〜 `blue-100` (淡い青)

### レイアウトの変更

`src/App.jsx` の `SectionCard` や `DetailModal` コンポーネントを編集して、レイアウトをカスタマイズできます。

## 注意事項

- このアプリは完全に静的なので、データの動的な更新はできません
- リアルタイムな位置情報追跡などの機能は含まれていません
- スマートフォンでの使用を想定しています

## ライセンス

MIT

## 作成者

Claude Code による自動生成
