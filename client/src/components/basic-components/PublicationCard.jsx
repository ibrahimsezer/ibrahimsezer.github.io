import React from 'react';
import { motion } from 'framer-motion';
import { FaBookOpen, FaExternalLinkAlt } from 'react-icons/fa';

const PublicationCard = ({
  title,
  venue = 'Journal Article',
  venueLink,
  paragraphs = [],
  metrics = [],
  tags = [],
  link,
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -3 }}
      className="relative group rounded-2xl p-[1px] bg-gradient-to-r from-blue-500/30 via-purple-500/40 to-blue-500/30 hover:from-blue-400/60 hover:via-purple-500/70 hover:to-blue-400/60 transition-all duration-300 shadow-xl"
    >
      <div className="rounded-2xl bg-gray-800/95 backdrop-blur-sm p-6 sm:p-8 flex flex-col gap-5">
        {/* Top Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          {venueLink ? (
            <a
              href={venueLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 hover:bg-purple-500/25 border border-purple-400/30 hover:border-purple-400/60 text-purple-300 hover:text-purple-200 text-xs sm:text-sm font-medium transition-colors duration-200"
            >
              <FaBookOpen className="w-3.5 h-3.5" />
              <span>{venue}</span>
            </a>
          ) : (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-300 text-xs sm:text-sm font-medium">
              <FaBookOpen className="w-3.5 h-3.5" />
              <span>{venue}</span>
            </div>
          )}

          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-lg bg-gradient-to-r from-blue-500/20 to-purple-600/20 hover:from-blue-500/35 hover:to-purple-600/35 border border-purple-400/30 text-blue-300 hover:text-white text-xs sm:text-sm font-medium transition-all duration-200"
            >
              <span>Read Paper</span>
              <FaExternalLinkAlt className="w-3 h-3" />
            </a>
          )}
        </div>

        {/* Title */}
        <h3 className="text-lg sm:text-xl md:text-2xl font-bold leading-snug text-white group-hover:text-blue-200 transition-colors">
          {link ? (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline decoration-purple-400/60 underline-offset-4"
            >
              {title}
            </a>
          ) : (
            title
          )}
        </h3>

        {/* Content Paragraphs */}
        <div className="space-y-3 text-gray-300 text-sm sm:text-base leading-relaxed">
          {paragraphs.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </div>

        {/* Highlight Metrics */}
        {metrics.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            {metrics.map((metric, index) => (
              <div
                key={index}
                className="rounded-xl bg-gray-900/70 border border-white/10 px-4 py-3 flex flex-col"
              >
                <span className="text-xs uppercase tracking-wider text-gray-400">
                  {metric.label}
                </span>
                <span className="text-base sm:text-lg font-semibold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 mt-0.5">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
            {tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-700/70 rounded-full text-xs sm:text-sm text-gray-200"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
};

export default PublicationCard;
