import { useContext } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { MdDelete } from 'react-icons/md';
import { IoIosMicrophone } from 'react-icons/io';
import { PlayerContext } from '../context/PlayerContext';

const formatPath = (backendUrl, filePath) => `${backendUrl}/${filePath || ''}`.replace(/\\/g, '/');

const MusicCard = ({ music, fetchSongs }) => {
  const { backendUrl } = useContext(PlayerContext);

  const handleDelete = async (id) => {
    try {
      const { data } = await axios.delete(`${backendUrl}/api/admin/delete-music/${id}`);
      if (data.success) {
        toast.success(data.message);
        fetchSongs();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error('Song delete failed');
    }
  };

  return (
    <article className="nova-card overflow-hidden rounded-[1.75rem] transition-all duration-300 hover:-translate-y-1 hover:border-[#73c2ff] hover:shadow-2xl">
      <div className="relative h-48 overflow-hidden">
        <img src={formatPath(backendUrl, music.imageFilePath)} alt={music.title} className="h-full w-full object-cover transition duration-500 hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030407]/70 to-transparent" />
        <button
          type="button"
          onClick={() => handleDelete(music._id)}
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-[#05070d]/85 text-[#f87171] shadow-lg transition hover:scale-110 hover:bg-[#f87171] hover:text-[#05070d]"
          aria-label="Delete song"
        >
          <MdDelete className="text-xl" />
        </button>
      </div>
      <div className="p-5">
        <h3 className="truncate text-lg font-black text-[#f3f7ff]">{music.title}</h3>
        <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-[#7f93b3]">
          <IoIosMicrophone className="text-[#73c2ff]" /> {music.artist}
        </p>
        <p className="mt-3 text-xs text-[#5f718f]">Uploaded: {new Date(music.createdAt).toLocaleString()}</p>
        <audio controls className="mt-4 w-full rounded-full">
          <source src={formatPath(backendUrl, music.filePath)} />
          Your browser does not support the audio element.
        </audio>
      </div>
    </article>
  );
};

export default MusicCard;
