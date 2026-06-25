import { useCallback, useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { PlayerContext } from '../context/PlayerContext';
import MusicCard from '../components/MusicCard';

const ListSong = () => {
  const { backendUrl, fetchSongs: refreshHomeSongs } = useContext(PlayerContext);
  const [musics, setMusics] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchSongs = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`${backendUrl}/api/admin/get-music`);
      if (data.success) {
        setMusics(data.musics || []);
        refreshHomeSongs();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [backendUrl, refreshHomeSongs]);

  useEffect(() => {
    fetchSongs();
  }, [fetchSongs]);

  return (
    <section>
      <div className="shine-card relative mb-8 overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#4a2111] via-[#8a4d2d] to-[#73c2ff] p-8 text-[#f3f7ff] shadow-xl shadow-black/40">
        <h1 className="text-4xl font-black">Music Library</h1>
        <p className="mt-2 text-[#d7e9ff]">View, play and delete uploaded songs.</p>
      </div>

      {loading ? (
        <p className="text-[#7f93b3]">Loading songs...</p>
      ) : musics.length === 0 ? (
        <div className="rounded-[2rem] border border-dashed border-[#1e2a44] bg-[#05070d]/70 p-10 text-center text-[#7f93b3]">No songs uploaded yet.</div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {musics.map((music) => (
            <MusicCard key={music._id} music={music} fetchSongs={fetchSongs} />
          ))}
        </div>
      )}
    </section>
  );
};

export default ListSong;
