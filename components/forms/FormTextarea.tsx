import React from 'react'

type FormTextareaProps = {
    label: string
    id: string
    name: string
    value: string
    onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
    placeholder?: string
    required?: boolean
    rows?: number
    className?: string
}

const FormTextarea = ({
    label,
    id,
    name,
    value,
    onChange,
    placeholder,
    required = false,
    rows = 4,
    className = ''
}: FormTextareaProps) => {
    return (
        <div className={className}>
            <label htmlFor={id} className="block text-sm font-medium mb-2">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <textarea
                id={id}
                name={name}
                value={value}
                onChange={onChange}
                required={required}
                placeholder={placeholder}
                rows={rows}
                className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:border-gray-400 transition-colors resize-none"
            />
        </div>
    )
}

export default FormTextarea