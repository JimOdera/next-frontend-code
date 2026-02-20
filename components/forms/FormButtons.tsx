import React from 'react'

type FormButtonsProps = {
    onCancel: () => void
    submitText?: string
    cancelText?: string
    isSubmitting?: boolean
}

const FormButtons = ({
    onCancel,
    submitText = 'Submit',
    cancelText = 'Cancel',
    isSubmitting = false
}: FormButtonsProps) => {
    return (
        <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
            <button
                type="button"
                onClick={onCancel}
                disabled={isSubmitting}
                className="px-6 py-2.5 border border-slate-900 text-slate-900 text-sm font-semibold rounded-lg hover:bg-slate-900/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {cancelText}
            </button>
            <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 bg-slate-900 text-white text-sm font-semibold rounded-lg hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {isSubmitting ? 'Submitting...' : submitText}
            </button>
        </div>
    )
}

export default FormButtons