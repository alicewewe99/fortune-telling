import { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          if (isInstallable) {
            void install();
          } else {
            setShowGuide(true);
          }
        }}
        className="storybook-btn bg-gold text-cocoa px-3.5 py-1.5 text-xs sm:text-sm inline-flex items-center gap-1.5 whitespace-nowrap"
      >
        {isIOS && !isInstallable ? (
          <Share className="w-3.5 h-3.5" />
        ) : (
          <Download className="w-3.5 h-3.5" />
        )}
        安裝到桌面
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa/50 p-4 backdrop-blur-[2px]"
          onClick={() => setShowGuide(false)}
          role="dialog"
          aria-modal="true"
          aria-label="安裝小栗鼠占卜屋到桌面"
        >
          <div
            className="storybook-card w-full max-w-sm p-6 animate-slip-rise text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full border-2 border-cocoa bg-cream flex items-center justify-center hover:bg-gold transition-colors cursor-pointer"
              aria-label="關閉安裝說明"
            >
              <X className="w-4 h-4 text-cocoa" />
            </button>

            <img
              src="/pwa-192x192.png"
              alt="花栗鼠摸著水晶球桌面圖示"
              referrerPolicy="no-referrer"
              className="w-20 h-20 rounded-2xl border-2 border-cocoa mx-auto mb-3 shadow-md"
            />

            <h3 className="text-lg font-black text-cocoa font-serif mb-2">
              安裝「小栗鼠占卜屋」
            </h3>

            {isIOS ? (
              <div className="text-sm text-cocoa-light text-left space-y-2 leading-relaxed bg-parchment/60 rounded-2xl p-4 border border-cocoa/25">
                <p>1. 點選 Safari 下方工具列的 <strong>「分享」</strong> 圖示。</p>
                <p>2. 向下滑動並選擇 <strong>「加入主畫面」</strong>。</p>
                <p>3. 點擊右上角 <strong>「新增」</strong>，桌面上就會出現可愛的花栗鼠水晶球圖示囉！</p>
              </div>
            ) : (
              <div className="text-sm text-cocoa-light text-left space-y-2 leading-relaxed bg-parchment/60 rounded-2xl p-4 border border-cocoa/25">
                <p><strong>手機瀏覽器（Chrome / Edge）：</strong>點選右上角選單，選擇「加到主畫面」或「安裝應用程式」。</p>
                <p><strong>電腦瀏覽器（Chrome / Edge）：</strong>點選網址列右側的「安裝」圖示即可建立桌面圖示，支援離線隨時開啟！</p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="storybook-btn bg-forest text-cream px-6 py-2 text-sm mt-5 w-full"
            >
              我知道了
            </button>
          </div>
        </div>
      )}
    </>
  );
}
