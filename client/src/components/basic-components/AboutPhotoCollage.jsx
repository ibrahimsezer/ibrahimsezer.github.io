import React, { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 6 Fotoğraflık Kolaj Ayarları
 * Fotoğraflarınızı `client/public/images/collage/` klasörüne aşağıdaki isimlerle
 * ekleyebilir veya buradaki `src` yollarını doğrudan değiştirebilirsiniz.
 *
 * Yerleşim (12 sütunluk grid):
 *  - photo1: Üst tam genişlik yatay banner (12/12)
 *  - photo2: Orta sol dikey portre (3/12)
 *  - photo3: Orta merkez geniş dikey portre (5/12)
 *  - photo4: Orta sağ dikey portre (4/12)
 *  - photo5: Alt sol geniş yatay fotoğraf (8/12)
 *  - photo6: Alt sağ kare fotoğraf (4/12)
 */
const COLLAGE_PHOTOS = [
  {
    id: 1,
    src: 'images/collage/photo1.png',
    alt: 'Collage Photo 1 - Top Banner',
    slotLabel: '01 · Üst Yatay',
    fileHint: 'photo1.png',
    gridClass: 'col-span-12 h-28 sm:h-36 md:h-40',
    objectPosition: 'center center',
    floatAnim: { y: [0, -4, 0] },
    floatDuration: 6.2,
    floatDelay: 0,
    kenBurns: { scale: [1, 1.06, 1], x: [0, 6, 0] },
    kenBurnsDuration: 14,
  },
  {
    id: 2,
    src: 'images/collage/photo2.jpeg',
    alt: 'Collage Photo 2 - Middle Left',
    slotLabel: '02 · Orta Sol',
    fileHint: 'photo2.jpeg',
    gridClass: 'col-span-3 h-56 sm:h-72 md:h-[360px]',
    objectPosition: 'center center',
    floatAnim: { y: [0, 5, 0] },
    floatDuration: 7.0,
    floatDelay: 0.4,
    kenBurns: { scale: [1.02, 1.09, 1.02], y: [0, -5, 0] },
    kenBurnsDuration: 16,
  },
  {
    id: 3,
    src: 'images/collage/photo3.png',
    alt: 'Collage Photo 3 - Middle Center',
    slotLabel: '03 · Orta Merkez',
    fileHint: 'photo3.png',
    gridClass: 'col-span-5 h-56 sm:h-72 md:h-[360px]',
    objectPosition: 'center center',
    floatAnim: { y: [0, -5, 0] },
    floatDuration: 6.6,
    floatDelay: 0.8,
    kenBurns: { scale: [1, 1.07, 1], y: [0, 5, 0] },
    kenBurnsDuration: 15,
  },
  {
    id: 4,
    src: 'images/collage/photo4.png',
    alt: 'Collage Photo 4 - Middle Right',
    slotLabel: '04 · Orta Sağ',
    fileHint: 'photo4.png',
    gridClass: 'col-span-4 h-56 sm:h-72 md:h-[360px]',
    objectPosition: 'center center',
    floatAnim: { y: [0, 4, 0] },
    floatDuration: 7.4,
    floatDelay: 0.2,
    kenBurns: { scale: [1.01, 1.08, 1.01], x: [0, -5, 0] },
    kenBurnsDuration: 17,
  },
  {
    id: 5,
    src: 'images/collage/photo5.png',
    alt: 'Collage Photo 5 - Bottom Left Wide',
    slotLabel: '05 · Alt Geniş',
    fileHint: 'photo5.png',
    gridClass: 'col-span-8 h-32 sm:h-44 md:h-52',
    objectPosition: 'center center',
    floatAnim: { y: [0, -4, 0] },
    floatDuration: 6.8,
    floatDelay: 0.6,
    kenBurns: { scale: [1, 1.06, 1], x: [0, -6, 0] },
    kenBurnsDuration: 15,
  },
  {
    id: 6,
    src: 'images/collage/photo6.png',
    alt: 'Collage Photo 6 - Bottom Right Square',
    slotLabel: '06 · Alt Kare',
    fileHint: 'photo6.png',
    gridClass: 'col-span-4 h-32 sm:h-44 md:h-52',
    objectPosition: 'center center',
    floatAnim: { y: [0, 5, 0] },
    floatDuration: 6.0,
    floatDelay: 1.0,
    kenBurns: { scale: [1.02, 1.08, 1.02], y: [0, -4, 0] },
    kenBurnsDuration: 13,
  },
];

const CollageTile = ({ item }) => {
  const [hasError, setHasError] = useState(false);

  return (
    <motion.div
      animate={item.floatAnim}
      transition={{
        duration: item.floatDuration,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: item.floatDelay,
      }}
      whileHover={{ scale: 1.02, zIndex: 20 }}
      className={`${item.gridClass} relative group overflow-hidden rounded-xl border border-white/10 bg-gray-800/80 shadow-lg transition-colors duration-300 hover:border-purple-400/50 hover:shadow-purple-500/20`}
    >
      {!hasError ? (
        <motion.img
          src={item.src}
          alt={item.alt}
          loading="lazy"
          decoding="async"
          onError={() => setHasError(true)}
          animate={item.kenBurns}
          transition={{
            duration: item.kenBurnsDuration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ objectPosition: item.objectPosition }}
          className="w-full h-full object-cover select-none"
        />
      ) : (
        <div className="w-full h-full relative flex flex-col items-center justify-center p-2 text-center bg-gradient-to-br from-gray-800/90 via-gray-900/95 to-gray-800/90">
          {/* Sürekli hareket eden yumuşak ışık efekti */}
          <motion.div
            animate={{ x: ['-100%', '200%'] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: item.id * 0.4,
            }}
            className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-purple-400/10 to-transparent skew-x-12 pointer-events-none"
          />
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-purple-500/15 border border-purple-400/30 flex items-center justify-center mb-1.5 text-purple-300 text-xs sm:text-sm font-semibold">
            {String(item.id).padStart(2, '0')}
          </div>
          <span className="text-[11px] sm:text-xs font-medium text-gray-200 leading-tight">
            {item.slotLabel}
          </span>
          <span className="text-[10px] text-gray-400 mt-0.5 font-mono truncate max-w-full px-1">
            {item.fileHint}
          </span>
        </div>
      )}

      {/* Hover üzerinde yumuşak parlaklık katmanı */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-950/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </motion.div>
  );
};

const AboutPhotoCollage = () => {
  return (
    <div className="my-12 relative">
      {/* Arka planda sürekli nefes alan ambient ışık */}
      <motion.div
        animate={{
          opacity: [0.35, 0.65, 0.35],
          scale: [0.98, 1.02, 0.98],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-500/30 via-purple-500/35 to-amber-500/30 blur-xl pointer-events-none"
      />

      {/* Ana kolaj çerçevesi */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="relative rounded-2xl p-2.5 sm:p-3.5 bg-gradient-to-br from-gray-950/95 via-gray-900/95 to-purple-950/40 border border-white/10 shadow-2xl backdrop-blur-sm"
      >
        <div className="grid grid-cols-12 gap-2 sm:gap-2.5">
          {COLLAGE_PHOTOS.map((item) => (
            <CollageTile key={item.id} item={item} />
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default AboutPhotoCollage;
