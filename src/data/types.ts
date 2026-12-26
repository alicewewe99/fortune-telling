export type DivinationMode =
  | 'iching'
  | 'weekly'
  | 'jiazi'
  | 'tarot'
  | 'romance'
  | 'rainbow';

export interface HistoryEntry {
  id: string;
  mode: DivinationMode;
  modeLabel: string;
  title: string;
  summary: string;
  detail?: string;
  timestamp: string;
}
