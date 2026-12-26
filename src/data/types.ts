export type DivinationMode =
  | 'iching'
  | 'daily'
  | 'weekly'
  | 'yuelao'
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
