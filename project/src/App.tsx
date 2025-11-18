import VideoProjectsPage from './pages/VideoProjectsPage';
// App.tsx (cleaned by assistant)
import React from 'react';
import CommunitySection from './components/CommunitySection';
import VideoCallInvitation from './components/video/VideoCallInvitation';
import VideoProjectCard from './components/VideoProjectCard';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import Header from './components/Header';
import Dashboard from './components/dashboard/Dashboard';
import BrowseSkills from './pages/BrowseSkills';
import UserProfile from './pages/UserProfile';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';
import SafetyPage from './pages/SafetyPage';
import SuccessStoriesPage from './pages/SuccessStoriesPage';
import ReportPage from './pages/ReportPage';
import SettingsPage from './pages/SettingsPage';
import DirectMessage from './components/messaging/DirectMessage';
import MessageCenter from './components/messaging/MessageCenter';
import HomePage from './pages/HomePage';
import ToolsSection from './components/ToolsSection';
import MatchesGrid from './components/MatchesGrid';
import NotificationCenter from './components/notifications/NotificationCenter';
import ProfileSetup from './components/profile/ProfileSetup';
import LoginPage from './pages/LoginPage';
import { mockMatches } from "./data/mockData";

function App() {
  const { currentUser } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard" element={currentUser ? <Dashboard /> : <Navigate to="/login" replace />} />
        <Route path="/browse-skills" element={<BrowseSkills />} />
        <Route path="/tools" element={<ToolsSection />} />
        <Route path="/matches" element={<MatchesGrid matches={mockMatches} />} />
        <Route path="/video-tools" element={<ToolsSection />} />
        <Route path="/video-projects" element={<VideoProjectsPage />} />
        <Route path="/messages" element={currentUser ? <MessageCenter /> : <Navigate to="/login" replace />} />
        <Route path="/messages/:userId" element={currentUser ? <DirectMessage /> : <Navigate to="/login" replace />} />
        <Route path="/profile" element={currentUser ? <UserProfile /> : <Navigate to="/login" replace />} />
        <Route path="/profile-setup" element={currentUser ? <ProfileSetup /> : <Navigate to="/login" replace />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/safety" element={<SafetyPage />} />
        <Route path="/success-stories" element={<SuccessStoriesPage />} />
        <Route path="/report" element={<ReportPage />} />
        <Route path="/settings" element={currentUser ? <SettingsPage /> : <Navigate to="/login" replace />} />
        <Route path="/notifications" element={currentUser ? <NotificationCenter isOpen={true} onClose={() => {}} /> : <Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        
        <Route path="/community" element={<CommunitySection />} />
<Route
  path="/video-invitation"
  element={
    <VideoCallInvitation
      invitation={{
        roomId: "test-room-1",
        fromUser: {
          id: "1",
          name: "Test User",
          avatar: "https://via.placeholder.com/50"
        },
        timestamp: new Date().toISOString()
      }}
      currentUser={{
        id: "99",
        name: "Current User",
        avatar: "https://via.placeholder.com/50"
      }}
      onAccept={() => {}}
      onDecline={() => {}}
    />
  }
/>
<Route path="/video-project-card" element={
  <VideoProjectCard
    project={{
      id: "0",
      title: "Demo Video Project",
      description: "A demo video project preview.",
      thumbnail: "https://via.placeholder.com/400",
      duration: "5:00",
      category: "tutorial", // ✔ valid type
      creator: {
        id: "u1",
        name: "Demo Creator",
        email: "demo@example.com",
        avatar: "https://via.placeholder.com/100",
        location: "Unknown",
        rating: 4.5,
        reviewCount: 10,
        joinedDate: "2023-01-01",
        bio: "Demo user.",
        skillsOffered: [],
        skillsWanted: [],
        availability: ["evenings"],
        verified: false,
        isOnline: false,
        completedExchanges: 0,
        badges: [],
        verificationStatus: "pending",
        learningMode: "online",
        subscription: "free"
      },
      toolsUsed: [],
      tags: ["demo"],
      likes: 0,
      views: 0,
      createdAt: new Date().toISOString()
    }}
  />
} />
        <Route path="*" element={<div className="p-8">Page not found</div>} />
      </Routes>
    </div>
  );
}

export default App;
