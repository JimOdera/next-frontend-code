type StatusVariant =
    | "delivered"
    | "pending"
    | "undeliverable"
    | "expired"
    | "rejected"
    | "accepted"
    | "active"
    | "inactive";

interface StatusBadgeProps {
    status: StatusVariant | string;
    /** Show a dot indicator before the label */
    dot?: boolean;
}

const STYLES: Record<string, { badge: string; dot: string }> = {
    delivered:    { badge: "bg-green-100 text-green-700 border-green-200",  dot: "bg-green-500" },
    pending:      { badge: "bg-yellow-100 text-yellow-700 border-yellow-200", dot: "bg-yellow-500" },
    undeliverable:{ badge: "bg-red-100 text-red-700 border-red-200",        dot: "bg-red-500" },
    expired:      { badge: "bg-gray-100 text-gray-600 border-gray-200",     dot: "bg-gray-400" },
    rejected:     { badge: "bg-orange-100 text-orange-700 border-orange-200", dot: "bg-orange-500" },
    accepted:     { badge: "bg-blue-100 text-blue-700 border-blue-200",     dot: "bg-blue-500" },
    active:       { badge: "bg-green-100 text-green-700 border-green-200",  dot: "bg-green-500" },
    inactive:     { badge: "bg-gray-100 text-gray-500 border-gray-200",     dot: "bg-gray-400" },
};

const FALLBACK = { badge: "bg-gray-100 text-gray-600 border-gray-200", dot: "bg-gray-400" };

/**
 * Coloured status pill, optionally with a dot indicator.
 *
 * Usage:
 *   <StatusBadge status="delivered" dot />
 *   <StatusBadge status="PENDING" dot />   ← case-insensitive
 */
export function StatusBadge({ status, dot = false }: StatusBadgeProps) {
    const key = status.toLowerCase().replace(/[^a-z]/g, "");
    const { badge, dot: dotColor } = STYLES[key] ?? FALLBACK;

    return (
        <span className={`inline-flex items-center gap-1.5 border rounded-full px-2.5 py-0.5 text-xs font-semibold ${badge}`}>
            {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />}
            {status.toUpperCase()}
        </span>
    );
}
