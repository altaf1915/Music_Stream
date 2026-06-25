import { useContext, useMemo } from 'react';
import { FaClock, FaEllipsisH, FaFire, FaHeart, FaWaveSquare, FaCompactDisc } from 'react-icons/fa';
import aiUser from '../assets/ai-user.png';
import { PlayerContext } from '../context/PlayerContext';

const formatPath = (backendUrl, filePath) => `${backendUrl}/${filePath || ''}`.replace(/\\/g, '/');

const getStoredList = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]');
  } catch {
    return [];
  }
};

const Display = () => {
  const { songsData, backendUrl } = useContext(PlayerContext);
  const artists = useMemo(() => new Set(songsData.map((song) => song.artist).filter(Boolean)).size, [songsData]);
  const favorites = getStoredList('music-favorites');
  const recentIds = getStoredList('music-recent');
  const recentSongs = recentIds.map((id) => songsData.find((song) => song._id === id)).filter(Boolean).slice(0, 5);

  return (
    <div className="h-full rounded-[1.75rem] bg-gradient-to-br from-[#070a12] via-[#05070d] to-[#0f172a] p-4 text-[#fff4df]">
      <div className="mb-5 rounded-[1.5rem] border border-[#1e2a44] bg-[#05070d]/70 p-4">
        <div className="flex items-center gap-3">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#73c2ff] text-3xl text-[#05070d] shadow-lg shadow-black/40">
            <img src={aiUser} alt="AI generated user avatar" className="h-full w-full rounded-2xl object-cover" />
          </div>
          <div>
            <p className="text-xs font-bold text-[#7f93b3]">Welcome back</p>
            <h2 className="text-xl font-black">Music Lover</h2>
          </div>
        </div>
        <div className="mt-4 h-2 rounded-full bg-[#111827]">
          <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#73c2ff] to-[#8b5cf6]" />
        </div>
        <p className="mt-2 text-xs font-semibold text-[#7f93b3]">Level 7 listener · 75% profile vibe</p>
      </div>

      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black">Top Streams</h2>
          <p className="text-sm text-[#7f93b3]">Most recent uploads</p>
        </div>
        <div className="rounded-2xl bg-[#73c2ff]/15 p-3 text-[#73c2ff] float-soft">
          <FaCompactDisc />
        </div>
      </div>

      <div className="mb-5 grid grid-cols-2 gap-3">
        <div className="rounded-3xl border border-[#1e2a44] bg-[#05070d]/75 p-4 shadow-lg shadow-black/30">
          <FaWaveSquare className="mb-3 text-[#73c2ff]" />
          <p className="text-2xl font-black">{songsData.length}</p>
          <p className="text-xs font-bold text-[#7f93b3]">Tracks</p>
        </div>
        <div className="rounded-3xl border border-[#1e2a44] bg-[#05070d]/75 p-4 shadow-lg shadow-black/30">
          <FaFire className="mb-3 text-[#9ccfff]" />
          <p className="text-2xl font-black">{artists}</p>
          <p className="text-xs font-bold text-[#7f93b3]">Artists</p>
        </div>
      </div>

      <div className="mb-5 rounded-[1.5rem] border border-[#1e2a44] bg-[#05070d]/75 p-4">
        <div className="mb-3 flex items-center gap-2 font-black"><FaClock className="text-[#73c2ff]" /> Recently played</div>
        {recentSongs.length === 0 ? (
          <p className="text-sm text-[#7f93b3]">Play songs to build your recent history.</p>
        ) : (
          <div className="space-y-2">
            {recentSongs.map((song) => (
              <div key={song._id} className="flex items-center gap-3 rounded-2xl bg-[#070a12] p-2">
                <img src={formatPath(backendUrl, song.imageFilePath)} alt={song.title} className="h-10 w-10 rounded-xl object-cover" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold">{song.title}</p>
                  <p className="truncate text-xs text-[#7f93b3]">{song.artist}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-3">
        {songsData.slice(0, 6).map((song, index) => (
          <div key={song._id} className="group flex items-center justify-between rounded-2xl border border-[#1b2844] bg-[#05070d]/75 p-3 shadow-md shadow-black/30 transition hover:-translate-y-1 hover:border-[#73c2ff]/50">
            <div className="flex min-w-0 items-center gap-3">
              <span className="text-sm font-black text-[#5d7296]">{String(index + 1).padStart(2, '0')}</span>
              <img src={formatPath(backendUrl, song.imageFilePath)} alt={song.title} className="h-12 w-12 rounded-2xl object-cover transition group-hover:rotate-6 group-hover:scale-110" />
              <div className="min-w-0">
                <p className="truncate font-bold text-[#e6f1ff]">{song.title}</p>
                <p className="truncate text-xs font-medium text-[#7f93b3]">{song.artist}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-[#8d5b38]">
              <FaHeart className={`cursor-pointer transition hover:text-[#ff8f8f] ${favorites.includes(song._id) ? 'text-[#ff8f8f]' : ''}`} />
              <FaEllipsisH className="cursor-pointer transition hover:text-[#cde7ff]" />
            </div>
          </div>
        ))}
      </div>

      <div className="shine-card relative mt-6 overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#101827] via-[#1d4ed8] to-[#73c2ff] p-5 text-[#fff4df] shadow-xl shadow-black/40 animate-gradient">
        <p className="text-sm font-semibold text-[#ffe2bb]">New User Features</p>
        <h3 className="mt-2 text-2xl font-black">NOVA Premium UI</h3>
        <p className="mt-3 text-sm leading-6 text-[#ffefda]">Favorites, recent plays, queue, shuffle, repeat, mood filters and share button are added.</p>
        <div className="mt-5 flex gap-2">
          <span className="rounded-full bg-[#05070d]/35 px-3 py-1 text-xs font-bold">Queue</span>
          <span className="rounded-full bg-[#05070d]/35 px-3 py-1 text-xs font-bold">Recent</span>
          <span className="rounded-full bg-[#05070d]/35 px-3 py-1 text-xs font-bold">Mood</span>
        </div>
      </div>
    </div>
  );
};

export default Display;
