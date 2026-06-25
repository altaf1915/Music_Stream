import { NavLink } from 'react-router-dom';
import { IoMdHome } from 'react-icons/io';
import { BsGrid1X2 } from 'react-icons/bs';
import { CiHeart, CiHeadphones } from 'react-icons/ci';
import { IoAddCircleOutline } from 'react-icons/io5';

const links = [
  { label: 'Home', icon: IoMdHome, to: '/' },
  { label: 'Explore', icon: BsGrid1X2, to: '/' },
  { label: 'Favorites', icon: CiHeart, to: '/' },
  { label: 'Library', icon: CiHeadphones, to: '/' },
  { label: 'Admin', icon: IoAddCircleOutline, to: '/add-music' },
];

const SideBar = () => {
  return (
    <aside className="nova-panel flex w-20 flex-col items-center rounded-[2rem] border border-[#1e2a44]/70 bg-[#05070d]/85 p-3 shadow-2xl shadow-black/60 backdrop-blur-xl md:w-64 md:items-stretch">
      <NavLink to="/" className="shine-card relative mb-8 flex items-center gap-3 overflow-hidden rounded-3xl bg-gradient-to-br from-[#6b321b] via-[#9c5a31] to-[#73c2ff] p-3 text-[#f3f7ff] shadow-lg shadow-black/40">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#fff0d0]/20 text-2xl font-black nova-pulse">N</div>
        <div className="hidden md:block">
          <p className="text-lg font-black leading-tight">NOVA Stream</p>
          <p className="text-xs text-[#d7e9ff]">Premium music platform</p>
        </div>
      </NavLink>

      <nav className="flex flex-col gap-3">
        {links.map(({ label, icon: Icon, to }) => (
          <NavLink
            key={label}
            to={to}
            className={({ isActive }) =>
              `group flex items-center justify-center gap-3 rounded-2xl px-3 py-3 text-sm font-semibold transition-all duration-300 md:justify-start ${
                isActive && label === 'Home'
                  ? 'bg-[#73c2ff] text-[#05070d] shadow-lg shadow-[#1e3a8a]/60'
                  : 'text-[#a9b8d3] hover:-translate-y-0.5 hover:bg-[#111827] hover:text-[#a9d6ff]'
              }`
            }
          >
            <Icon className="text-2xl" />
            <span className="hidden md:inline">{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto hidden rounded-3xl border border-[#1e2a44] bg-[#070a12] p-4 md:block">
        <p className="text-sm font-black text-[#d7e9ff]">User Mode</p>
        <p className="mt-1 text-xs leading-5 text-[#7f93b3]">Favorites, queue, recently played, shuffle, repeat and smooth animations.</p>
      </div>
    </aside>
  );
};

export default SideBar;
