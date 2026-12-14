import React from 'react';
import { MessagesScreen } from '@/components/chat/MessagesScreen';
import { LawyerDashboardHeader } from '@/components/lawyer/LawyerDashboardHeader';
import { useAuth } from '@/src/context/AuthContext';
import { getInitials } from '@/src/utils/chatTime';

export default function LawyerMessagesScreen() {
  const { user } = useAuth();
  const name = user?.full_name ?? 'Counsel';
  return (
    <MessagesScreen
      listEyebrow="CLIENT CORRESPONDENCE"
      header={<LawyerDashboardHeader lawyerName={name} initials={getInitials(name)} />}
    />
  );
}
