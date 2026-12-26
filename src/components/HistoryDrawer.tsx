import { Trash2, X } from 'lucide-react';
import { HistoryEntry } from '../data/types';

interface Props {
  open: boolean;
  onClose: () => void;
  entries: HistoryEntry[];
  onClear: () => void;
  onRemove: (id: string) => void;
}

export function HistoryDrawer({ open, onClose, entries, onClear, onRemove }: Props) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-cocoa/45 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="占卜手帳紀錄"
    >
      <div
        className="w-full max-w-md bg-cream-soft border-l-4 border-cocoa h-full flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b-2 border-cocoa/20 bg-parchment/70">
          <div>
            <h2 className="text-lg font-black text-cocoa font-serif">占卜手帳</h2>
            <p className="text-xs text-cocoa-light">保留於本機瀏覽器，方便日後驗證回顧（共 {entries.length} 筆）</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full border-2 border-cocoa bg-cream flex items-center justify-center hover:bg-gold transition-colors cursor-pointer"
            aria-label="關閉占卜手帳"
          >
            <X className="w-4 h-4 text-cocoa" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {entries.length === 0 ? (
            <div className="text-center py-16 text-cocoa-light text-sm">
              <p className="font-bold mb-1">手帳目前還是空白的喔</p>
              <p className="text-xs">每次起卦或抽牌後，結果都會安靜收進這裡。</p>
            </div>
          ) : (
            entries.map((item) => (
              <article
                key={item.id}
                className="bg-white/90 border-2 border-cocoa/30 rounded-2xl p-3.5 relative group"
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <span className="text-xs font-bold text-brick">{item.modeLabel}</span>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    className="text-cocoa-light/60 hover:text-brick transition-colors cursor-pointer"
                    aria-label="刪除此紀錄"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <h3 className="text-sm font-black text-cocoa font-serif">{item.title}</h3>
                <p className="text-xs text-cocoa-light mt-1 leading-relaxed">{item.summary}</p>
                {item.detail && <p className="text-[11px] text-cocoa-light/85 mt-1">{item.detail}</p>}
                <div className="text-[11px] text-cocoa-light/70 mt-2 tabular-nums">{item.timestamp}</div>
              </article>
            ))
          )}
        </div>

        {entries.length > 0 && (
          <div className="p-4 border-t-2 border-cocoa/20 bg-parchment/50 flex justify-between items-center">
            <span className="text-xs text-cocoa-light">最多保留最近 40 筆紀錄</span>
            <button
              type="button"
              onClick={onClear}
              className="storybook-btn bg-cream text-brick px-4 py-1.5 text-xs"
            >
              清空手帳
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
