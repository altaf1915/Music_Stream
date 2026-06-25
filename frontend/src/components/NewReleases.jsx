import { useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  FaHeart,
  FaPause,
  FaPlay,
  FaRandom,
  FaRedo,
  FaRegHeart,
  FaSearch,
  FaShareAlt,
  FaSortAmountDown,
  FaStepBackward,
  FaStepForward,
  FaTrash,
  FaVolumeUp,
} from 'react-icons/fa';
import { BsStars } from 'react-icons/bs';
import { toast } from 'react-toastify';
import { PlayerContext } from '../context/PlayerContext';

const formatPath = (backendUrl, filePath) => `${backendUrl}/${filePath || ''}`.replace(/\\/g, '/');
const getInitial = (text = '') => text.trim().charAt(0).toUpperCase() || 'M';
const moodTags = ['All', 'Chill', 'Party', 'Focus', 'Romantic'];

const readStoredArray = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]');
  } catch {
    return [];
  }
};

const NewReleases = ({ setCurrentSongImage, setCurrentSongTitle, setCurrentSongArtist }) => {
  const { songsData, backendUrl, loadingSongs } = useContext(PlayerContext);
  const [playingSong, setPlayingSong] = useState(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMode, setFilterMode] = useState('all');
  const [sortMode, setSortMode] = useState('newest');
  const [moodMode, setMoodMode] = useState('All');
  const [shuffleMode, setShuffleMode] = useState(false);
  const [repeatMode, setRepeatMode] = useState(false);
  const [favorites, setFavorites] = useState(() => readStoredArray('music-favorites'));
  const [recentPlays, setRecentPlays] = useState(() => readStoredArray('music-recent'));
  const [volume, setVolume] = useState(100);
  const audioRef = useRef(new Audio());

  useEffect(() => {
    localStorage.setItem('music-favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('music-recent', JSON.stringify(recentPlays));
  }, [recentPlays]);

  useEffect(() => {
    audioRef.current.volume = volume / 100;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    return () => audio.pause();
  }, []);

  const getMood = (song, index) => {
    const text = `${song.title || ''} ${song.artist || ''}`.toLowerCase();
    if (/love|dil|romance|romantic|heart|pyaar/.test(text)) return 'Romantic';
    if (/party|dance|club|dj|beat/.test(text)) return 'Party';
    if (/lofi|study|focus|calm|slow/.test(text)) return 'Focus';
    return ['Chill', 'Party', 'Focus', 'Romantic'][index % 4];
  };

  const songsWithMood = useMemo(
    () => songsData.map((song, index) => ({ ...song, mood: getMood(song, index) })),
    [songsData]
  );

  const filteredSongs = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();
    return songsWithMood
      .filter((song) => {
        const matchesSearch = `${song.title || ''} ${song.artist || ''}`.toLowerCase().includes(term);
        const matchesFavorite = filterMode === 'favorites' ? favorites.includes(song._id) : true;
        const matchesRecent = filterMode === 'recent' ? recentPlays.includes(song._id) : true;
        const matchesMood = moodMode === 'All' ? true : song.mood === moodMode;
        return matchesSearch && matchesFavorite && matchesRecent && matchesMood;
      })
      .sort((a, b) => {
        if (sortMode === 'title') return (a.title || '').localeCompare(b.title || '');
        if (sortMode === 'artist') return (a.artist || '').localeCompare(b.artist || '');
        if (sortMode === 'mood') return (a.mood || '').localeCompare(b.mood || '');
        return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      });
  }, [songsWithMood, searchTerm, filterMode, sortMode, favorites, recentPlays, moodMode]);

  const activeSongIndex = useMemo(
    () => filteredSongs.findIndex((song) => song._id === playingSong?._id),
    [filteredSongs, playingSong]
  );

  const resetHero = () => {
    setCurrentSongImage(null);
    setCurrentSongTitle('NOVA Stream');
    setCurrentSongArtist('Play any song and enjoy premium vibe');
  };

  const saveRecent = (id) => {
    setRecentPlays((prev) => [id, ...prev.filter((item) => item !== id)].slice(0, 10));
  };

  const handlePauseClick = () => {
    audioRef.current.pause();
    setPlayingSong(null);
    setCurrentTime(0);
    resetHero();
  };

  const playSong = async (song) => {
    if (!song) return;
    audioRef.current.pause();
    audioRef.current.src = formatPath(backendUrl, song.filePath);

    audioRef.current.onloadedmetadata = () => setDuration(audioRef.current.duration || 0);
    audioRef.current.ontimeupdate = () => setCurrentTime(audioRef.current.currentTime || 0);
    audioRef.current.onended = () => {
      if (repeatMode) {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
        return;
      }
      const nextSong = getNextSong(song._id);
      if (nextSong) playSong(nextSong);
      else handlePauseClick();
    };

    try {
      await audioRef.current.play();
      setPlayingSong(song);
      saveRecent(song._id);
      setCurrentSongImage(formatPath(backendUrl, song.imageFilePath));
      setCurrentSongTitle(song.title);
      setCurrentSongArtist(song.artist);
    } catch (error) {
      console.error(error);
      toast.error('Unable to play this audio file');
    }
  };

  const handlePlayClick = (song) => {
    if (playingSong?._id === song._id) return;
    playSong(song);
  };

  const getNextSong = (currentId = playingSong?._id) => {
    if (filteredSongs.length === 0) return null;
    const currentIndex = filteredSongs.findIndex((song) => song._id === currentId);
    if (shuffleMode) {
      return filteredSongs[(currentIndex + 2 + filteredSongs.length) % filteredSongs.length];
    }
    return filteredSongs[(currentIndex + 1) % filteredSongs.length];
  };

  const getPreviousSong = () => {
    if (filteredSongs.length === 0) return null;
    const currentIndex = activeSongIndex < 0 ? 0 : activeSongIndex;
    return filteredSongs[(currentIndex - 1 + filteredSongs.length) % filteredSongs.length];
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((favoriteId) => favoriteId !== id) : [...prev, id]));
  };

  const handleVolumeChange = (e) => {
    setVolume(Number(e.target.value));
  };

  const handleProgressClick = (e) => {
    if (!duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const newTime = ((e.clientX - rect.left) / rect.width) * duration;
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleShare = async (song) => {
    const text = `${song.title} - ${song.artist}`;
    try {
      await navigator.clipboard.writeText(text);
      toast.success('Song name copied');
    } catch {
      toast.info(text);
    }
  };

  const clearUserData = () => {
    setFavorites([]);
    setRecentPlays([]);
    toast.success('Favorites and recent history cleared');
  };

  const progress = duration ? (currentTime / duration) * 100 : 0;

  if (loadingSongs) {
    return <p className="px-6 py-8 text-[#7f93b3]">Loading songs...</p>;
  }

  return (
    <section className="px-4 sm:px-6">
      <div className="mb-5 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#73c2ff]/15 px-4 py-2 text-sm font-black text-[#a9d6ff]">
            <BsStars /> Smart User Library
          </div>
          <h2 className="text-2xl font-black text-[#f3f7ff]">New Releases</h2>
          <p className="text-sm text-[#7f93b3]">Search, mood filter, favorites, queue, recent plays, shuffle and repeat</p>
        </div>

        <div className="grid gap-3 md:grid-cols-[1fr_auto_auto] xl:w-[760px]">
          <label className="flex items-center gap-3 rounded-2xl border border-[#1e2a44] bg-[#05070d]/85 px-4 py-3 shadow-lg shadow-black/30 transition focus-within:ring-4 focus-within:ring-[#8b5cf6]/25">
            <FaSearch className="text-[#73c2ff]" />
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent text-sm font-semibold text-[#f3f7ff] outline-none placeholder:text-[#5f718f]"
              placeholder="Search by song or artist..."
            />
          </label>
          <select value={filterMode} onChange={(e) => setFilterMode(e.target.value)} className="rounded-2xl border border-[#1e2a44] bg-[#05070d]/85 px-4 py-3 text-sm font-black text-[#a9d6ff] shadow-lg shadow-black/30 outline-none">
            <option value="all">All songs</option>
            <option value="favorites">Favorites</option>
            <option value="recent">Recently played</option>
          </select>
          <label className="flex items-center gap-2 rounded-2xl border border-[#1e2a44] bg-[#05070d]/85 px-4 py-3 text-sm font-black text-[#a9d6ff] shadow-lg shadow-black/30">
            <FaSortAmountDown className="text-[#73c2ff]" />
            <select value={sortMode} onChange={(e) => setSortMode(e.target.value)} className="bg-transparent outline-none">
              <option value="newest">Newest</option>
              <option value="title">Title</option>
              <option value="artist">Artist</option>
              <option value="mood">Mood</option>
            </select>
          </label>
        </div>
      </div>

      <div className="mb-5 flex flex-wrap gap-3">
        {moodTags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setMoodMode(tag)}
            className={`rounded-full px-5 py-2 text-sm font-black transition ${moodMode === tag ? 'bg-[#73c2ff] text-[#05070d]' : 'border border-[#1e2a44] bg-[#05070d]/70 text-[#a9b8d3] hover:text-[#a9d6ff]'}`}
          >
            {tag}
          </button>
        ))}
        <button type="button" onClick={() => setShuffleMode((prev) => !prev)} className={`rounded-full px-5 py-2 text-sm font-black transition ${shuffleMode ? 'bg-[#8b5cf6] text-[#f3f7ff]' : 'border border-[#1e2a44] bg-[#05070d]/70 text-[#a9b8d3]'}`}>
          <FaRandom className="mr-2 inline" /> Shuffle
        </button>
        <button type="button" onClick={() => setRepeatMode((prev) => !prev)} className={`rounded-full px-5 py-2 text-sm font-black transition ${repeatMode ? 'bg-[#8b5cf6] text-[#f3f7ff]' : 'border border-[#1e2a44] bg-[#05070d]/70 text-[#a9b8d3]'}`}>
          <FaRedo className="mr-2 inline" /> Repeat
        </button>
        <button type="button" onClick={clearUserData} className="rounded-full border border-[#1e2a44] bg-[#05070d]/70 px-5 py-2 text-sm font-black text-[#a9b8d3] transition hover:text-[#a9d6ff]">
          <FaTrash className="mr-2 inline" /> Clear data
        </button>
      </div>

      <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <div className="nova-card rounded-3xl p-4">
          <p className="text-2xl font-black text-[#f3f7ff]">{songsData.length}</p>
          <p className="text-xs font-bold text-[#7f93b3]">Total Songs</p>
        </div>
        <div className="nova-card rounded-3xl p-4">
          <p className="text-2xl font-black text-[#ffb0a3]">{favorites.length}</p>
          <p className="text-xs font-bold text-[#7f93b3]">Favorites</p>
        </div>
        <div className="nova-card rounded-3xl p-4">
          <p className="text-2xl font-black text-[#a9d6ff]">{recentPlays.length}</p>
          <p className="text-xs font-bold text-[#7f93b3]">Recent Plays</p>
        </div>
        <div className="rounded-3xl border border-[#73c2ff]/50 bg-gradient-to-r from-[#4a2111] to-[#73c2ff] p-4 text-[#f3f7ff] shadow-lg shadow-black/30">
          <p className="text-2xl font-black">{filteredSongs.length}</p>
          <p className="text-xs font-bold text-[#e6f1ff]">Showing Now</p>
        </div>
      </div>

      {playingSong && (
        <div className="sticky top-3 z-20 mb-5 rounded-[1.75rem] border border-[#73c2ff]/40 bg-[#05070d]/90 p-4 shadow-2xl shadow-black/50 backdrop-blur-xl slide-up-soft">
          <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
            <div className="flex min-w-0 items-center gap-4">
              <img src={formatPath(backendUrl, playingSong.imageFilePath)} alt={playingSong.title} className="h-16 w-16 rounded-2xl object-cover disc-spin" />
              <div className="min-w-0">
                <p className="truncate text-lg font-black text-[#f3f7ff]">{playingSong.title}</p>
                <p className="truncate text-sm font-bold text-[#7f93b3]">{playingSong.artist}</p>
                <div className="mt-3 h-2 cursor-pointer rounded-full bg-[#432012]" onClick={handleProgressClick}>
                  <div className="h-full rounded-full bg-gradient-to-r from-[#73c2ff] via-[#a56036] to-[#ffb86b]" style={{ width: `${progress}%` }} />
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-3 text-[#a9d6ff]">
              <button type="button" onClick={() => playSong(getPreviousSong())} className="rounded-full bg-[#070a12] p-3 transition hover:bg-[#4a2111]"><FaStepBackward /></button>
              <button type="button" onClick={handlePauseClick} className="rounded-full bg-[#73c2ff] p-4 text-[#05070d] transition hover:scale-105"><FaPause /></button>
              <button type="button" onClick={() => playSong(getNextSong())} className="rounded-full bg-[#070a12] p-3 transition hover:bg-[#4a2111]"><FaStepForward /></button>
              <FaVolumeUp />
              <input type="range" onChange={handleVolumeChange} min="0" max="100" value={volume} className="w-28 accent-[#73c2ff]" />
            </div>
          </div>
        </div>
      )}

      {songsData.length === 0 ? (
        <div className="rounded-[2rem] border border-dashed border-[#1e2a44] bg-[#05070d]/70 p-10 text-center text-[#7f93b3]">
          No songs found. Go to Admin → Add Music and upload your first track.
        </div>
      ) : filteredSongs.length === 0 ? (
        <div className="rounded-[2rem] border border-dashed border-[#1e2a44] bg-[#05070d]/70 p-10 text-center text-[#7f93b3]">
          No matching songs found. Try another search, mood, or choose All songs.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredSongs.map((release, index) => {
            const isPlaying = playingSong?._id === release._id;
            const cardProgress = isPlaying ? progress : 0;
            const isFavorite = favorites.includes(release._id);

            return (
              <article key={release._id} className="group nova-card relative overflow-hidden rounded-[1.75rem] transition-all duration-300 hover:-translate-y-2 hover:rotate-[.25deg] hover:border-[#73c2ff] hover:shadow-2xl slide-up-soft" style={{ animationDelay: `${Math.min(index * 0.04, 0.3)}s` }}>
                <div className="relative h-52 overflow-hidden">
                  <img src={formatPath(backendUrl, release.imageFilePath)} alt={release.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030407] via-[#030407]/25 to-transparent" />
                  <div className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-2xl bg-[#73c2ff] font-black text-[#05070d] shadow-lg shadow-black/40">
                    {getInitial(release.title)}
                  </div>
                  <span className="absolute left-4 bottom-4 rounded-full bg-[#05070d]/75 px-3 py-1 text-xs font-black text-[#a9d6ff] backdrop-blur">{release.mood}</span>
                  <button
                    type="button"
                    className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-[#05070d]/85 text-[#ffb0a3] shadow-lg transition hover:scale-110"
                    onClick={() => toggleFavorite(release._id)}
                    aria-label="Favorite song"
                  >
                    {isFavorite ? <FaHeart /> : <FaRegHeart />}
                  </button>
                  <button
                    type="button"
                    className="absolute bottom-4 right-4 grid h-14 w-14 place-items-center rounded-full bg-[#73c2ff] text-[#05070d] shadow-xl shadow-black/40 transition duration-300 hover:scale-110 hover:bg-[#a9d6ff]"
                    onClick={() => (isPlaying ? handlePauseClick() : handlePlayClick(release))}
                    aria-label="Play song"
                  >
                    {isPlaying ? <FaPause /> : <FaPlay className="ml-1" />}
                  </button>
                  <div className="absolute bottom-4 left-24 flex h-9 items-end gap-1 text-[#a9d6ff]">
                    {isPlaying && [0, 1, 2, 3].map((item) => <span key={item} className="equalizer-bar" style={{ animationDelay: `${item * 0.15}s` }} />)}
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="truncate text-lg font-black text-[#f3f7ff]">{release.title}</h3>
                      <p className="truncate text-sm font-medium text-[#7f93b3]">{release.artist}</p>
                    </div>
                    <button type="button" onClick={() => handleShare(release)} className="rounded-full bg-[#070a12] p-3 text-[#a9b8d3] transition hover:bg-[#432012] hover:text-[#a9d6ff]" aria-label="Share song">
                      <FaShareAlt />
                    </button>
                  </div>

                  <div className="mt-5 space-y-4 rounded-3xl bg-[#160905]/70 p-4">
                    <div className="h-2 cursor-pointer rounded-full bg-[#432012]" onClick={isPlaying ? handleProgressClick : undefined}>
                      <div className="h-full rounded-full bg-gradient-to-r from-[#73c2ff] via-[#a56036] to-[#ffb86b]" style={{ width: `${cardProgress}%` }} />
                    </div>
                    <div className="flex items-center justify-between text-xs font-black text-[#7f93b3]">
                      <span>{isPlaying ? 'Now playing' : 'Ready to play'}</span>
                      <span>Queue #{index + 1}</span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default NewReleases;
