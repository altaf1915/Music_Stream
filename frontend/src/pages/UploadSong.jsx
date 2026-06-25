import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { FaCloudUploadAlt, FaImage, FaMusic } from 'react-icons/fa';
import { PlayerContext } from '../context/PlayerContext';

const UploadBox = ({ id, label, icon: Icon, file, accept, onChange }) => (
  <label htmlFor={id} className="group flex min-h-44 cursor-pointer flex-col items-center justify-center rounded-[1.75rem] border-2 border-dashed border-[#1e2a44] bg-[#05070d]/75 p-6 text-center transition hover:-translate-y-1 hover:border-[#73c2ff] hover:bg-[#070a12] hover:shadow-xl hover:shadow-black/40">
    <input id={id} type="file" accept={accept} onChange={onChange} hidden />
    {file && id === 'image' ? (
      <img src={URL.createObjectURL(file)} alt="Selected cover" className="h-28 w-28 rounded-3xl object-cover shadow-lg shadow-black/40" />
    ) : (
      <div className="grid h-20 w-20 place-items-center rounded-3xl bg-[#070a12] text-3xl text-[#73c2ff] shadow-lg shadow-black/30 transition group-hover:scale-110">
        <Icon />
      </div>
    )}
    <p className="mt-4 font-black text-[#f3f7ff]">{label}</p>
    <p className="mt-1 max-w-48 truncate text-sm text-[#7f93b3]">{file ? file.name : 'Click to choose file'}</p>
  </label>
);

const UploadSong = () => {
  const { backendUrl, fetchSongs } = useContext(PlayerContext);
  const navigate = useNavigate();
  const [image, setImage] = useState(null);
  const [song, setSong] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [songData, setSongData] = useState({ title: '', artist: '' });

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!song || !image) {
      toast.error('Please select both song and image files');
      return;
    }

    try {
      setSubmitting(true);
      const formData = new FormData();
      formData.append('title', songData.title);
      formData.append('artist', songData.artist);
      formData.append('music', song);
      formData.append('image', image);

      const { data } = await axios.post(`${backendUrl}/api/admin/add-music`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (data.success) {
        toast.success(data.message);
        fetchSongs();
        navigate('/list-songs');
        setSongData({ title: '', artist: '' });
        setImage(null);
        setSong(null);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || 'Song upload failed');
    } finally {
      setSubmitting(false);
    }
  };

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setSongData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section className="mx-auto max-w-5xl">
      <div className="shine-card relative mb-8 overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#4a2111] via-[#8a4d2d] to-[#73c2ff] p-8 text-[#f3f7ff] shadow-xl shadow-black/40">
        <div className="inline-flex rounded-full bg-[#05070d]/30 px-4 py-2 text-sm font-bold backdrop-blur">
          <FaCloudUploadAlt className="mr-2 mt-0.5" /> Upload Center
        </div>
        <h1 className="mt-4 text-4xl font-black">Add a new song</h1>
        <p className="mt-2 text-[#d7e9ff]">Upload audio and cover image for your professional music app.</p>
      </div>

      <form onSubmit={onSubmitHandler} className="nova-card rounded-[2rem] p-6 backdrop-blur-xl sm:p-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <UploadBox id="song" label="Upload Song" icon={FaMusic} file={song} accept="audio/*" onChange={(e) => setSong(e.target.files?.[0] || null)} />
          <UploadBox id="image" label="Upload Cover Image" icon={FaImage} file={image} accept="image/*" onChange={(e) => setImage(e.target.files?.[0] || null)} />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="title" className="mb-2 block text-sm font-black text-[#a9d6ff]">Song Name</label>
            <input id="title" type="text" name="title" value={songData.title} onChange={onChangeHandler} className="w-full rounded-2xl border border-[#1e2a44] bg-[#05070d]/85 px-4 py-3 font-semibold text-[#f3f7ff] outline-none transition placeholder:text-[#5f718f] focus:border-[#73c2ff] focus:ring-4 focus:ring-[#8b5cf6]/25" placeholder="Enter song name" required />
          </div>
          <div>
            <label htmlFor="artist" className="mb-2 block text-sm font-black text-[#a9d6ff]">Artist Name</label>
            <input id="artist" type="text" name="artist" value={songData.artist} onChange={onChangeHandler} className="w-full rounded-2xl border border-[#1e2a44] bg-[#05070d]/85 px-4 py-3 font-semibold text-[#f3f7ff] outline-none transition placeholder:text-[#5f718f] focus:border-[#73c2ff] focus:ring-4 focus:ring-[#8b5cf6]/25" placeholder="Enter artist name" required />
          </div>
        </div>

        <button type="submit" disabled={submitting} className="mt-8 rounded-2xl bg-gradient-to-r from-[#73c2ff] to-[#8b5cf6] px-8 py-3 font-black text-[#05070d] shadow-lg shadow-black/40 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60">
          {submitting ? 'Uploading...' : 'Add Song'}
        </button>
      </form>
    </section>
  );
};

export default UploadSong;
