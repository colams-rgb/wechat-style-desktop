import { useState } from 'react';
import { Search } from 'lucide-react';
import ContactList from './chat/ContactList';
import ChatArea from './chat/ChatArea';
import { cn } from '@/lib/utils';

export default function ChatView() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className={cn(
      'flex h-full overflow-hidden',
      'bg-white dark:bg-gray-900'
    )}>
      <div className={cn(
        'w-72 flex flex-col border-r',
        'border-wechat-border dark:border-wechat-borderDark',
        'bg-wechat-chatBg dark:bg-wechat-chatBgDark'
      )}>
        <div className="p-3">
          <div className={cn(
            'flex items-center gap-2 px-3 py-2 rounded-lg',
            'bg-gray-100 dark:bg-gray-800',
            'text-gray-500 dark:text-gray-400'
          )}>
            <Search className="w-4 h-4" />
            <input
              type="text"
              placeholder="搜索"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={cn(
                'flex-1 bg-transparent outline-none text-sm',
                'placeholder-gray-400 dark:placeholder-gray-500'
              )}
            />
          </div>
        </div>
        <ContactList searchQuery={searchQuery} />
      </div>
      <ChatArea />
    </div>
  );
}
