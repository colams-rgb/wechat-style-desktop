import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, Check, X, ChevronUp, ChevronDown, Eye, EyeOff } from 'lucide-react';
import { menuApi } from '@/api';
import { useAppStore } from '@/store/app';
import type { Menu } from '@/types';
import { cn } from '@/lib/utils';
import { availableIcons, getIcon } from '@/lib/icons';

export default function MenuManagement() {
  const { menus, loadMenus } = useAppStore();
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Partial<Menu>>({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [newMenu, setNewMenu] = useState({ name: '', route: '', icon: 'MessageCircle' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadMenus();
  }, []);

  const handleStartEdit = (menu: Menu) => {
    setEditingId(menu.id);
    setEditForm({ name: menu.name, route: menu.route, icon: menu.icon });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleSaveEdit = async () => {
    if (!editingId || !editForm.name || !editForm.route) return;
    
    try {
      await menuApi.updateMenu({
        id: editingId,
        name: editForm.name,
        route: editForm.route,
        icon: editForm.icon,
      });
      await loadMenus();
      setEditingId(null);
      setEditForm({});
    } catch (error) {
      console.error('Failed to update menu:', error);
    }
  };

  const handleAddMenu = async () => {
    if (!newMenu.name || !newMenu.route) return;
    
    try {
      setLoading(true);
      await menuApi.createMenu({
        name: newMenu.name,
        route: newMenu.route,
        icon: newMenu.icon,
        sort_order: menus.length + 1,
      });
      await loadMenus();
      setNewMenu({ name: '', route: '', icon: 'MessageCircle' });
      setShowAddForm(false);
    } catch (error) {
      console.error('Failed to create menu:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteMenu = async (id: number) => {
    if (!confirm('确定要删除这个菜单吗？')) return;
    
    try {
      await menuApi.deleteMenu(id);
      await loadMenus();
    } catch (error) {
      console.error('Failed to delete menu:', error);
    }
  };

  const handleToggleMenu = async (id: number, enabled: boolean) => {
    try {
      await menuApi.toggleMenu(id, enabled);
      await loadMenus();
    } catch (error) {
      console.error('Failed to toggle menu:', error);
    }
  };

  const handleMoveUp = async (index: number) => {
    if (index <= 0) return;
    const newMenus = [...menus];
    [newMenus[index - 1], newMenus[index]] = [newMenus[index], newMenus[index - 1]];
    
    const items = newMenus.map((m, i) => ({ id: m.id, sort_order: i + 1 }));
    try {
      await menuApi.reorderMenus(items);
      await loadMenus();
    } catch (error) {
      console.error('Failed to reorder menus:', error);
    }
  };

  const handleMoveDown = async (index: number) => {
    if (index >= menus.length - 1) return;
    const newMenus = [...menus];
    [newMenus[index + 1], newMenus[index]] = [newMenus[index], newMenus[index + 1]];
    
    const items = newMenus.map((m, i) => ({ id: m.id, sort_order: i + 1 }));
    try {
      await menuApi.reorderMenus(items);
      await loadMenus();
    } catch (error) {
      console.error('Failed to reorder menus:', error);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-white dark:bg-gray-900">
      <div className="h-14 flex items-center justify-between px-6 border-b border-wechat-border dark:border-wechat-borderDark">
        <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">菜单管理</h1>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded text-sm font-medium bg-wechat-green text-white hover:bg-wechat-greenHover transition-colors"
        >
          <Plus className="w-4 h-4" />
          新增菜单
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {showAddForm && (
          <div className="mb-6 p-4 rounded-lg border border-wechat-border dark:border-wechat-borderDark bg-gray-50 dark:bg-gray-800">
            <h3 className="text-sm font-medium mb-3 text-gray-900 dark:text-gray-100">新增菜单</h3>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-xs text-gray-500 mb-1">菜单名称</label>
                <input
                  type="text"
                  value={newMenu.name}
                  onChange={(e) => setNewMenu({ ...newMenu, name: e.target.value })}
                  className={cn(
                    'w-full px-3 py-2 rounded text-sm outline-none',
                    'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700',
                    'text-gray-900 dark:text-gray-100 focus:border-wechat-green'
                  )}
                  placeholder="请输入菜单名称"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">路由标识</label>
                <input
                  type="text"
                  value={newMenu.route}
                  onChange={(e) => setNewMenu({ ...newMenu, route: e.target.value })}
                  className={cn(
                    'w-full px-3 py-2 rounded text-sm outline-none',
                    'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700',
                    'text-gray-900 dark:text-gray-100 focus:border-wechat-green'
                  )}
                  placeholder="如: my-page"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">图标</label>
                <select
                  value={newMenu.icon}
                  onChange={(e) => setNewMenu({ ...newMenu, icon: e.target.value })}
                  className={cn(
                    'w-full px-3 py-2 rounded text-sm outline-none',
                    'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700',
                    'text-gray-900 dark:text-gray-100 focus:border-wechat-green'
                  )}
                >
                  {availableIcons.map((icon) => (
                    <option key={icon} value={icon}>{icon}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowAddForm(false)}
                className="px-4 py-1.5 rounded text-sm font-medium bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleAddMenu}
                disabled={loading || !newMenu.name || !newMenu.route}
                className="px-4 py-1.5 rounded text-sm font-medium bg-wechat-green text-white hover:bg-wechat-greenHover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                确定
              </button>
            </div>
          </div>
        )}

        <div className="space-y-2">
          {menus.map((menu, index) => {
            const Icon = getIcon(menu.icon);
            const isEditing = editingId === menu.id;

            return (
              <div
                key={menu.id}
                className={cn(
                  'flex items-center gap-3 p-3 rounded-lg transition-colors',
                  'bg-gray-50 dark:bg-gray-800',
                  !menu.enabled && 'opacity-50'
                )}
              >
                <div className="w-8 h-8 rounded-lg bg-wechat-green/10 flex items-center justify-center text-wechat-green">
                  <Icon className="w-4 h-4" />
                </div>

                {isEditing ? (
                  <>
                    <div className="flex-1 grid grid-cols-3 gap-3">
                      <input
                        type="text"
                        value={editForm.name || ''}
                        onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                        className={cn(
                          'px-2 py-1 rounded text-sm outline-none',
                          'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700',
                          'text-gray-900 dark:text-gray-100'
                        )}
                        placeholder="菜单名称"
                      />
                      <input
                        type="text"
                        value={editForm.route || ''}
                        onChange={(e) => setEditForm({ ...editForm, route: e.target.value })}
                        className={cn(
                          'px-2 py-1 rounded text-sm outline-none',
                          'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700',
                          'text-gray-900 dark:text-gray-100'
                        )}
                        placeholder="路由标识"
                      />
                      <select
                        value={editForm.icon || 'MessageCircle'}
                        onChange={(e) => setEditForm({ ...editForm, icon: e.target.value })}
                        className={cn(
                          'px-2 py-1 rounded text-sm outline-none',
                          'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700',
                          'text-gray-900 dark:text-gray-100'
                        )}
                      >
                        {availableIcons.map((icon) => (
                          <option key={icon} value={icon}>{icon}</option>
                        ))}
                      </select>
                    </div>
                    <button
                      onClick={handleSaveEdit}
                      className="p-1.5 rounded text-wechat-green hover:bg-wechat-green/10 transition-colors"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleCancelEdit}
                      className="p-1.5 rounded text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{menu.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">路由: {menu.route}</p>
                    </div>
                    <span className="text-xs text-gray-400">排序: {menu.sort_order}</span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleMoveUp(index)}
                        disabled={index === 0}
                        className="p-1.5 rounded text-gray-400 hover:text-gray-600 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      >
                        <ChevronUp className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleMoveDown(index)}
                        disabled={index === menus.length - 1}
                        className="p-1.5 rounded text-gray-400 hover:text-gray-600 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      >
                        <ChevronDown className="w-4 h-4" />
                      </button>
                    </div>
                    <button
                      onClick={() => handleToggleMenu(menu.id, !menu.enabled)}
                      className="p-1.5 rounded transition-colors"
                      title={menu.enabled ? '点击隐藏' : '点击显示'}
                    >
                      {menu.enabled ? (
                        <Eye className="w-4 h-4 text-wechat-green" />
                      ) : (
                        <EyeOff className="w-4 h-4 text-gray-400" />
                      )}
                    </button>
                    <button
                      onClick={() => handleStartEdit(menu)}
                      className="p-1.5 rounded text-gray-400 hover:text-wechat-green hover:bg-wechat-green/10 transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteMenu(menu.id)}
                      className="p-1.5 rounded text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {menus.length === 0 && (
          <div className="text-center py-8 text-gray-400">
            <p>暂无菜单</p>
          </div>
        )}
      </div>
    </div>
  );
}
