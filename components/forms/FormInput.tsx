import React from 'react'

type FormInputProps = {
    label: string
    id: string
    name: string
    type?: 'text' | 'email' | 'tel' | 'password' | 'number'
    value: string
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    placeholder?: string
    required?: boolean
    className?: string
}

const FormInput = ({
    label,
    id,
    name,
    type = 'text',
    value,
    onChange,
    placeholder,
    required = false,
    className = ''
}: FormInputProps) => {
    return (
        <div className={className}>
            <label htmlFor={id} className="block text-sm font-medium mb-2">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <input
                type={type}
                id={id}
                name={name}
                value={value}
                onChange={onChange}
                required={required}
                placeholder={placeholder}
                className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:border-gray-400 transition-colors"
            />
        </div>
    )
}

export default FormInput