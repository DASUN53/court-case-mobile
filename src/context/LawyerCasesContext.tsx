import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { CaseFilterType } from '@/components/lawyer/CaseFilterPills';
import { LAWYER_CASES, LawyerCaseRecord } from '@/src/data/lawyerCasesData';
import {
  addDays,
  buildLawyerAgendaWorks,
  buildLawyerDeadlines,
  formatDateKey,
  getStartOfDay,
} from '@/src/data/lawyerScheduleData';
import { getStorageItem, setStorageItem } from '@/src/utils/storage';

const STORAGE_KEY = 'judicia_lawyer_cases_v1';

export interface NewLawyerCaseInput {
  title: string;
  caseNumber: string;
  clientName: string;
  court: string;
  courtroom: string;
  category: CaseFilterType;
  dateValue: string;
}

interface LawyerCasesContextValue {
  cases: LawyerCaseRecord[];
  addCase: (input: NewLawyerCaseInput) => LawyerCaseRecord;
  metrics: {
    activeMatters: number;
    thisWeekEvents: number;
    tasksDue: number;
  };
  nextHearingDateText: string;
}

const LawyerCasesContext = createContext<LawyerCasesContextValue | undefined>(
  undefined
);

function makeInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();
}

export const LawyerCasesProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [cases, setCases] = useState<LawyerCaseRecord[]>(LAWYER_CASES);

  useEffect(() => {
    getStorageItem(STORAGE_KEY)
      .then((raw) => {
        if (!raw) return;
        const parsed = JSON.parse(raw) as LawyerCaseRecord[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCases(parsed);
        }
      })
      .catch(() => {});
  }, []);

  const addCase = useCallback((input: NewLawyerCaseInput): LawyerCaseRecord => {
    const cleanNum = input.caseNumber.trim().startsWith('#')
      ? input.caseNumber.trim()
      : `#${input.caseNumber.trim()}`;
    const safeId = cleanNum.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '') || `case-${Date.now()}`;

    const statusMap: Record<CaseFilterType, string> = {
      active: 'ACTIVE · REVIEW',
      pending: 'PENDING · FILING',
      scheduled: 'HEARING SCHEDULED',
    };

    const dateLabelMap: Record<CaseFilterType, string> = {
      active: 'Filing deadline',
      pending: 'Awaiting submission',
      scheduled: 'Next hearing',
    };

    const newRecord: LawyerCaseRecord = {
      id: `${safeId}-${Date.now().toString().slice(-4)}`,
      caseNumber: cleanNum,
      category: input.category,
      status: statusMap[input.category],
      title: input.title.trim(),
      court: input.court.trim(),
      courtroom: input.courtroom.trim() || 'Courtroom 1',
      clientName: input.clientName.trim(),
      clientInitials: makeInitials(input.clientName.trim() || 'CL'),
      clientRole: 'Client',
      dateLabel: dateLabelMap[input.category],
      dateValue: input.dateValue.trim(),
      filingDeadline: input.dateValue.trim(),
    };

    setCases((prev) => {
      const updated = [newRecord, ...prev];
      setStorageItem(STORAGE_KEY, JSON.stringify(updated)).catch(() => {});
      return updated;
    });

    return newRecord;
  }, []);

  const { metrics, nextHearingDateText } = useMemo(() => {
    const today = getStartOfDay(new Date());
    const weekKeys = new Set(
      Array.from({ length: 7 }, (_, i) => formatDateKey(addDays(today, i)))
    );

    const weekAgendaWorks = buildLawyerAgendaWorks(today).filter((w) =>
      weekKeys.has(w.dateKey)
    );
    const deadlines = buildLawyerDeadlines(today);

    const extraScheduled = Math.max(
      0,
      cases.filter((c) => c.category === 'scheduled').length -
        LAWYER_CASES.filter((c) => c.category === 'scheduled').length
    );

    const tomorrow = addDays(today, 1);
    const formattedTomorrow = tomorrow.toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

    return {
      metrics: {
        activeMatters: cases.length,
        thisWeekEvents: weekAgendaWorks.length + extraScheduled,
        tasksDue: deadlines.length,
      },
      nextHearingDateText: `${formattedTomorrow}, 9:30 AM`,
    };
  }, [cases]);

  const value = useMemo<LawyerCasesContextValue>(
    () => ({
      cases,
      addCase,
      metrics,
      nextHearingDateText,
    }),
    [cases, addCase, metrics, nextHearingDateText]
  );

  return (
    <LawyerCasesContext.Provider value={value}>
      {children}
    </LawyerCasesContext.Provider>
  );
};

export function useLawyerCases(): LawyerCasesContextValue {
  const ctx = useContext(LawyerCasesContext);
  if (!ctx) {
    throw new Error('useLawyerCases must be used inside LawyerCasesProvider');
  }
  return ctx;
}
