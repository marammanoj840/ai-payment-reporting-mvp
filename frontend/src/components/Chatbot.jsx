import React, { useState, useRef, useEffect } from 'react';
import { sendChatQuery } from '../api';
import { Send, Bot, Sparkles, X } from 'lucide-react';
import { cn } from '../utils/cn';

const Chatbot = () => {
    const [query, setQuery] = useState('');
    const [conversation, setConversation] = useState([]);
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [conversation]);

    const handleSend = async () => {
        if (!query.trim()) return;

        const userMessage = { sender: 'user', text: query };
        setConversation((prev) => [...prev, userMessage]);
        setLoading(true);
        setQuery('');

        try {
            const result = await sendChatQuery(userMessage.text);
            const botMessage = { sender: 'bot', text: result.response };
            setConversation((prev) => [...prev, botMessage]);
        } catch (error) {
            const errorMessage = { sender: 'bot', text: "Service unreachable." };
            setConversation((prev) => [...prev, errorMessage]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card-panel h-full flex flex-col relative overflow-hidden">
            {/* Header */}
            <div className="p-5 border-b border-white/5 flex items-center justify-between bg-card/50 backdrop-blur-sm">
                <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/20 rounded-lg">
                        <Sparkles className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                        <h3 className="font-bold text-white text-sm">FinNexus AI</h3>
                        <p className="text-xs text-text-muted">Enterprise Assistant</p>
                    </div>
                </div>
                <div className="px-2 py-1 bg-green-500/10 rounded-full border border-green-500/20">
                    <span className="text-[10px] font-bold text-green-400 uppercase tracking-wider flex items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5 animate-pulse"></span>
                        Online
                    </span>
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
                {conversation.length === 0 && (
                    <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                        <Bot className="w-12 h-12 text-gray-500 mb-4" />
                        <p className="text-text-secondary text-sm font-medium">Ready to analyze <br /> transaction data.</p>
                    </div>
                )}

                {conversation.map((msg, idx) => (
                    <div key={idx} className={cn("flex flex-col space-y-1 animate-fadeIn", msg.sender === 'user' ? 'items-end' : 'items-start')}>
                        <div className={cn(
                            "max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed",
                            msg.sender === 'user'
                                ? "bg-primary text-white rounded-br-sm"
                                : "bg-input text-gray-200 border border-white/5 rounded-bl-sm"
                        )}>
                            {msg.text}
                        </div>
                        <span className="text-[10px] text-gray-600 px-1">Just now</span>
                    </div>
                ))}

                {loading && (
                    <div className="flex justify-start">
                        <div className="bg-input border border-white/5 px-4 py-3 rounded-2xl rounded-bl-sm">
                            <div className="flex space-x-1.5">
                                <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></div>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-white/5 bg-card/30">
                <div className="relative">
                    <input
                        type="text"
                        className="w-full bg-input text-white text-sm border border-white/5 rounded-xl pl-4 pr-12 py-3.5 focus:outline-none focus:ring-1 focus:ring-primary/50 placeholder-gray-600 transition-all"
                        placeholder="Ask AI Insight..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    />
                    <button
                        onClick={handleSend}
                        disabled={loading}
                        className="absolute right-2 top-2 p-1.5 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Send className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Chatbot;
