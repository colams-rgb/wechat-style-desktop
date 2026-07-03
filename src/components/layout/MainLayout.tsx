import { useEffect } from 'react';
import Sidebar from './Sidebar';
import ChatView from '@/pages/ChatView';
import TodoView from '@/pages/TodoView';
import MenuManagement from '@/pages/MenuManagement';
import Settings from '@/pages/Settings';
import { useAppStore } from '@/store/app';
import { cn } from '@/lib/utils';

export default function MainLayout() {
  const { activeMenu, loadMenus, initTheme, menus } = useAppStore();

  useEffect(() => {
    initTheme();
    loadMenus();
  }, []);

  const enabledMenus = menus.filter((m) => m.enabled);

  const renderContent = () => {
    switch (activeMenu) {
      case 'chat':
        return <ChatView />;
      case 'todo':
        return <TodoView />;
      case 'menu-management':
        return <MenuManagement />;
      case 'settings':
        return <Settings />;
      default:
        return <ChatView />;
    }
  };

  return (
    <div className={cn(
      'flex h-full w-full bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100'
    )}>
      <Sidebar menus={enabledMenus} />
      <div className="flex-1 flex flex-col overflow-hidden">
        {renderContent()}
      </div>
    </div>
  );
}
