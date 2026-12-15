export function formatClock(iso: string): string {
    return new Date(iso).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

function dayStart(d: Date): number {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

/** TODAY / YESTERDAY / SEP 16 */
export function formatDayLabel(iso: string): string {
    const d = new Date(iso);
    const diffDays = Math.round((dayStart(new Date()) - dayStart(d)) / 86400000);
    if (diffDays === 0) return 'TODAY';
    if (diffDays === 1) return 'YESTERDAY';
    return d.toLocaleDateString([], { month: 'short', day: 'numeric' }).toUpperCase();
}

/** Conversation list stamp: clock today, "Yesterday", or "Sep 16". */
export function formatListStamp(iso: string | null): string {
    if (!iso) return '';
    const d = new Date(iso);
    const diffDays = Math.round((dayStart(new Date()) - dayStart(d)) / 86400000);
    if (diffDays === 0) return formatClock(iso);
    if (diffDays === 1) return 'Yesterday';
    return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
}

export function getInitials(name: string): string {
    return name
        .split(' ')
        .filter(Boolean)
        .map((n) => n[0])
        .join('')
        .substring(0, 2)
        .toUpperCase();
}

export function formatFileSize(bytes: number | null | undefined): string {
    if (!bytes) return '';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
