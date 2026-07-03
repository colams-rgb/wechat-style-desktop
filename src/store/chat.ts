import { create } from 'zustand';
import type { ChatContact, ChatMessage } from '@/types';

const mockContacts: ChatContact[] = [
  {
    id: '1',
    name: '张三',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan',
    lastMessage: '好的，明天见！',
    lastTime: '12:30',
    unread: 2,
  },
  {
    id: '2',
    name: '李四',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi',
    lastMessage: '项目进度怎么样了？',
    lastTime: '11:45',
    unread: 0,
  },
  {
    id: '3',
    name: '前端开发群',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=frontend',
    lastMessage: '新版本已发布',
    lastTime: '昨天',
    unread: 5,
  },
  {
    id: '4',
    name: '王五',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wangwu',
    lastMessage: '收到，谢谢！',
    lastTime: '昨天',
    unread: 0,
  },
  {
    id: '5',
    name: '产品讨论组',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=product',
    lastMessage: '需求文档已更新',
    lastTime: '周一',
    unread: 0,
  },
];

const mockMessages: Record<string, ChatMessage[]> = {
  '1': [
    { id: '1', contactId: '1', content: '你好，最近忙吗？', isSelf: false, time: '12:00' },
    { id: '2', contactId: '1', content: '还行，你呢？', isSelf: true, time: '12:05' },
    { id: '3', contactId: '1', content: '我也还好，明天有空吗？一起吃饭', isSelf: false, time: '12:10' },
    { id: '4', contactId: '1', content: '可以啊，几点？在哪？', isSelf: true, time: '12:20' },
    { id: '5', contactId: '1', content: '中午12点，老地方', isSelf: false, time: '12:25' },
    { id: '6', contactId: '1', content: '好的，明天见！', isSelf: false, time: '12:30' },
  ],
  '2': [
    { id: '1', contactId: '2', content: '项目进度怎么样了？', isSelf: false, time: '11:45' },
  ],
  '3': [
    { id: '1', contactId: '3', content: '大家好，新版本发布了', isSelf: false, time: '昨天 14:00' },
    { id: '2', contactId: '3', content: '好的，我来测试一下', isSelf: true, time: '昨天 14:30' },
    { id: '3', contactId: '3', content: '新版本已发布', isSelf: false, time: '昨天 15:00' },
  ],
};

const autoReplies = [
  '好的，我知道了',
  '收到，马上处理',
  '没问题',
  '稍等一下',
  '你说得对',
  '我看看',
  '太好了！',
  '感谢分享',
  '明天再说吧',
  '我同意你的观点',
];

interface ChatState {
  contacts: ChatContact[];
  messages: Record<string, ChatMessage[]>;
  activeContactId: string | null;
  
  setActiveContact: (id: string) => void;
  sendMessage: (contactId: string, content: string) => void;
  markAsRead: (contactId: string) => void;
}

export const useChatStore = create<ChatState>((set, get) => ({
  contacts: mockContacts,
  messages: mockMessages,
  activeContactId: '1',

  setActiveContact: (id) => {
    set({ activeContactId: id });
    get().markAsRead(id);
  },

  sendMessage: (contactId, content) => {
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      contactId,
      content,
      isSelf: true,
      time: timeStr,
    };

    set((state) => ({
      messages: {
        ...state.messages,
        [contactId]: [...(state.messages[contactId] || []), newMessage],
      },
      contacts: state.contacts.map((c) =>
        c.id === contactId
          ? { ...c, lastMessage: content, lastTime: timeStr }
          : c
      ),
    }));

    setTimeout(() => {
      const reply = autoReplies[Math.floor(Math.random() * autoReplies.length)];
      const replyTime = new Date();
      const replyTimeStr = `${replyTime.getHours().toString().padStart(2, '0')}:${replyTime.getMinutes().toString().padStart(2, '0')}`;
      
      const replyMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        contactId,
        content: reply,
        isSelf: false,
        time: replyTimeStr,
      };

      set((state) => ({
        messages: {
          ...state.messages,
          [contactId]: [...(state.messages[contactId] || []), replyMessage],
        },
        contacts: state.contacts.map((c) =>
          c.id === contactId
            ? { ...c, lastMessage: reply, lastTime: replyTimeStr }
            : c
        ),
      }));
    }, 1000);
  },

  markAsRead: (contactId) => {
    set((state) => ({
      contacts: state.contacts.map((c) =>
        c.id === contactId ? { ...c, unread: 0 } : c
      ),
    }));
  },
}));
