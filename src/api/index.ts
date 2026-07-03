import { invoke } from '@tauri-apps/api/core';
import type { Menu, Todo, MySqlConfig } from '@/types';

async function safeInvoke<T>(cmd: string, args?: Record<string, unknown>): Promise<T> {
  try {
    return await invoke<T>(cmd, args);
  } catch (error) {
    console.error(`Invoke error [${cmd}]:`, error);
    throw error;
  }
}

export const menuApi = {
  getMenus: () => safeInvoke<Menu[]>('get_menus'),
  createMenu: (data: { name: string; route: string; icon: string; sort_order?: number }) =>
    safeInvoke<Menu>('create_menu', { payload: data }),
  updateMenu: (data: { id: number; name?: string; route?: string; icon?: string; sort_order?: number; enabled?: boolean }) =>
    safeInvoke<Menu>('update_menu', { payload: data }),
  deleteMenu: (id: number) => safeInvoke<void>('delete_menu', { id }),
  reorderMenus: (items: { id: number; sort_order: number }[]) =>
    safeInvoke<void>('reorder_menus', { items }),
  toggleMenu: (id: number, enabled: boolean) =>
    safeInvoke<void>('toggle_menu', { id, enabled }),
};

export const todoApi = {
  getTodos: (filter?: string) => safeInvoke<Todo[]>('get_todos', { filter }),
  createTodo: (data: { title: string; description?: string; due_date?: string }) =>
    safeInvoke<Todo>('create_todo', { payload: data }),
  updateTodo: (data: { id: number; title?: string; description?: string; completed?: boolean; due_date?: string }) =>
    safeInvoke<Todo>('update_todo', { payload: data }),
  deleteTodo: (id: number) => safeInvoke<void>('delete_todo', { id }),
  toggleTodo: (id: number, completed: boolean) =>
    safeInvoke<Todo>('toggle_todo', { id, completed }),
};

export const mysqlApi = {
  getConfig: () => safeInvoke<MySqlConfig>('get_mysql_config'),
  saveConfig: (config: MySqlConfig) => safeInvoke<MySqlConfig>('save_mysql_config', { config }),
  testConnection: (config: MySqlConfig) => safeInvoke<boolean>('test_mysql_connection', { config }),
};
