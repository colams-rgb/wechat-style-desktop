export interface Menu {
  id: number;
  name: string;
  route: string;
  icon: string;
  sort_order: number;
  enabled: boolean;
  created_at: string;
  updated_at: string;
}

export interface Todo {
  id: number;
  title: string;
  description?: string | null;
  completed: boolean;
  due_date?: string | null;
  created_at: string;
  updated_at: string;
}

export interface MySqlConfig {
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
  enabled: boolean;
}

export interface ChatContact {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  lastTime: string;
  unread: number;
}

export interface ChatMessage {
  id: string;
  contactId: string;
  content: string;
  isSelf: boolean;
  time: string;
}

export type ThemeMode = 'light' | 'dark' | 'system';
export type TodoFilter = 'all' | 'today' | 'tomorrow';
