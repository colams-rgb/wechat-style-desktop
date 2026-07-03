import { useChatStore } from '@/store/chat';
import { cn } from '@/lib/utils';

interface ContactListProps {
  searchQuery: string;
}

export default function ContactList({ searchQuery }: ContactListProps) {
  const { contacts, activeContactId, setActiveContact } = useChatStore();

  const filteredContacts = contacts.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 overflow-y-auto">
      {filteredContacts.map((contact) => (
        <div
          key={contact.id}
          onClick={() => setActiveContact(contact.id)}
          className={cn(
            'flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors',
            'hover:bg-gray-200 dark:hover:bg-gray-700',
            activeContactId === contact.id && 'bg-white dark:bg-gray-800'
          )}
        >
          <div className="relative">
            <img
              src={contact.avatar}
              alt={contact.name}
              className="w-10 h-10 rounded-lg"
            />
            {contact.unread > 0 && (
              <span className={cn(
                'absolute -top-1 -right-1 min-w-[18px] h-[18px] rounded-full',
                'bg-red-500 text-white text-xs flex items-center justify-center px-1',
                'text-center leading-none'
              )}>
                {contact.unread > 99 ? '99+' : contact.unread}
              </span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <span className={cn(
                'text-sm font-medium truncate',
                'text-gray-900 dark:text-gray-100'
              )}>
                {contact.name}
              </span>
              <span className={cn(
                'text-xs',
                'text-gray-400 dark:text-gray-500'
              )}>
                {contact.lastTime}
              </span>
            </div>
            <p className={cn(
              'text-xs truncate mt-0.5',
              'text-gray-500 dark:text-gray-400'
            )}>
              {contact.lastMessage}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
