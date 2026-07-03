import { User, Settings as SettingsIcon } from 'lucide-react';
import { getIcon } from '@/lib/icons';
import { useAppStore } from '@/store/app';
import { cn } from '@/lib/utils';
import type { Menu } from '@/types';

interface SidebarProps {
  menus: Menu[];
}

export default function Sidebar({ menus }: SidebarProps) {
  const { activeMenu, setActiveMenu } = useAppStore();

  return (
    <div className={cn(
      'w-16 flex flex-col items-center py-4',
      'bg-wechat-sidebar dark:bg-wechat-sidebarDark',
      'border-r border-wechat-border dark:border-wechat-borderDark'
    )}>
      <div className="w-10 h-10 rounded-lg bg-wechat-green flex items-center justify-center mb-6 cursor-pointer hover:opacity-90 transition-opacity">
        <User className="w-6 h-6 text-white" />
      </div>

      <div className="flex-1 flex flex-col items-center gap-2">
        {menus.map((menu) => {
          const Icon = getIcon(menu.icon);
          const isActive = activeMenu === menu.route;
          
          return (
            <button
              key={menu.id}
              onClick={() => setActiveMenu(menu.route)}
              className={cn(
                'w-10 h-10 rounded-lg flex items-center justify-center transition-all',
                'hover:bg-gray-200 dark:hover:bg-gray-700',
                isActive && 'bg-wechat-green text-white hover:bg-wechat-greenHover'
              )}
              title={menu.name}
            >
              <Icon className="w-5 h-5" />
            </button>
          );
        })}
      </div>

      <div className="mt-auto flex flex-col items-center gap-2">
        <button
          onClick={() => setActiveMenu('settings')}
          className={cn(
            'w-10 h-10 rounded-lg flex items-center justify-center transition-all',
            'hover:bg-gray-200 dark:hover:bg-gray-700',
            activeMenu === 'settings' && 'bg-wechat-green text-white hover:bg-wechat-greenHover'
          )}
          title="设置"
        >
          <SettingsIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
