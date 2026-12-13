export interface LawyerAgendaWork {
  id: string;
  dateKey: string; // YYYY-MM-DD
  time: string;
  category: 'HEARING' | 'CONSULTATION' | 'FILING';
  title: string;
  subtitle?: string;
  meta: string;
  route: string;
}

export interface LawyerDeadlineItem {
  id: string;
  dateKey: string; // YYYY-MM-DD
  dueDateLabel: string;
  title: string;
  caseNumber: string;
  route: string;
}

export interface PreviousMonthWorkEntry {
  id: string;
  dateLabel: string;
  category: 'HEARING' | 'CONSULTATION' | 'FILING';
  title: string;
  caseNumber: string;
  outcome: string;
}

export interface PreviousMonthSummary {
  id: string;
  monthLabel: string;
  shortLabel: string;
  hearingsCount: number;
  consultationsCount: number;
  filingsCount: number;
  completionRate: string;
  highlightNote: string;
  works: PreviousMonthWorkEntry[];
}

export function getStartOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function addDays(date: Date, offset: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + offset);
}

export function formatDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function getMonthYearLabel(date: Date): string {
  return date.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });
}

export function getFullDayHeading(date: Date): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

export function getShortDayMonth(date: Date): string {
  return date.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
  });
}

export function getWeekdayShort(date: Date): string {
  return date
    .toLocaleDateString('en-US', { weekday: 'short' })
    .toUpperCase();
}

export function buildLawyerAgendaWorks(today: Date): LawyerAgendaWork[] {
  const base = getStartOfDay(today);

  return [
    {
      id: 'work-today-1',
      dateKey: formatDateKey(base),
      time: '9:30',
      category: 'HEARING',
      title: 'Estate Dispute & Inheritance',
      subtitle: 'District Court of Colombo',
      meta: 'Case #2026/145 · Courtroom 4',
      route: '/(lawyer)/case-details/2026-145',
    },
    {
      id: 'work-today-2',
      dateKey: formatDateKey(base),
      time: '2:00',
      category: 'CONSULTATION',
      title: 'Sarah Fernando',
      subtitle: 'Pre-trial evidence review',
      meta: 'Chambers · 45 min',
      route: '/(lawyer)/(tabs)/messages',
    },
    {
      id: 'work-day1-1',
      dateKey: formatDateKey(addDays(base, 1)),
      time: '10:15',
      category: 'HEARING',
      title: 'Fernando v. Silva',
      subtitle: 'Court of Appeal, Colombo',
      meta: 'Case #2026/098 · Motion Call',
      route: '/(lawyer)/case-details/2026-098',
    },
    {
      id: 'work-day1-2',
      dateKey: formatDateKey(addDays(base, 1)),
      time: '3:30',
      category: 'CONSULTATION',
      title: 'Ruwan Jayasinghe',
      subtitle: 'Signed affidavit walkthrough',
      meta: 'Colombo 03 Chambers · 30 min',
      route: '/(lawyer)/(tabs)/messages',
    },
    {
      id: 'work-day2-1',
      dateKey: formatDateKey(addDays(base, 2)),
      time: '11:00',
      category: 'FILING',
      title: 'File Witness Statement',
      subtitle: 'District Court Registry',
      meta: 'Case #2026/145 · Before 1:00 PM',
      route: '/(lawyer)/case-details/2026-145',
    },
    {
      id: 'work-day3-1',
      dateKey: formatDateKey(addDays(base, 3)),
      time: '9:45',
      category: 'HEARING',
      title: 'Land Partition & Title',
      subtitle: 'District Court of Kandy',
      meta: 'Case #2026/212 · Survey Inquiry',
      route: '/(lawyer)/case-details/2026-212',
    },
    {
      id: 'work-day4-1',
      dateKey: formatDateKey(addDays(base, 4)),
      time: '1:30',
      category: 'CONSULTATION',
      title: 'Kamal Senanayake',
      subtitle: 'Commercial Lease Arbitration',
      meta: 'Case #2026/174 · Board Briefing',
      route: '/(lawyer)/(tabs)/messages',
    },
    {
      id: 'work-day6-1',
      dateKey: formatDateKey(addDays(base, 6)),
      time: '10:00',
      category: 'HEARING',
      title: 'Commercial Lease Arbitration',
      subtitle: 'Commercial High Court, Colombo',
      meta: 'Case #2026/174 · Settlement Mention',
      route: '/(lawyer)/case-details/2026-174',
    },
  ];
}

export function buildLawyerDeadlines(today: Date): LawyerDeadlineItem[] {
  const base = getStartOfDay(today);

  const d0 = addDays(base, 1);
  const d1 = addDays(base, 2);
  const d2 = addDays(base, 4);
  const d3 = addDays(base, 7);

  return [
    {
      id: 'dl-1',
      dateKey: formatDateKey(d0),
      dueDateLabel: getShortDayMonth(d0),
      title: 'Submit certified deed copies',
      caseNumber: '#2026/098',
      route: '/(lawyer)/case-details/2026-098',
    },
    {
      id: 'dl-2',
      dateKey: formatDateKey(d1),
      dueDateLabel: getShortDayMonth(d1),
      title: 'File witness statement',
      caseNumber: '#2026/145',
      route: '/(lawyer)/case-details/2026-145',
    },
    {
      id: 'dl-3',
      dateKey: formatDateKey(d2),
      dueDateLabel: getShortDayMonth(d2),
      title: 'Lodge Surveyor General plan objection',
      caseNumber: '#2026/212',
      route: '/(lawyer)/case-details/2026-212',
    },
    {
      id: 'dl-4',
      dateKey: formatDateKey(d3),
      dueDateLabel: getShortDayMonth(d3),
      title: 'File arbitration settlement terms',
      caseNumber: '#2026/174',
      route: '/(lawyer)/case-details/2026-174',
    },
  ];
}

export function buildPreviousMonthsSummaries(today: Date): PreviousMonthSummary[] {
  const offsets = [1, 2, 3];
  const templates = [
    {
      hearingsCount: 11,
      consultationsCount: 14,
      filingsCount: 8,
      completionRate: '97%',
      highlightNote: 'Strong progress across District Court Colombo & Commercial High Court dockets.',
      works: [
        {
          id: 'pm1-w1',
          dateLabel: '24th',
          category: 'HEARING' as const,
          title: 'Estate Dispute & Inheritance — Interim Order',
          caseNumber: '#2026/145',
          outcome: 'Interim stay granted; fixed for trial',
        },
        {
          id: 'pm1-w2',
          dateLabel: '18th',
          category: 'FILING' as const,
          title: 'Amended Plaint & List of Witnesses Filed',
          caseNumber: '#2026/098',
          outcome: 'Accepted by Court of Appeal Registry',
        },
        {
          id: 'pm1-w3',
          dateLabel: '09th',
          category: 'CONSULTATION' as const,
          title: 'Chambers Settlement Conference — Board Review',
          caseNumber: '#2026/174',
          outcome: 'Draft settlement schedule approved',
        },
      ],
    },
    {
      hearingsCount: 9,
      consultationsCount: 12,
      filingsCount: 6,
      completionRate: '94%',
      highlightNote: 'Completed pre-trial document discovery and client affidavit verifications.',
      works: [
        {
          id: 'pm2-w1',
          dateLabel: '27th',
          category: 'HEARING' as const,
          title: 'Land Partition & Title — Preliminary Survey Call',
          caseNumber: '#2026/212',
          outcome: 'Commission issued to Surveyor General',
        },
        {
          id: 'pm2-w2',
          dateLabel: '14th',
          category: 'FILING' as const,
          title: 'Written Submissions — Commercial Arbitration',
          caseNumber: '#2026/174',
          outcome: 'Served on opposing counsel',
        },
        {
          id: 'pm2-w3',
          dateLabel: '05th',
          category: 'CONSULTATION' as const,
          title: 'Initial Client Brief & Retainer Sign-off',
          caseNumber: '#2026/212',
          outcome: 'Retainer & deed bundle archived',
        },
      ],
    },
    {
      hearingsCount: 8,
      consultationsCount: 10,
      filingsCount: 5,
      completionRate: '100%',
      highlightNote: 'Zero missed filings; all urgent injunction matters cleared on schedule.',
      works: [
        {
          id: 'pm3-w1',
          dateLabel: '21st',
          category: 'HEARING' as const,
          title: 'Fernando v. Silva — Leave to Appeal Support',
          caseNumber: '#2026/098',
          outcome: 'Leave granted; notice issued',
        },
        {
          id: 'pm3-w2',
          dateLabel: '11th',
          category: 'FILING' as const,
          title: 'Proxy & Probate Petition Registration',
          caseNumber: '#2026/145',
          outcome: 'Registered at District Court Colombo',
        },
      ],
    },
  ];

  return offsets.map((monthOffset, idx) => {
    const refDate = new Date(today.getFullYear(), today.getMonth() - monthOffset, 1);
    const tpl = templates[idx];
    return {
      id: `prev-month-${monthOffset}`,
      monthLabel: refDate.toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      }),
      shortLabel: refDate.toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
      }),
      hearingsCount: tpl.hearingsCount,
      consultationsCount: tpl.consultationsCount,
      filingsCount: tpl.filingsCount,
      completionRate: tpl.completionRate,
      highlightNote: tpl.highlightNote,
      works: tpl.works,
    };
  });
}
