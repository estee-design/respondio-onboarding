import type { ChannelName, Message } from '../../components';

export interface Chat {
  id: string;
  name: string;
  initials: string;
  channel: string;
  mark: ChannelName;
  time: string;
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
    messages: [
      { id: 'a1', from: 'customer', text: 'Hi! Is the rattan lamp available? I need two before Saturday.', time: '10:24' },
    ],
    suggestedReply: 'Hi Aisha! Yes, we have two left. I can deliver them on Friday. Shall I reserve them for you?',
    answer: 'Yes please! How do I pay?',
  },
  {
    id: 'daniel',
    name: 'Daniel Lee',
    initials: 'DL',
    channel: 'Instagram',
    mark: 'instagram',
    time: '9:51 AM',
    messages: [{ id: 'd1', from: 'customer', text: 'Do you ship to Penang?', time: '09:51' }],
    suggestedReply: 'Hi Daniel! Yes, we ship to Penang. What would you like to order?',
    answer: 'Great, I will pick something tonight.',
  },
  {
    id: 'mei',
    name: 'Mei Tan',
    initials: 'MT',
    channel: 'Email',
    mark: 'email',
    time: '9:12 AM',
    messages: [{ id: 'm1', from: 'customer', text: 'Could you send me a quote for 20 chairs?', time: '09:12' }],
    suggestedReply: 'Hi Mei! Of course. Which colour would you like, and where should we deliver them?',
    answer: 'Black, please. Delivery to our cafe in Ipoh.',
  },
];
