'use client';

import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { useChat } from '@ai-sdk/react';
import { createIdGenerator } from 'ai';

export default function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
        generateId: createIdGenerator({ prefix: 'ahizanchat' }),
        api: '/api/chat', // Assuming this endpoint exists from the template
    });

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
            {/* Chat Window */}
            {isOpen && (
                <div className="mb-4 w-80 md:w-96 h-[500px] bg-white dark:bg-[#1e293b] rounded-2xl shadow-2xl border border-gray-200 dark:border-white/10 flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-200">
                    {/* Header */}
                    <div className="p-4 bg-primary-600 text-white flex justify-between items-center">
                        <div>
                            <h3 className="font-bold text-sm">Assistant AHIZAN</h3>
                            <p className="text-xs text-primary-100">Toujours là pour vous aider</p>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="p-1 hover:bg-white/20 rounded-full transition"
                        >
                            <X size={16} />
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-black/20">
                        {messages.length === 0 && (
                            <div className="text-center text-sm text-gray-500 mt-10 p-4">
                                👋 Bonjour ! Je suis l'IA de AHIZAN. Comment puis-je vous aider à vendre ou acheter aujourd'hui ?
                            </div>
                        )}
                        {messages.map(m => (
                            <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`
                  max-w-[85%] p-3 rounded-2xl text-sm
                  ${m.role === 'user'
                                        ? 'bg-primary-600 text-white rounded-br-none'
                                        : 'bg-white dark:bg-white/10 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-white/5 rounded-bl-none shadow-sm'
                                    }
                `}>
                                    {m.content}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="bg-white dark:bg-white/10 p-3 rounded-2xl rounded-bl-none border border-gray-200 dark:border-white/5 shadow-sm">
                                    <span className="flex gap-1">
                                        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                                        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-100"></span>
                                        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-200"></span>
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Input Area */}
                    <div className="p-3 bg-white dark:bg-[#1e293b] border-t border-gray-100 dark:border-white/10">
                        <form onSubmit={handleSubmit} className="flex gap-2">
                            <input
                                value={input}
                                onChange={handleInputChange}
                                placeholder="Écrivez votre message..."
                                className="flex-1 text-sm bg-gray-100 dark:bg-white/5 border-0 rounded-full px-4 focus:ring-1 focus:ring-primary-500"
                            />
                            <button
                                type="submit"
                                disabled={isLoading || !input.trim()}
                                className="p-2 bg-primary-600 text-white rounded-full hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                            >
                                <Send size={18} />
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Floating Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="h-14 w-14 rounded-full bg-primary-600 hover:bg-primary-700 text-white shadow-lg hover:shadow-primary-600/30 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
            >
                {isOpen ? <X size={24} /> : <MessageCircle size={28} />}
            </button>
        </div>
    );
}
