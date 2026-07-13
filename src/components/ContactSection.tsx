import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ContactMessage } from '../types';
import { useTheme } from '../ThemeContext';
import { Send, CheckCircle, Mail, AlertCircle, MessageSquare, ClipboardList, Trash2 } from 'lucide-react';

export default function ContactSection() {
  const { activeTheme } = useTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Recruitment Inquiry');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [sentMessages, setSentMessages] = useState<ContactMessage[]>([]);

  // Load sent messages from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('nol_sent_messages');
    if (saved) {
      try {
        setSentMessages(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSending(true);

    setTimeout(() => {
      const newMessage: ContactMessage = {
        id: 'msg-' + Date.now(),
        name,
        email,
        subject,
        message,
        timestamp: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      };

      const updated = [newMessage, ...sentMessages];
      setSentMessages(updated);
      localStorage.setItem('nol_sent_messages', JSON.stringify(updated));

      setIsSending(false);
      setSuccess(true);

      // Reset form
      setName('');
      setEmail('');
      setMessage('');
      setSubject('Recruitment Inquiry');
    }, 1200);
  };

  const deleteMessage = (id: string) => {
    const filtered = sentMessages.filter(m => m.id !== id);
    setSentMessages(filtered);
    localStorage.setItem('nol_sent_messages', JSON.stringify(filtered));
  };

  return (
    <section id="contact" className="space-y-6 pt-4 transition-all duration-300">
      <span className={`text-6xl ${activeTheme.fontTitle} leading-none block ${activeTheme.numberColor} mb-[-12px] transition-all`}>05</span>
      <h2 className={`text-xl ${activeTheme.fontTitle} font-bold tracking-tight ${activeTheme.text} border-b ${activeTheme.divider} pb-2 flex items-center gap-2 transition-all`}>
        <MessageSquare size={18} className={activeTheme.text} />
        <span>Connect & Enquire</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Contact Form */}
        <div className={`${activeTheme.cardBg} border ${activeTheme.cardBorder} ${activeTheme.rounded} ${activeTheme.shadow} p-6 space-y-4 transition-all duration-300`}>
          <div className="space-y-1">
            <h3 className={`text-xs uppercase font-bold tracking-widest ${activeTheme.text} font-mono`}>Send a Direct Message</h3>
            <p className={`text-[10px] ${activeTheme.textMuted} font-medium`}>Have a role, consulting gig, or project? Reach out below.</p>
          </div>

          <AnimatePresence mode="wait">
            {!success ? (
              <motion.form 
                key="contact-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-3.5 text-xs"
              >
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className={`text-[10px] ${activeTheme.textMuted} font-semibold uppercase`}>Your Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className={`w-full ${activeTheme.badgeBg} border ${activeTheme.cardBorder} ${activeTheme.rounded} p-2.5 ${activeTheme.text} focus:outline-none focus:border-current font-sans transition-all duration-300 placeholder:opacity-40`}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className={`text-[10px] ${activeTheme.textMuted} font-semibold uppercase`}>Your Email</label>
                    <input 
                      type="email" 
                      placeholder="e.g. john@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className={`w-full ${activeTheme.badgeBg} border ${activeTheme.cardBorder} ${activeTheme.rounded} p-2.5 ${activeTheme.text} focus:outline-none focus:border-current font-sans transition-all duration-300 placeholder:opacity-40`}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className={`text-[10px] ${activeTheme.textMuted} font-semibold uppercase`}>Subject Purpose</label>
                  <select 
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className={`w-full ${activeTheme.badgeBg} border ${activeTheme.cardBorder} ${activeTheme.rounded} p-2.5 ${activeTheme.text} focus:outline-none focus:border-current font-sans transition-all duration-300`}
                  >
                    <option value="Recruitment Inquiry" className="text-black">Recruitment Inquiry (Full-time / Remote)</option>
                    <option value="Freelance Consultation" className="text-black">Freelance Consulting / Project Contract</option>
                    <option value="Technical Interview Request" className="text-black">Technical Coding Assessment Request</option>
                    <option value="General Greetings" className="text-black">Just Saying Hello! 👋</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className={`text-[10px] ${activeTheme.textMuted} font-semibold uppercase`}>Inquiry Message</label>
                  <textarea 
                    rows={4}
                    placeholder="Describe your project, budget, or role specifications..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    className={`w-full ${activeTheme.badgeBg} border ${activeTheme.cardBorder} ${activeTheme.rounded} p-2.5 ${activeTheme.text} focus:outline-none focus:border-current resize-none font-sans transition-all duration-300 placeholder:opacity-40`}
                  />
                </div>

                <button 
                  type="submit"
                  disabled={isSending}
                  className={`w-full ${activeTheme.primaryBtn} ${activeTheme.rounded} font-bold py-2.5 transition-colors flex items-center justify-center gap-1.5 cursor-pointer uppercase tracking-wider text-[10px]`}
                >
                  {isSending ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      <span>Sending Securely...</span>
                    </>
                  ) : (
                    <>
                      <Send size={12} />
                      <span>Dispatch Message</span>
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div 
                key="contact-success"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-6 space-y-4"
              >
                <div className={`w-12 h-12 ${activeTheme.accentBg} ${activeTheme.text} ${activeTheme.rounded} border ${activeTheme.cardBorder} flex items-center justify-center mx-auto mb-1`}>
                  <CheckCircle size={24} />
                </div>
                <div className="space-y-1">
                  <h4 className={`text-sm ${activeTheme.fontTitle} font-extrabold ${activeTheme.text}`}>Message Dispatched!</h4>
                  <p className={`text-[10px] ${activeTheme.textMuted} font-medium`}>It has been logged in your local browser storage box below.</p>
                </div>
                <button 
                  onClick={() => setSuccess(false)}
                  className={`${activeTheme.primaryBtn} ${activeTheme.rounded} font-bold text-[10px] px-4 py-2 transition-colors cursor-pointer uppercase tracking-wider`}
                >
                  Send Another Message
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Local Recruiter Outbox */}
        <div className={`${activeTheme.cardBg} border ${activeTheme.cardBorder} ${activeTheme.rounded} ${activeTheme.shadow} p-6 flex flex-col justify-between transition-all duration-300`}>
          <div className="space-y-3 flex-1">
            <div className="space-y-1">
              <h3 className={`text-xs uppercase font-bold tracking-widest ${activeTheme.textMuted} font-mono flex items-center gap-1.5`}>
                <ClipboardList size={14} className={activeTheme.text} />
                <span>Simulated Mailbox outbox</span>
              </h3>
              <p className={`text-[10px] ${activeTheme.textMutedMore} font-medium`}>This outbox demonstrates client-side persistence.</p>
            </div>

            {sentMessages.length === 0 ? (
              <div className={`h-44 border border-dashed ${activeTheme.cardBorder} ${activeTheme.rounded} flex flex-col items-center justify-center text-center p-4`}>
                <Mail size={24} className={`${activeTheme.textMutedMore} opacity-40 mb-1`} />
                <p className={`text-[10px] ${activeTheme.textMuted} font-semibold`}>Your sent messages will appear here.</p>
                <p className={`text-[8px] ${activeTheme.textMutedMore} font-medium mt-0.5`}>Submit the form on the left to test</p>
              </div>
            ) : (
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {sentMessages.map((msg) => (
                  <div key={msg.id} className={`${activeTheme.badgeBg} border ${activeTheme.cardBorder} ${activeTheme.rounded} p-3 space-y-1.5 hover:border-current/20 transition-all duration-300 relative group`}>
                    <button 
                      onClick={() => deleteMessage(msg.id)}
                      className={`absolute top-2.5 right-2.5 ${activeTheme.textMutedMore} hover:text-red-500 p-1 opacity-0 group-hover:opacity-100 transition-all cursor-pointer`}
                      title="Delete log"
                    >
                      <Trash2 size={12} />
                    </button>
                    
                    <div className="flex justify-between items-start text-[10px]">
                      <div>
                        <span className={`font-bold ${activeTheme.text} block`}>{msg.name}</span>
                        <span className={`text-[8px] ${activeTheme.textMutedMore} font-semibold`}>{msg.email}</span>
                      </div>
                      <span className={`text-[8px] ${activeTheme.textMutedMore} font-mono font-bold`}>{msg.timestamp}</span>
                    </div>

                    <div className={`${activeTheme.cardBg} p-2 ${activeTheme.rounded} text-[9px] border ${activeTheme.cardBorder} leading-normal`}>
                      <span className={`font-bold ${activeTheme.text} block mb-0.5`}>Sub: {msg.subject}</span>
                      <p className={`${activeTheme.textMuted} font-medium line-clamp-2`}>{msg.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className={`pt-3 border-t ${activeTheme.cardBorder} text-[9px] ${activeTheme.textMuted} flex items-center gap-1 mt-4 transition-all`}>
            <AlertCircle size={10} className={`${activeTheme.text} shrink-0 opacity-80`} />
            <span>Messages are preserved in localStorage for recruitment auditing.</span>
          </div>
        </div>

      </div>
    </section>
  );
}
