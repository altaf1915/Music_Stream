import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import SideBar from './components/SideBar';
import SideBarAdmin from './components/SideBarAdmin';
import UploadSong from './pages/UploadSong';
import ListSong from './pages/ListSong';
import Header from './components/Header';
import Display from './components/Display';

const App = () => {
  const location = useLocation();
  const adminPaths = ['/add-music', '/list-songs'];
  const isAdminPage = adminPaths.includes(location.pathname);

  return (
    <div className="nova-shell relative min-h-screen overflow-hidden bg-[#030407] text-[#fff3e4]">
      <div className="pointer-events-none fixed inset-0 -z-30 bg-[radial-gradient(circle_at_top_left,_#111827,_transparent_32%),radial-gradient(circle_at_bottom_right,_#0f172a,_transparent_35%),linear-gradient(135deg,_#030407,_#05070d_45%,_#080b14)]" />
      <div className="pointer-events-none fixed -left-32 top-4 -z-20 h-96 w-96 rounded-full bg-[#1d4ed8]/35 blur-3xl float-soft" />
      <div className="pointer-events-none fixed right-0 top-28 -z-20 h-96 w-96 rounded-full bg-[#7c3aed]/20 blur-3xl float-soft [animation-delay:1.4s]" />
      <div className="pointer-events-none fixed bottom-0 left-1/3 -z-20 h-80 w-80 rounded-full bg-[#0f766e]/70 blur-3xl float-soft [animation-delay:2.2s]" />
      <div className="pointer-events-none fixed inset-0 -z-10 nova-noise opacity-40" />
      <ToastContainer position="top-right" theme="dark" toastClassName="!bg-[#070a12] !text-[#e6f1ff] !border !border-[#1f2a44]" />

      {isAdminPage ? (
        <div className="flex min-h-screen">
          <SideBarAdmin />
          <main className="flex-1 overflow-y-auto p-4 sm:p-6">
            <Routes>
              <Route path="/add-music" element={<UploadSong />} />
              <Route path="/list-songs" element={<ListSong />} />
              <Route path="*" element={<Navigate to="/list-songs" replace />} />
            </Routes>
          </main>
        </div>
      ) : (
        <div className="flex h-screen gap-4 p-3">
          <SideBar />
          <main className="nova-panel flex-1 overflow-y-auto rounded-[2rem] border border-[#1e2a44]/70 bg-[#070a12]/75 shadow-2xl shadow-black/60 backdrop-blur-2xl">
            <Header />
          </main>
          <aside className="nova-panel hidden w-[400px] overflow-y-auto rounded-[2rem] border border-[#1e2a44]/70 bg-[#070a12]/75 p-3 shadow-2xl shadow-black/60 backdrop-blur-2xl lg:block">
            <Display />
          </aside>
        </div>
      )}
    </div>
  );
};

export default App;
