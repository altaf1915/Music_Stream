import { useContext, useMemo, useState } from 'react';
import { FaBolt, FaHeadphonesAlt, FaPlay, FaRegStar, FaUserAstronaut, FaCompactDisc } from 'react-icons/fa';
import aiHero from '../assets/ai-hero.png';
import { PlayerContext } from '../context/PlayerContext';
import NewReleases from './NewReleases';

const fallbackImage = aiHero;

const Equalizer = () => (
  <div className="flex h-8 items-end gap-1 text-[#a9d6ff]">
    {[0, 1, 2, 3, 4].map((item) => (
      <span key={item} className="equalizer-bar" style={{ animationDelay: `${item * 0.13}s` }} />
    ))}
  </div>
);

const Header = () => {
  const { songsData } = useContext(PlayerContext);
  const [currentSongImage, setCurrentSongImage] = useState(null);
  const [currentSongTitle, setCurrentSongTitle] = useState('NOVA Stream');
  const [currentSongArtist, setCurrentSongArtist] = useState('Play any song and enjoy premium vibe');

  const heroStyle = useMemo(
    () => ({ backgroundImage: `linear-gradient(120deg, rgba(3,4,7,.96), rgba(9,12,22,.86), rgba(38,47,82,.38)), url(${currentSongImage || fallbackImage})` }),
    [currentSongImage]
  );

  return (
    <div className="min-h-full pb-8">
      <header className="shine-card relative m-3 overflow-hidden rounded-[2rem] bg-cover bg-center px-5 py-8 text-[#fff4df] shadow-2xl shadow-black/50 sm:px-10 sm:py-14" style={heroStyle}>
        <div className="absolute -right-16 -top-16 h-56 w-56 animate-pulse rounded-full bg-[#73c2ff]/20 blur-2xl" />
        <div className="absolute -bottom-20 left-16 h-64 w-64 animate-pulse rounded-full bg-[#1b2540]/35 blur-3xl" />
        <div className="absolute right-10 top-10 hidden h-28 w-28 rounded-full border border-[#ffe2bb]/30 bg-[#070a12]/45 backdrop-blur-md disc-spin lg:block" />
        <div className="absolute right-[4.9rem] top-[4.9rem] hidden h-10 w-10 rounded-full bg-[#73c2ff]/60 lg:block" />

        <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_280px] lg:items-end">
          <div className="max-w-3xl slide-up-soft">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#f1c27d]/30 bg-[#070a12]/55 px-4 py-2 text-sm font-semibold backdrop-blur">
              <FaCompactDisc /> Midnight audio experience
            </div>
            <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">{currentSongTitle}</h1>
            <p className="mt-4 flex items-center gap-2 text-lg font-semibold text-[#d7e9ff] sm:text-2xl">
              <FaHeadphonesAlt /> {currentSongArtist}
            </p>
            <p className="mt-5 max-w-xl text-sm leading-6 text-[#94a9c8] sm:text-base">
              Now users get favorites, recently played, queue, shuffle, repeat, mood filters, mini-player controls and a rich animated professional streaming interface.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <span className="rounded-full bg-[#73c2ff] px-5 py-3 text-sm font-black text-[#030407] shadow-lg shadow-black/40"><FaPlay className="mr-2 inline" />Play music</span>
              <span className="rounded-full border border-[#293552] bg-[#070a12]/70 px-5 py-3 text-sm font-black text-[#a9d6ff]"><FaBolt className="mr-2 inline" />Animated dashboard</span>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-[#f1c27d]/25 bg-[#05070d]/55 p-5 backdrop-blur-xl slide-up-soft [animation-delay:.16s]">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-[#d4a06a]">Now vibe</p>
                <p className="text-2xl font-black">Midnight Mix</p>
              </div>
              <Equalizer />
            </div>
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="rounded-2xl bg-[#070a12]/80 p-4">
                <p className="text-2xl font-black">{songsData.length}</p>
                <p className="text-xs font-bold text-[#b98b63]">Songs</p>
              </div>
              <div className="rounded-2xl bg-[#070a12]/80 p-4">
                <p className="flex items-center justify-center gap-1 text-2xl font-black"><FaRegStar /> Pro</p>
                <p className="text-xs font-bold text-[#b98b63]">User UI</p>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-2xl bg-[#73c2ff]/15 p-3 text-sm font-bold text-[#a9d6ff]">
              <FaUserAstronaut /> Personal music space
            </div>
          </div>
        </div>
      </header>

      <NewReleases
        setCurrentSongImage={setCurrentSongImage}
        setCurrentSongTitle={setCurrentSongTitle}
        setCurrentSongArtist={setCurrentSongArtist}
      />
    </div>
  );
};

export default Header;
