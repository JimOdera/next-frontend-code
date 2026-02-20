/**
 * Factory that creates a named placeholder component for steps that
 * haven't been built yet. Drop the import and swap in a real component
 * in the channel's index.ts when ready.
 *
 * Usage:
 *   component: makePlaceholderStep("Send a test email")
 */
export function makePlaceholderStep(label: string) {
    function PlaceholderStep() {
        return (
            <div className="flex flex-col items-center justify-center gap-2 h-24 rounded-lg border-2 border-dashed border-gray-200">
                <span className="text-gray-300 text-2xl">🚧</span>
                <p className="text-sm text-gray-400">
                    <strong className="font-medium">{label}</strong> — content coming soon
                </p>
            </div>
        );
    }
    PlaceholderStep.displayName = `PlaceholderStep(${label})`;
    return PlaceholderStep;
}
