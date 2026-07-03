import { useState, useEffect } from 'react';
import { Plus, Trash2, Calendar, CheckSquare, Square } from 'lucide-react';
import { todoApi } from '@/api';
import type { Todo, TodoFilter } from '@/types';
import { cn } from '@/lib/utils';

export default function TodoView() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<TodoFilter>('all');
  const [newTitle, setNewTitle] = useState('');
  const [loading, setLoading] = useState(false);

  const loadTodos = async () => {
    setLoading(true);
    try {
      const data = await todoApi.getTodos(filter);
      setTodos(data);
    } catch (error) {
      console.error('Failed to load todos:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTodos();
  }, [filter]);

  const handleAddTodo = async () => {
    if (!newTitle.trim()) return;
    
    try {
      const todo = await todoApi.createTodo({ title: newTitle.trim() });
      setTodos([todo, ...todos]);
      setNewTitle('');
    } catch (error) {
      console.error('Failed to create todo:', error);
    }
  };

  const handleToggleTodo = async (id: number, completed: boolean) => {
    try {
      const updated = await todoApi.toggleTodo(id, completed);
      setTodos(todos.map((t) => (t.id === id ? updated : t)));
    } catch (error) {
      console.error('Failed to toggle todo:', error);
    }
  };

  const handleDeleteTodo = async (id: number) => {
    try {
      await todoApi.deleteTodo(id);
      setTodos(todos.filter((t) => t.id !== id));
    } catch (error) {
      console.error('Failed to delete todo:', error);
    }
  };

  const filters: { key: TodoFilter; label: string }[] = [
    { key: 'all', label: '全部' },
    { key: 'today', label: '今天' },
    { key: 'tomorrow', label: '明天' },
  ];

  const completedCount = todos.filter((t) => t.completed).length;
  const totalCount = todos.length;

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-white dark:bg-gray-900">
      <div className="h-14 flex items-center justify-between px-6 border-b border-wechat-border dark:border-wechat-borderDark">
        <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">每日待办</h1>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {completedCount} / {totalCount} 已完成
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="flex gap-3 mb-6">
          <div className="flex-1 flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-50 dark:bg-gray-800">
            <Plus className="w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddTodo()}
              placeholder="添加新的待办事项..."
              className={cn(
                'flex-1 bg-transparent outline-none text-sm',
                'text-gray-900 dark:text-gray-100',
                'placeholder-gray-400 dark:placeholder-gray-500'
              )}
            />
            <button
              onClick={handleAddTodo}
              disabled={!newTitle.trim()}
              className={cn(
                'px-4 py-1 rounded text-sm font-medium transition-colors',
                'bg-wechat-green text-white hover:bg-wechat-greenHover',
                'disabled:opacity-50 disabled:cursor-not-allowed'
              )}
            >
              添加
            </button>
          </div>
        </div>

        <div className="flex gap-2 mb-4">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={cn(
                'px-4 py-1.5 rounded-full text-sm font-medium transition-colors',
                filter === f.key
                  ? 'bg-wechat-green text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          {loading ? (
            <div className="text-center py-8 text-gray-400">加载中...</div>
          ) : todos.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <CheckSquare className="w-12 h-12 mx-auto mb-2 opacity-30" />
              <p>暂无待办事项</p>
            </div>
          ) : (
            todos.map((todo) => (
              <div
                key={todo.id}
                className={cn(
                  'flex items-center gap-3 p-3 rounded-lg transition-colors',
                  'bg-gray-50 dark:bg-gray-800',
                  'hover:bg-gray-100 dark:hover:bg-gray-700'
                )}
              >
                <button
                  onClick={() => handleToggleTodo(todo.id, !todo.completed)}
                  className={cn(
                    'flex-shrink-0 transition-colors',
                    todo.completed ? 'text-wechat-green' : 'text-gray-400 hover:text-wechat-green'
                  )}
                >
                  {todo.completed ? (
                    <CheckSquare className="w-5 h-5" />
                  ) : (
                    <Square className="w-5 h-5" />
                  )}
                </button>
                <div className="flex-1 min-w-0">
                  <p
                    className={cn(
                      'text-sm',
                      todo.completed && 'line-through text-gray-400 dark:text-gray-500',
                      !todo.completed && 'text-gray-900 dark:text-gray-100'
                    )}
                  >
                    {todo.title}
                  </p>
                  {todo.due_date && (
                    <div className="flex items-center gap-1 mt-1">
                      <Calendar className="w-3 h-3 text-gray-400" />
                      <span className="text-xs text-gray-400">{todo.due_date}</span>
                    </div>
                  )}
                </div>
                <button
                  onClick={() => handleDeleteTodo(todo.id)}
                  className="p-1.5 rounded text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
