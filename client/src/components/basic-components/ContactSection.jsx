import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMedium,
  FaDev,
  FaCopy,
  FaCheck,
  FaFilePdf,
  FaDownload,
  FaExternalLinkAlt,
} from 'react-icons/fa';

const EMAIL = 'ibrahimsezer.ceng@gmail.com';
const CV_PATH = 'cv/ibrahimsezer_cv.pdf';

const SOCIAL_CARDS = [
  {
    name: 'GitHub',
    handle: '@ibrahimsezer',
    href: 'https://github.com/ibrahimsezer',
    icon: <FaGithub className="w-5 h-5" />,
    accent: 'hover:border-gray-400/50 hover:text-white',
  },
  {
    name: 'LinkedIn',
    handle: 'in/ibrahim-sezer',
    href: 'https://www.linkedin.com/in/ibrahim-sezer',
    icon: <FaLinkedin className="w-5 h-5" />,
    accent: 'hover:border-sky-400/50 hover:text-sky-300',
  },
  {
    name: 'Medium',
    handle: '@ibrahimsezer',
    href: 'https://medium.com/@ibrahimsezer',
    icon: <FaMedium className="w-5 h-5" />,
    accent: 'hover:border-emerald-400/50 hover:text-emerald-300',
  },
  {
    name: 'Dev.to',
    handle: '@ibrahimsezer',
    href: 'https://dev.to/ibrahimsezer',
    icon: <FaDev className="w-5 h-5" />,
    accent: 'hover:border-purple-400/50 hover:text-purple-300',
  },
];

const ContactSection = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="rounded-2xl p-[1px] bg-gradient-to-r from-blue-500/30 via-purple-500/40 to-blue-500/30 shadow-2xl">
        <div className="rounded-2xl bg-gray-800/95 backdrop-blur-sm p-6 sm:p-10">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              Interested in collaborating on AI, mobile, or full-stack software projects, or have an opportunity in mind? Feel free to reach out directly or view my resume.
            </p>
          </div>

          {/* Primary Actions: Email + CV */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {/* Email Card */}
            <div className="rounded-xl bg-gray-900/75 border border-white/10 p-5 flex flex-col justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-400 shrink-0">
                  <FaEnvelope className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="block text-xs uppercase tracking-wider text-gray-400">
                    Direct Email
                  </span>
                  <span className="block text-sm sm:text-base font-medium text-white truncate">
                    {EMAIL}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 text-white text-sm font-medium transition-all"
                >
                  <FaEnvelope className="w-3.5 h-3.5" />
                  <span>Send Email</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 border border-white/10 text-gray-200 text-sm font-medium transition-colors"
                >
                  {copied ? (
                    <>
                      <FaCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <FaCopy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* CV Card */}
            <div className="rounded-xl bg-gray-900/75 border border-white/10 p-5 flex flex-col justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-500/15 border border-purple-400/30 flex items-center justify-center text-purple-400 shrink-0">
                  <FaFilePdf className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="block text-xs uppercase tracking-wider text-gray-400">
                    Curriculum Vitae
                  </span>
                  <span className="block text-sm sm:text-base font-medium text-white truncate">
                    İbrahim Sezer — Resume (PDF)
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <a
                  href={CV_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-purple-500/20 hover:bg-purple-500/35 border border-purple-400/40 text-purple-200 hover:text-white text-sm font-medium transition-all"
                >
                  <FaExternalLinkAlt className="w-3 h-3" />
                  <span>Preview CV</span>
                </a>
                <a
                  href={CV_PATH}
                  download="Ibrahim_Sezer_CV.pdf"
                  aria-label="Download CV as PDF"
                  className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 border border-white/10 text-gray-200 text-sm font-medium transition-colors"
                >
                  <FaDownload className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
              </div>
            </div>
          </div>

          {/* Social Links Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {SOCIAL_CARDS.map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                className={`rounded-xl bg-gray-900/60 border border-white/10 p-3.5 flex items-center gap-3 text-gray-300 transition-colors ${item.accent}`}
              >
                <span className="shrink-0">{item.icon}</span>
                <div className="min-w-0">
                  <span className="block text-sm font-medium text-white leading-tight">
                    {item.name}
                  </span>
                  <span className="block text-xs text-gray-400 truncate">
                    {item.handle}
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-12 pb-20 text-center text-xs sm:text-sm text-gray-500">
        <p>© {new Date().getFullYear()} İbrahim Sezer. Built with React &amp; Tailwind CSS.</p>
      </footer>
    </div>
  );
};

export default ContactSection;
