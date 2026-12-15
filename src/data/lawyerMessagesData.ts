import { ChatMessageBubbleProps } from '@/components/lawyer/ChatMessageBubble';

export interface LawyerChatAttachment {
  fileName: string;
  fileSize: string;
  fileType: string;
}

export interface LawyerChatThread {
  id: string;
  caseId: string;
  clientName: string;
  clientInitials: string;
  clientEmail: string;
  clientPhone: string;
  clientLocation?: string;
  caseNumber: string;
  caseTitle: string;
  lastMessage: string;
  lastTimestamp: string;
  unreadCount: number;
  dateLabel: string;
  isOnline?: boolean;
  messages: ChatMessageBubbleProps[];
  attachment?: LawyerChatAttachment;
}

export const INITIAL_LAWYER_CHATS: LawyerChatThread[] = [
  {
    id: 'chat-sarah',
    caseId: '2026-145',
    clientName: 'Sarah Fernando',
    clientInitials: 'SF',
    clientEmail: 'sarah.fernando@gmail.com',
    clientPhone: '+94 77 458 9210',
    clientLocation: 'Nawala, Rajagiriya',
    caseNumber: 'Case #2026/145',
    caseTitle: 'Estate Dispute & Inheritance',
    lastMessage: 'Thank you, Sarah. Please upload your proof of residence before Thursday.',
    lastTimestamp: '9:18 AM',
    unreadCount: 0,
    dateLabel: 'TODAY',
    isOnline: true,
    messages: [
      {
        message: 'Good morning. The hearing has been confirmed for 18 August at 9:30 AM.',
        timestamp: '9:12 AM',
        isSender: false,
      },
      {
        message: 'Thank you, Sarah. Please upload your proof of residence before Thursday.',
        timestamp: '9:18 AM',
        status: 'Delivered',
        isSender: true,
      },
    ],
    attachment: {
      fileName: 'Notice of hearing.pdf',
      fileSize: '284 KB',
      fileType: 'PDF',
    },
  },
  {
    id: 'chat-ruwan',
    caseId: '2026-098',
    clientName: 'Ruwan Jayasinghe',
    clientInitials: 'RJ',
    clientEmail: 'ruwan.j@colombocorp.lk',
    clientPhone: '+94 71 392 4401',
    clientLocation: 'Ward Place, Colombo 07',
    caseNumber: 'Case #2026/098',
    caseTitle: 'Fernando v. Silva',
    lastMessage: 'Counsel, I have signed the affidavit and dropped it at the Colombo 03 chambers.',
    lastTimestamp: '8:45 AM',
    unreadCount: 2,
    dateLabel: 'TODAY',
    isOnline: true,
    messages: [
      {
        message: 'Please review the draft affidavit before filing with the Court of Appeal.',
        timestamp: 'Yesterday',
        status: 'Read',
        isSender: true,
      },
      {
        message: 'Counsel, I have signed the affidavit and dropped it at the Colombo 03 chambers.',
        timestamp: '8:45 AM',
        isSender: false,
      },
    ],
    attachment: {
      fileName: 'Signed_Affidavit_098.pdf',
      fileSize: '1.2 MB',
      fileType: 'PDF',
    },
  },
  {
    id: 'chat-dilani',
    caseId: '2026-212',
    clientName: 'Dilani Wickramasinghe',
    clientInitials: 'DW',
    clientEmail: 'dilani.w@kandyestates.lk',
    clientPhone: '+94 76 814 5520',
    clientLocation: 'Peradeniya Road, Kandy',
    caseNumber: 'Case #2026/212',
    caseTitle: 'Land Partition & Title',
    lastMessage: 'Did the Surveyor General submit the updated plan to District Court?',
    lastTimestamp: 'Yesterday',
    unreadCount: 1,
    dateLabel: 'YESTERDAY',
    isOnline: false,
    messages: [
      {
        message: 'Good afternoon Counsel, checking on the survey report status.',
        timestamp: '2:10 PM',
        isSender: false,
      },
      {
        message: 'Yes, we have requested a certified copy from the registry.',
        timestamp: '2:45 PM',
        status: 'Read',
        isSender: true,
      },
      {
        message: 'Did the Surveyor General submit the updated plan to District Court?',
        timestamp: '4:15 PM',
        isSender: false,
      },
    ],
  },
  {
    id: 'chat-kamal',
    caseId: '2026-174',
    clientName: 'Kamal Senanayake',
    clientInitials: 'KS',
    clientEmail: 'k.senanayake@lankaholdings.lk',
    clientPhone: '+94 77 905 1134',
    clientLocation: 'Duplication Road, Colombo 03',
    caseNumber: 'Case #2026/174',
    caseTitle: 'Commercial Lease Arbitration',
    lastMessage: 'Our board approved the settlement schedule. Ready for Friday consultation.',
    lastTimestamp: '15 Aug',
    unreadCount: 0,
    dateLabel: '15 AUGUST',
    isOnline: false,
    messages: [
      {
        message: 'Please share the revised commercial lease terms once the board reviews.',
        timestamp: '11:05 AM',
        status: 'Read',
        isSender: true,
      },
      {
        message: 'Our board approved the settlement schedule. Ready for Friday consultation.',
        timestamp: '3:40 PM',
        isSender: false,
      },
    ],
    attachment: {
      fileName: 'Settlement_Draft_v2.pdf',
      fileSize: '412 KB',
      fileType: 'PDF',
    },
  },
];

