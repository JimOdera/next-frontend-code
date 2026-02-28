// components/forms/FormCheckbox.tsx

import React from 'react'

type FormCheckboxProps = {
    label: string
    id: string
    name: string
    checked: boolean
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    description?: string
    className?: string
}

const FormCheckbox = ({
    label,
    id,
    name,
    checked,
    onChange,
    description,
    className = ''
}: FormCheckboxProps) => {
    return (
        <div className={`flex items-start gap-3 ${className}`}>
            <input
                type="checkbox"
                id={id}
                name={name}
                checked={checked}
                onChange={onChange}
                className="mt-0.5 h-4 w-4 rounded border-gray-300 accent-black cursor-pointer"
            />
            <div className="flex flex-col">
                <label htmlFor={id} className="text-sm font-medium cursor-pointer select-none">
                    {label}
                </label>
                {description && (
                    <p className="text-xs text-gray-500 mt-0.5">{description}</p>
                )}
            </div>
        </div>
    )
}

export default FormCheckbox