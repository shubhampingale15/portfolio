import React, { useState, useEffect } from 'react';
import {
  X,
  Download,
  Mail,
  Phone,
  Linkedin,
  Github,
  Copy,
  Check,
  Send,
} from 'lucide-react';

export function ContactModal({ profile, onClose }) {
  const [copiedField, setCopiedField] = useState(null);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const email = profile?.links?.email || 'shubham.pingale.iitkgp@gmail.com';
  const phone = profile?.links?.phone || '+91 9421684652';
  const telHref = `tel:${phone.replace(/\s+/g, '')}`;

  const handleCopy = async (value, field) => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  const handleMailto = (e) => {
    e.preventDefault();
    const s = encodeURIComponent(subject || 'Reaching out via your portfolio');
    const b = encodeURIComponent(message || 'Hi Shubham,');
    window.location.href = `mailto:${email}?subject=${s}&body=${b}`;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Contact and Download CV"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white dark:bg-[#1E2227] border border-neutral-200 dark:border-neutral-800 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-200 dark:border-neutral-800">
          <h2 className="text-base font-bold">Contact Me</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="p-1.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Direct Email & Phone Cards */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-neutral-100 dark:bg-[#25292E]">
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-2.5 min-w-0 hover:underline"
              >
                <span className="w-8 h-8 rounded-lg bg-[#4A5DF9]/15 text-[#4A5DF9] flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400">Email</p>
                  <p className="text-xs sm:text-sm font-semibold truncate">{email}</p>
                </div>
              </a>
              <button
                type="button"
                onClick={() => handleCopy(email, 'email')}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#1E2227] border border-neutral-200 dark:border-neutral-700 text-xs font-semibold flex-shrink-0 hover:opacity-90"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-neutral-100 dark:bg-[#25292E]">
              <a
                href={telHref}
                className="flex items-center gap-2.5 min-w-0 hover:underline"
              >
                <span className="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400">Phone</p>
                  <p className="text-xs sm:text-sm font-semibold truncate">{phone}</p>
                </div>
              </a>
              <button
                type="button"
                onClick={() => handleCopy(phone, 'phone')}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#1E2227] border border-neutral-200 dark:border-neutral-700 text-xs font-semibold flex-shrink-0 hover:opacity-90"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Primary Actions & Social Links */}
          <div className="flex flex-wrap gap-2">
            <a
              href={profile?.links?.cvUrl}
              download
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#4A5DF9] hover:bg-[#3f51e0] text-white text-xs font-semibold transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Download CV
            </a>
            {profile?.links?.linkedin && (
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-neutral-100 dark:bg-[#25292E] hover:opacity-90 text-xs font-semibold"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#4A5DF9]" />
                LinkedIn
              </a>
            )}
            {profile?.links?.github && (
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-neutral-100 dark:bg-[#25292E] hover:opacity-90 text-xs font-semibold"
              >
                <Github className="w-3.5 h-3.5" />
                GitHub
              </a>
            )}
          </div>

          {/* Zero-cost mailto Quick Composer */}
          <form onSubmit={handleMailto} className="space-y-2.5 pt-3 border-t border-neutral-200 dark:border-neutral-800">
            <p className="text-[11px] font-semibold text-neutral-500 uppercase tracking-wider">
              Quick Note (opens your mail client)
            </p>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject (e.g., Product / Consulting Opportunity)"
              aria-label="Email subject"
              className="w-full px-3 py-2 rounded-lg bg-neutral-100 dark:bg-[#25292E] text-sm focus:outline-none focus:ring-2 focus:ring-[#4A5DF9]"
            />
            <textarea
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write a quick message..."
              aria-label="Email message"
              className="w-full px-3 py-2 rounded-lg bg-neutral-100 dark:bg-[#25292E] text-sm focus:outline-none focus:ring-2 focus:ring-[#4A5DF9] resize-none"
            />
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-black text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <Send className="w-4 h-4" />
              Compose Email
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
