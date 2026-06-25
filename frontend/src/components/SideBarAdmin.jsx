import { NavLink, useNavigate } from 'react-router-dom';
import { IoIosAddCircle } from 'react-icons/io';
import { IoMusicalNote } from 'react-icons/io5';
import { MdHomeFilled } from 'react-icons/md';

const SideBarAdmin = () => {
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    `flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition-all duration-300 ${
      isActive ? 'bg-[#73c2ff] text-[#05070d] shadow-lg shadow-black/40' : 'text-[#a9b8d3] hover:bg-[#111827] hover:text-[#a9d6ff]'
    }`;

  return (
    <aside className="nova-panel min-h-screen w-24 border-r border-[#1e2a44] bg-[#05070d]/90 p-3 shadow-xl shadow-black/60 backdrop-blur-xl md:w-72">
      <button onClick={() => navigate('/')} className="shine-card relative mb-8 flex w-full items-center justify-center gap-3 overflow-hidden rounded-3xl bg-gradient-to-br from-[#6b321b] via-[#9c5a31] to-[#73c2ff] p-3 text-left text-[#f3f7ff] shadow-lg shadow-black/40 md:justify-start">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#fff0d0]/20 text-2xl font-black">N</div>
        <div className="hidden md:block">
          <p className="text-lg font-black leading-tight">Admin Panel</p>
          <p className="text-xs text-[#d7e9ff]">Manage audio library</p>
        </div>
      </button>

      <nav className="flex flex-col gap-3">
        <NavLink to="/" className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-[#a9b8d3] transition-all hover:bg-[#111827] hover:text-[#a9d6ff]">
          <MdHomeFilled className="text-2xl" />
          <span className="hidden md:inline">Home</span>
        </NavLink>
        <NavLink to="/add-music" className={linkClass}>
          <IoIosAddCircle className="text-3xl" />
          <span className="hidden md:inline">Add Music</span>
        </NavLink>
        <NavLink to="/list-songs" className={linkClass}>
          <IoMusicalNote className="text-3xl" />
          <span className="hidden md:inline">List Songs</span>
        </NavLink>
      </nav>
    </aside>
  );
};

export default SideBarAdmin;
