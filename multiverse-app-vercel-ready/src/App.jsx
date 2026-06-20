import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import AppLayout from './components/AppLayout';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Reels from './pages/Reels';
import Communities from './pages/Communities';
import Messages from './pages/Messages';
import Saved from './pages/Saved';
import Profile from './pages/Profile';
import PublicProfile from './pages/PublicProfile';
import Premium from './pages/Premium';
import AdminLayout from './admin/AdminLayout';
import AdminDashboard from './admin/AdminDashboard';
import AdminUsers from './admin/AdminUsers';
import AdminModeration from './admin/AdminModeration';
import AdminTheme from './admin/AdminTheme';
import AdminSubscriptions from './admin/AdminSubscriptions';
import AdminSettings from './admin/AdminSettings';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/reels" element={<Reels />} />
            <Route path="/communities" element={<Communities />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/saved" element={<Saved />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/u/:userId" element={<PublicProfile />} />
            <Route path="/premium" element={<Premium />} />
          </Route>

          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="moderation" element={<AdminModeration />} />
            <Route path="theme" element={<AdminTheme />} />
            <Route path="subscriptions" element={<AdminSubscriptions />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
