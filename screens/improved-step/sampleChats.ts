import type { Message } from '../../components';

export interface Chat {
  id: string;
  name: string;
  initials: string;
  channel: string;
  time: string;
  messages: Message[];
  suggestedReply: string;
  /** What the customer answers after the first reply. */
  answer: string;
}

export const stages = ['New Lead', 'Hot Lead', 'Payment', 'Customer'];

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
    time: '10:24',
    messages: [
      { id: 'a1', from: 'customer', text: 'Hi! Is the rattan lamp still available?', time: '10:23' },
      { id: 'a2', from: 'customer', text: 'I need two before Saturday.', time: '10:24' },
    ],
    suggestedReply: 'Hi Aisha! Yes, we have two left. I can deliver them on Friday. Shall I reserve them for you?',
    answer: 'Yes please! How do I pay?',
  },
  {
    id: 'daniel',
    name: 'Daniel Lee',
    initials: 'DL',
    channel: 'Instagram',
    time: '09:51',
    messages: [{ id: 'd1', from: 'customer', text: 'Do you ship to Penang?', time: '09:51' }],
    suggestedReply: 'Hi Daniel! Yes, we ship to Penang. What would you like to order?',
    answer: 'Great, I will pick something tonight.',
  },
  {
    id: 'mei',
    name: 'Mei Tan',
    initials: 'MT',
    channel: 'Email',
    time: '09:12',
    messages: [{ id: 'm1', from: 'customer', text: 'Could you send me a quote for 20 chairs?', time: '09:12' }],
    suggestedReply: 'Hi Mei! Of course. Which colour would you like, and where should we deliver them?',
    answer: 'Black, please. Delivery to our cafe in Ipoh.',
  },
];
