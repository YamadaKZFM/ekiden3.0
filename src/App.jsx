import { useState } from 'react';
import { RELAY_DATA } from './data/relayData';

// 区間カードコンポーネント
function SectionCard({ section, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-md p-4 mb-3 cursor-pointer hover:shadow-lg transition-shadow border-l-4 border-blue-900"
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xl font-bold text-blue-900">{section.section}</h3>
        <span className="text-sm text-gray-600 font-mono">{section.time}</span>
      </div>
      <p className="text-gray-700 mb-2 font-medium">{section.label}</p>
      <div className="flex justify-between items-center text-sm">
        <div className="flex gap-2">
          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
            🏃 {section.runner}
          </span>
          <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
            🚗 {section.driver}
          </span>
        </div>
        <span className="text-gray-600 font-semibold">{section.distance}</span>
      </div>
    </div>
  );
}

// 詳細モーダルコンポーネント
function DetailModal({ section, onClose }) {
  if (!section) return null;

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${section.coordinates}`;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center z-50 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-2xl m-4 rounded-lg shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ヘッダー */}
        <div className="bg-blue-900 text-white p-4 rounded-t-lg flex justify-between items-center">
          <h2 className="text-2xl font-bold">
            {section.section} {section.label}
          </h2>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 text-3xl leading-none"
          >
            ×
          </button>
        </div>

        <div className="p-4 max-h-[80vh] overflow-y-auto">
          {/* 地図画像 */}
          <div className="mb-4">
            <h3 className="text-lg font-bold text-gray-800 mb-2">📍 詳細マップ</h3>
            <img
              src={section.mapImage}
              alt={`${section.section}の地図`}
              className="w-full rounded-lg border-2 border-gray-300"
              onError={(e) => {
                e.target.src = `https://via.placeholder.com/600x400/e5e7eb/1e3a8a?text=${encodeURIComponent(section.section + ' 地図')}`;
              }}
            />
          </div>

          {/* Google Mapsボタン */}
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg text-center mb-4 transition-colors"
          >
            🗺️ Google Mapsで開く
          </a>

          {/* 情報セクション */}
          <div className="space-y-4">
            {/* 走者・ドライバー情報 */}
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="text-lg font-bold text-gray-800 mb-2">👥 メンバー</h3>
              <div className="space-y-2">
                <p className="text-gray-700">
                  <span className="font-semibold">🏃 走者:</span> {section.runner}
                </p>
                <p className="text-gray-700">
                  <span className="font-semibold">🚗 ドライバー:</span> {section.driver}
                </p>
                <p className="text-gray-700">
                  <span className="font-semibold">📏 距離:</span> {section.distance}
                </p>
                <p className="text-gray-700">
                  <span className="font-semibold">⏰ 時間:</span> {section.time}
                </p>
                <p className="text-gray-700">
                  <span className="font-semibold">🚐 車両コード:</span> {section.transportCode}
                </p>
              </div>
            </div>

            {/* コースの特徴 */}
            <div className="bg-yellow-50 p-4 rounded-lg">
              <h3 className="text-lg font-bold text-gray-800 mb-2">📝 コースの特徴</h3>
              <p className="text-gray-700 whitespace-pre-wrap">{section.description}</p>
            </div>

            {/* 物流・駐車情報 */}
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="text-lg font-bold text-gray-800 mb-2">🚗 物流・駐車情報</h3>
              <p className="text-gray-700 whitespace-pre-wrap">{section.logistics}</p>
            </div>

            {/* 詳細リンク */}
            {section.detailUrl && (
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-bold text-gray-800 mb-2">🔗 詳細情報</h3>
                <a
                  href={section.detailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 underline break-all"
                >
                  {section.detailUrl}
                </a>
              </div>
            )}
          </div>
        </div>

        {/* フッター */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={onClose}
            className="w-full bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
          >
            閉じる
          </button>
        </div>
      </div>
    </div>
  );
}

// メインアプリコンポーネント
function App() {
  const [selectedSection, setSelectedSection] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100">
      {/* ヘッダー */}
      <header className="bg-blue-900 text-white shadow-lg">
        <div className="max-w-2xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-center">🏃 箱根駅伝風イベント</h1>
          <p className="text-center text-blue-200 mt-2">区間情報ガイド</p>
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="max-w-2xl mx-auto px-4 py-6">
        <div className="mb-4 bg-white rounded-lg shadow p-4">
          <p className="text-gray-700 text-sm">
            ℹ️ 各区間カードをタップすると、詳細情報・地図・集合場所が確認できます。
          </p>
        </div>

        {/* 区間リスト */}
        <div className="space-y-3">
          {RELAY_DATA.map((section) => (
            <SectionCard
              key={section.id}
              section={section}
              onClick={() => setSelectedSection(section)}
            />
          ))}
        </div>

        {/* フッター情報 */}
        <div className="mt-6 bg-white rounded-lg shadow p-4">
          <h3 className="font-bold text-gray-800 mb-2">📌 注意事項</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• 集合時刻に遅れないようにしてください</li>
            <li>• 車両の駐車場所を事前に確認してください</li>
            <li>• タスキリレーの場所は詳細マップで確認してください</li>
            <li>• 緊急連絡先を控えておいてください</li>
          </ul>
        </div>
      </main>

      {/* 詳細モーダル */}
      {selectedSection && (
        <DetailModal
          section={selectedSection}
          onClose={() => setSelectedSection(null)}
        />
      )}
    </div>
  );
}

export default App;
