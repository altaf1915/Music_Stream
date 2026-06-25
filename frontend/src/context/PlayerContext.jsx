import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import axios from 'axios';

export const PlayerContext = createContext(null);

const PlayerContextProvider = ({ children }) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL || "https://music-stream-67wi.onrender.com";
  const [songsData, setSongsData] = useState([]);
  const [loadingSongs, setLoadingSongs] = useState(false);

  const fetchSongs = useCallback(async () => {
    try {
      setLoadingSongs(true);
      const { data } = await axios.get(`${backendUrl}/api/admin/get-music`);
      setSongsData(Array.isArray(data.musics) ? data.musics : []);
    } catch (error) {
      console.error(error);
      setSongsData([]);
    } finally {
      setLoadingSongs(false);
    }
  }, [backendUrl]);

  useEffect(() => {
    fetchSongs();
  }, [fetchSongs]);

  const values = useMemo(
    () => ({ backendUrl, songsData, loadingSongs, fetchSongs }),
    [backendUrl, songsData, loadingSongs, fetchSongs]
  );

  return <PlayerContext.Provider value={values}>{children}</PlayerContext.Provider>;
};

export default PlayerContextProvider;
