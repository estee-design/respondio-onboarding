import type { ChannelName, Message } from '../../components';

export interface Chat {
  id: string;
  name: string;
  initials: string;
  channel: string;
  mark: ChannelName;
  time: string;
  /** Shown in the contact details. */
  city: string;
  language: string;
  messages: Message[];
  suggestedReply: string;
  /** What the customer answers after the first reply. */
  answer: string;
}

export const stages = [
  { name: 'New Lead', emoji: '🆕' },
  { name: 'Hot Lead', emoji: '🔥' },
  { name: 'Payment', emoji: '💵' },
  { name: 'Customer', emoji: '🤩' },
];

export const team = [
  { id: 'you', name: 'You', initials: 'Y', role: 'Owner' },
  { id: 'farid', name: 'Farid', initials: 'F', role: 'Sales' },
  { id: 'nadia', name: 'Nadia', initials: 'N', role: 'Support' },
];

export const chats: Chat[] = [
  {
    id: 'aisha',
    name: 'Aisha Rahman',
    initials: 'AR',
    channel: 'WhatsApp',
    mark: 'whatsapp',
    time: '10:24 AM',
    city: 'Kuala Lumpur',
    language: 'English, Malay',
    messages: [
      { id: 'a1', from: 'customer', text: 'Hi! Is the rattan lamp available? I need two before Saturday.', time: '10:24' },
    ],
    suggestedReply: 'Hi Aisha! Yes, we have two left. I can deliver them on Friday. Shall I reserve them for you?',
    answer: 'Yes please! How do I pay?',
  },
];
