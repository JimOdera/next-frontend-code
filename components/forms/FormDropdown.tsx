'use client';

import React, { useState, useRef, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

type FormDropdownProps = {
    label: string
    id: string
    value: string
    options: string[]
    onChange: (value: string) => void
    required?: boolean
    className?: string
}

const FormDropdown = ({
    label,
    id,
    value,
    options,
    onChange,
    required = false,
    className = ''
}: FormDropdownProps) => {
    const [isOpen, setIsOpen] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    return (
        <div ref={dropdownRef} className={className}>
            <label htmlFor={id} className="block text-sm font-medium mb-2">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <div className="relative">
                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm text-left focus:outline-none focus:border-gray-400 flex items-center justify-between bg-white transition-colors"
                >
                    <span className={!value ? 'text-gray-500' : 'text-gray-900'}>
                        {value || 'Select an option'}
                    </span>
                    <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <ChevronDown size={16} className="text-gray-500" />
                    </motion.div>
                </button>

                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="absolute w-full mt-2 bg-white border border-gray-300 rounded-md shadow-lg z-10 max-h-80 overflow-y-auto"
                        >
                            {options.map((option, index) => (
                                <motion.button
                                    key={option}
                                    type="button"
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    onClick={() => {
                                        onChange(option)
                                        setIsOpen(false)
                                    }}
                                    className={`w-full px-4 py-2.5 text-sm text-left hover:bg-slate-100 transition-colors ${value === option ? 'bg-slate-50 font-medium text-slate-900' : 'text-gray-700'
                                        }`}
                                >
                                    {option}
                                </motion.button>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    )
}

export default FormDropdown