import { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { Send, MoreHorizontal, Search, Phone, Video } from 'lucide-react';
import { useChatStore } from '@/store/chat';
import { cn } from '@/lib/utils';

export default function ChatArea() {
  const { activeContactId, contacts, messages, sendMessage } = useChatStore();
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeContact = contacts.find((c) => c.id === activeContactId);
  const contactMessages = activeContactId ? messages[activeContactId] || [] : [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [contactMessages.length]);

  const handleSend = () => {
    if (!inputValue.trim() || !activeContactId) return;
    sendMessage(activeContactId, inputValue.trim());
    setInputValue('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!activeContact) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50 dark:bg-gray-800">
        <p className="text-gray-400">选择一个联系人开始聊天</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-wechat-chatBg dark:bg-wechat-chatBgDark">
      <div className={cn(
        'h-14 flex items-center justify-between px-4 border-b',
        'border-wechat-border dark:border-wechat-borderDark',
        'bg-white dark:bg-gray-900'
      )}>
        <div className="flex items-center gap-2">
          <span className="font-medium text-gray-900 dark:text-gray-100">
            {activeContact.name}
          </span>
        </div>
        <div className="flex items-center gap-3 text-gray-500 dark:text-gray-400">
          <button className="hover:text-gray-700 dark:hover:text-gray-200 transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button className="hover:text-gray-700 dark:hover:text-gray-200 transition-colors">
            <Phone className="w-5 h-5" />
          </button>
          <button className="hover:text-gray-700 dark:hover:text-gray-200 transition-colors">
            <Video className="w-5 h-5" />
          </button>
          <button className="hover:text-gray-700 dark:hover:text-gray-200 transition-colors">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {contactMessages.map((msg) => (
          <div
            key={msg.id}
            className={cn('flex gap-2', msg.isSelf ? 'flex-row-reverse' : 'flex-row')}
          >
            <img
              src={activeContact.avatar}
              alt=""
              className="w-9 h-9 rounded-lg flex-shrink-0"
            />
            <div
              className={cn(
                'max-w-[60%] px-3 py-2 rounded-lg text-sm',
                'break-words',
                msg.isSelf
                  ? 'bg-wechat-bubbleSelf dark:bg-wechat-bubbleSelfDark text-gray-900'
                  : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100'
              )}
            >
              {msg.content}
              <div
                className={cn(
                  'text-xs mt-1',
                  'text-gray-400 dark:text-gray-500',
                  msg.isSelf ? 'text-right' : 'text-left'
                )}
              >
                {msg.time}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className={cn(
        'border-t bg-white dark:bg-gray-900',
        'border-wechat-border dark:border-wechat-borderDark'
      )}>
        <div className="p-3">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="输入消息，按 Enter 发送"
            className={cn(
              'w-full h-20 resize-none outline-none text-sm p-2 rounded',
              'bg-gray-50 dark:bg-gray-800',
              'text-gray-900 dark:text-gray-100',
              'placeholder-gray-400 dark:placeholder-gray-500'
            )}
          />
          <div className="flex justify-end mt-2">
            <button
              onClick={handleSend}
              disabled={!inputValue.trim()}
              className={cn(
                'px-4 py-1.5 rounded text-sm font-medium transition-colors',
                'bg-wechat-green text-white hover:bg-wechat-greenHover',
                'disabled:opacity-50 disabled:cursor-not-allowed'
              )}
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
