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
  parseDateKey,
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

export interface UpNextTaskInfo {
  id: string;
  badgeLabel: string;
  statusText: string;
  title: string;
  meta: string;
  dayLabel: string;
  timeLabel: string;
  route: string;
  ctaLabel: string;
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
  dailyTasks: UpNextTaskInfo[];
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

function getRelativeDayLabel(today: Date, targetKey: string): string {
  const diffDays = Math.round(
    (parseDateKey(targetKey).getTime() - today.getTime()) /
      (1000 * 60 * 60 * 24)
  );
  if (diffDays <= 0) return 'Today';
  if (diffDays === 1) return 'Tomorrow';
  return `In ${diffDays} days`;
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
    const safeId =
      cleanNum.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '') ||
      `case-${Date.now()}`;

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

  const { metrics, nextHearingDateText, dailyTasks } = useMemo(() => {
    const today = getStartOfDay(new Date());
    const todayKey = formatDateKey(today);
    const weekKeys = new Set(
      Array.from({ length: 7 }, (_, i) => formatDateKey(addDays(today, i)))
    );

    const allWorks = buildLawyerAgendaWorks(today);
    const weekAgendaWorks = allWorks.filter((w) => weekKeys.has(w.dateKey));
    const deadlines = buildLawyerDeadlines(today);

    const baseIds = new Set(LAWYER_CASES.map((c) => c.id));
    const newlyAddedCases = cases.filter((c) => !baseIds.has(c.id));
    const extraScheduled = newlyAddedCases.filter(
      (c) => c.category === 'scheduled'
    ).length;

    const tomorrow = addDays(today, 1);
    const formattedTomorrow = tomorrow.toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

    // Build chronological daily task cards for the green hero bar
    const workTasks: UpNextTaskInfo[] = allWorks
      .filter((w) => w.dateKey >= todayKey)
      .map((work) => {
        const targetDate = parseDateKey(work.dateKey);
        const dateStr = targetDate.toLocaleDateString('en-US', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        });
        const isToday = work.dateKey === todayKey;
        const isConsultation = work.category === 'CONSULTATION';

        return {
          id: work.id,
          badgeLabel: isToday
            ? `TODAY · ${work.category}`
            : `UP NEXT · ${work.category}`,
          statusText:
            work.category === 'HEARING'
              ? 'Confirmed'
              : work.category === 'CONSULTATION'
                ? 'Scheduled'
                : 'Due Soon',
          title: work.title,
          meta: work.subtitle ? `${work.subtitle} · ${work.meta}` : work.meta,
          dayLabel: getRelativeDayLabel(today, work.dateKey),
          timeLabel: `${dateStr}, ${work.time} ${
            Number(work.time.split(':')[0]) >= 8 &&
            Number(work.time.split(':')[0]) < 12
              ? 'AM'
              : 'PM'
          }`,
          route: work.route,
          ctaLabel: isConsultation ? 'Open chat' : 'View brief',
        };
      });

    // Prepend any newly added scheduled/manual cases so lawyer sees them in the green hero card too
    const customCaseTasks: UpNextTaskInfo[] = newlyAddedCases.map((c) => ({
      id: `hero-${c.id}`,
      badgeLabel: `NEW MATTER · ${c.status}`,
      statusText: c.category === 'scheduled' ? 'Confirmed' : 'New Entry',
      title: c.title,
      meta: `Case ${c.caseNumber} · ${c.court}`,
      dayLabel: c.dateLabel,
      timeLabel: c.dateValue,
      route: `/(lawyer)/case-details/${c.id}`,
      ctaLabel: 'View brief',
    }));

    return {
      metrics: {
        activeMatters: cases.length,
        thisWeekEvents: weekAgendaWorks.length + extraScheduled,
        tasksDue: deadlines.length,
      },
      nextHearingDateText: `${formattedTomorrow}, 9:30 AM`,
      dailyTasks: [...customCaseTasks, ...workTasks],
    };
  }, [cases]);

  const value = useMemo<LawyerCasesContextValue>(
    () => ({
      cases,
      addCase,
      metrics,
      nextHearingDateText,
      dailyTasks,
    }),
    [cases, addCase, metrics, nextHearingDateText, dailyTasks]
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
