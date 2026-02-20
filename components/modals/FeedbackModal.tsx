'use client';

import React, { useState } from 'react';
import { X, MessageSquare, Send } from 'lucide-react';
import FormInput from '@/components/forms/FormInput';
import FormDropdown from '@/components/forms/FormDropdown';
import FormTextarea from '@/components/forms/FormTextarea';
import FormButtons from '@/components/forms/FormButtons';

interface FeedbackModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const FEEDBACK_TYPES = [
    'General Feedback',
    'Bug Report',
    'Feature Request',
    'Improvement Suggestion'
];

const FeedbackModal: React.FC<FeedbackModalProps> = ({ isOpen, onClose }) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [feedbackData, setFeedbackData] = useState({
        type: 'General Feedback',
        subject: '',
        message: ''
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));
            console.log('Feedback submitted:', feedbackData);

            // Reset form and close modal
            setFeedbackData({ type: 'General Feedback', subject: '', message: '' });
            onClose();
        } catch (error) {
            console.error('Error submitting feedback:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFeedbackData({ ...feedbackData, [e.target.name]: e.target.value });
    };

    const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setFeedbackData({ ...feedbackData, [e.target.name]: e.target.value });
    };

    const handleTypeChange = (value: string) => {
        setFeedbackData({ ...feedbackData, type: value });
    };

    return (
        <div
            className={`
                fixed top-0 right-0 h-full w-full md:w-[480px] bg-white shadow-2xl z-50
                transform transition-transform duration-300 ease-in-out
                ${isOpen ? "translate-x-0" : "translate-x-full"}
                hidden md:block
            `}
        >
            <div className="h-full flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200 flex-shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                            <MessageSquare className="text-purple-600" size={20} />
                        </div>
                        <div>
                            <h2 className="text-lg font-semibold text-gray-900">Send Feedback</h2>
                            <p className="text-xs text-gray-500">We'd love to hear from you</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-lg hover:bg-gray-100 transition"
                        disabled={isSubmitting}
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
                    {/* Feedback Type Dropdown */}
                    <FormDropdown
                        label="Feedback Type"
                        id="feedbackType"
                        value={feedbackData.type}
                        options={FEEDBACK_TYPES}
                        onChange={handleTypeChange}
                        required
                    />

                    {/* Subject Input */}
                    <FormInput
                        label="Subject"
                        id="subject"
                        name="subject"
                        type="text"
                        value={feedbackData.subject}
                        onChange={handleInputChange}
                        placeholder="Brief description of your feedback"
                        required
                    />

                    {/* Message Textarea */}
                    <FormTextarea
                        label="Message"
                        id="message"
                        name="message"
                        value={feedbackData.message}
                        onChange={handleTextareaChange}
                        placeholder="Tell us more about your feedback..."
                        rows={8}
                        required
                    />

                    {/* Character Counter */}
                    <p className="text-xs text-gray-500 -mt-4">
                        {feedbackData.message.length} / 500 characters
                    </p>

                    {/* Info Box */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <p className="text-xs text-blue-800 leading-relaxed">
                            Your feedback helps us improve. We typically respond within 24-48 hours. For urgent issues, please contact support directly.
                        </p>
                    </div>

                    {/* Custom Buttons with Send Icon */}
                    <div className="flex gap-3 pt-4 border-t border-gray-200">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSubmitting}
                            className="flex-1 px-4 py-2.5 border border-slate-900 text-slate-900 rounded-lg hover:bg-slate-900/10 transition font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex-1 px-4 py-2.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition font-medium text-sm flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? (
                                'Sending...'
                            ) : (
                                <>
                                    <Send size={16} />
                                    Send Feedback
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default FeedbackModal;