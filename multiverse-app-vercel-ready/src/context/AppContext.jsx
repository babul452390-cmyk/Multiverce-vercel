import { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import { initialPosts, conversations as initialConversations, initialPolls, initialReports } from '../data/content';
import { currentUser as baseCurrentUser, users as baseUsers, allPeople } from '../data/users';
import { defaultColorMap, setColorMap as applyColorMap } from '../data/colors';

const AppContext = createContext(null);

const STORAGE_KEY = 'multiverse-state-v2';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn('স্টেট লোড করা যায়নি', e);
  }
  return null;
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('স্টেট সেভ করা যায়নি', e);
  }
}

const PREMIUM_PLAN = {
  monthlyPrice: 299,
  currency: 'BDT',
  features: [
    'ভেরিফায়েড ব্যাজ',
    'প্রোফাইলে অ্যানিমেটেড গ্লো রিং',
    'কাস্টম অ্যাকসেন্ট কালার',
    'এক্সক্লুসিভ মুড রিয়েকশন',
    'পোস্ট এডিট ও আনলিমিটেড ক্যারেক্টার',
    'AI ক্যাপশন/রিরাইট আনলিমিটেড',
  ],
};

const APP_LOAD_TIME = Date.now();

const DEFAULT_NOTIFICATIONS = [
  { id: 'n1', type: 'like', userId: 'u3', text: 'তোমার পোস্টে রিয়েক্ট করেছে', read: false, timestamp: APP_LOAD_TIME - 1000 * 60 * 30 },
  { id: 'n2', type: 'follow', userId: 'u7', text: 'তোমাকে ফলো করেছে', read: false, timestamp: APP_LOAD_TIME - 1000 * 60 * 120 },
  { id: 'n3', type: 'comment', userId: 'u4', text: 'তোমার পোস্টে কমেন্ট করেছে', read: true, timestamp: APP_LOAD_TIME - 1000 * 60 * 60 * 5 },
];

export function AppProvider({ children }) {
  const saved = loadState();

  // ---- Core user/content state ----
  const [theme, setTheme] = useState(saved?.theme || 'light');
  const [posts, setPosts] = useState(saved?.posts || initialPosts);
  const [polls, setPolls] = useState(saved?.polls || initialPolls);
  const [following, setFollowing] = useState(
    saved?.following || baseUsers.filter((u) => ['u1', 'u3', 'u6'].includes(u.id)).map((u) => u.id)
  );
  const [myReactions, setMyReactions] = useState(saved?.myReactions || {});
  const [savedPosts, setSavedPosts] = useState(saved?.savedPosts || []);
  const [conversations, setConversations] = useState(saved?.conversations || initialConversations);
  const [notifications, setNotifications] = useState(saved?.notifications || DEFAULT_NOTIFICATIONS);

  // ---- Current user profile (mutable copy so admin/profile edits persist) ----
  const [profile, setProfile] = useState(saved?.profile || baseCurrentUser);

  // ---- Premium / subscription ----
  const [isPremium, setIsPremium] = useState(saved?.isPremium ?? false);

  // ---- Blocked users ----
  const [blockedUsers, setBlockedUsers] = useState(saved?.blockedUsers || []);

  // ---- All people directory (so admin can ban/verify others, and profile pages can read updates) ----
  const [peopleOverrides, setPeopleOverrides] = useState(saved?.peopleOverrides || {});

  // ---- Admin: theme colors ----
  const [colorMapState, setColorMapState] = useState(saved?.colorMapState || defaultColorMap);

  // ---- Admin: reports / moderation ----
  const [reports, setReports] = useState(saved?.reports || initialReports);

  // ---- Admin: feature flags ----
  const [featureFlags, setFeatureFlags] = useState(
    saved?.featureFlags || { reels: true, communities: true, polls: true, aiTools: true }
  );

  // ---- Admin auth (simple demo gate) ----
  const [isAdmin, setIsAdmin] = useState(saved?.isAdmin ?? false);

  // ---- Announcement banner set by admin ----
  const [announcement, setAnnouncement] = useState(saved?.announcement || null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Keep the module-level colorMap in sync so getColor() reads live values
  useEffect(() => {
    applyColorMap(colorMapState);
  }, [colorMapState]);

  useEffect(() => {
    saveState({
      theme,
      posts,
      polls,
      following,
      myReactions,
      savedPosts,
      conversations,
      notifications,
      profile,
      isPremium,
      blockedUsers,
      peopleOverrides,
      colorMapState,
      reports,
      featureFlags,
      isAdmin,
      announcement,
    });
  }, [
    theme,
    posts,
    polls,
    following,
    myReactions,
    savedPosts,
    conversations,
    notifications,
    profile,
    isPremium,
    blockedUsers,
    peopleOverrides,
    colorMapState,
    reports,
    featureFlags,
    isAdmin,
    announcement,
  ]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  }, []);

  // Merge profile (current user) into a unified person resolver, including admin overrides on others
  const getPerson = useCallback(
    (id) => {
      if (id === profile.id) return profile;
      const base = allPeople.find((p) => p.id === id);
      if (!base) return null;
      return { ...base, ...(peopleOverrides[id] || {}) };
    },
    [profile, peopleOverrides]
  );

  const currentUser = profile;

  // ---- Posts ----
  const addPost = useCallback((content, media, pollData) => {
    const newPost = {
      id: 'p' + Date.now(),
      userId: currentUser.id,
      type: media ? 'image' : pollData ? 'poll' : 'text',
      content,
      media,
      timestamp: Date.now(),
      reactions: { love: 0, wow: 0, laugh: 0, sad: 0, fire: 0, star: 0, mind: 0, clap: 0 },
      comments: [],
      shares: 0,
      edited: false,
    };
    setPosts((prev) => [newPost, ...prev]);

    if (pollData) {
      setPolls((prev) => [
        {
          id: 'poll' + Date.now(),
          postId: newPost.id,
          userId: currentUser.id,
          question: pollData.question,
          options: pollData.options.map((text, i) => ({ id: 'o' + i, text, votes: 0 })),
          timestamp: Date.now(),
          votedBy: {},
        },
        ...prev,
      ]);
    }
  }, [currentUser.id]);

  const editPost = useCallback((postId, newContent) => {
    setPosts((prev) =>
      prev.map((post) => (post.id === postId ? { ...post, content: newContent, edited: true } : post))
    );
  }, []);

  const deletePost = useCallback((postId) => {
    setPosts((prev) => prev.filter((post) => post.id !== postId));
  }, []);

  const react = useCallback((postId, moodKey) => {
    setMyReactions((prev) => {
      const current = prev[postId];
      const next = { ...prev };
      if (current === moodKey) {
        delete next[postId];
      } else {
        next[postId] = moodKey;
      }
      return next;
    });

    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const current = myReactions[postId];
        const reactions = { ...post.reactions };
        if (current) reactions[current] = Math.max(0, (reactions[current] || 0) - 1);
        if (current !== moodKey) reactions[moodKey] = (reactions[moodKey] || 0) + 1;
        return { ...post, reactions };
      })
    );
  }, [myReactions]);

  const addComment = useCallback((postId, text) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const newComment = {
          id: 'c' + Date.now(),
          userId: currentUser.id,
          text,
          timestamp: Date.now(),
        };
        return { ...post, comments: [...post.comments, newComment] };
      })
    );
  }, [currentUser.id]);

  const reportPost = useCallback((postId, reason) => {
    setReports((prev) => [
      {
        id: 'rep' + Date.now(),
        postId,
        reportedBy: currentUser.id,
        reason,
        timestamp: Date.now(),
        status: 'pending',
      },
      ...prev,
    ]);
  }, [currentUser.id]);

  const toggleFollow = useCallback((userId) => {
    setFollowing((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]
    );
  }, []);

  const toggleBlock = useCallback((userId) => {
    setBlockedUsers((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]
    );
    setFollowing((prev) => prev.filter((id) => id !== userId));
  }, []);

  const toggleSave = useCallback((postId) => {
    setSavedPosts((prev) =>
      prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]
    );
  }, []);

  const sharePost = useCallback((postId) => {
    setPosts((prev) =>
      prev.map((post) => (post.id === postId ? { ...post, shares: post.shares + 1 } : post))
    );
  }, []);

  const sendMessage = useCallback((conversationId, text) => {
    setConversations((prev) =>
      prev.map((conv) => {
        if (conv.id !== conversationId) return conv;
        const newMsg = { id: Date.now(), fromMe: true, text, timestamp: Date.now(), reactions: {} };
        return { ...conv, messages: [...conv.messages, newMsg] };
      })
    );
  }, []);

  const reactToMessage = useCallback((conversationId, messageId, emoji) => {
    setConversations((prev) =>
      prev.map((conv) => {
        if (conv.id !== conversationId) return conv;
        return {
          ...conv,
          messages: conv.messages.map((m) =>
            m.id === messageId ? { ...m, reactions: { ...(m.reactions || {}), mine: emoji } } : m
          ),
        };
      })
    );
  }, []);

  const markNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  // ---- Poll voting ----
  const voteOnPoll = useCallback((pollId, optionId) => {
    setPolls((prev) =>
      prev.map((poll) => {
        if (poll.id !== pollId) return poll;
        if (poll.votedBy[currentUser.id]) return poll;
        return {
          ...poll,
          options: poll.options.map((o) => (o.id === optionId ? { ...o, votes: o.votes + 1 } : o)),
          votedBy: { ...poll.votedBy, [currentUser.id]: optionId },
        };
      })
    );
  }, [currentUser.id]);

  // ---- Profile editing ----
  const updateProfile = useCallback((updates) => {
    setProfile((prev) => ({ ...prev, ...updates }));
  }, []);

  // ---- Premium / subscription ----
  const subscribeToPremium = useCallback(() => {
    setIsPremium(true);
    setProfile((prev) => ({ ...prev, premium: true, verified: true }));
  }, []);

  const cancelPremium = useCallback(() => {
    setIsPremium(false);
    setProfile((prev) => ({ ...prev, premium: false, accentColor: null }));
  }, []);

  const setAccentColor = useCallback((colorName) => {
    setProfile((prev) => ({ ...prev, accentColor: colorName }));
  }, []);

  // ---- Admin actions ----
  const loginAdmin = useCallback((password) => {
    if (password === 'admin123') {
      setIsAdmin(true);
      return true;
    }
    return false;
  }, []);

  const logoutAdmin = useCallback(() => setIsAdmin(false), []);

  const updateColorMap = useCallback((newMap) => {
    setColorMapState(newMap);
  }, []);

  const resetColorMap = useCallback(() => {
    setColorMapState(defaultColorMap);
  }, []);

  const setPersonOverride = useCallback((userId, updates) => {
    if (userId === currentUser.id) {
      setProfile((prev) => ({ ...prev, ...updates }));
      return;
    }
    setPeopleOverrides((prev) => ({
      ...prev,
      [userId]: { ...(prev[userId] || {}), ...updates },
    }));
  }, [currentUser.id]);

  const resolveReport = useCallback((reportId, action) => {
    setReports((prev) =>
      prev.map((r) => (r.id === reportId ? { ...r, status: action } : r))
    );
    if (action === 'removed') {
      const report = reports.find((r) => r.id === reportId);
      if (report) deletePost(report.postId);
    }
  }, [reports, deletePost]);

  const toggleFeatureFlag = useCallback((key) => {
    setFeatureFlags((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const broadcastAnnouncement = useCallback((text) => {
    setAnnouncement(text ? { text, id: Date.now() } : null);
  }, []);

  // ---- Derived directory: list of all people merged with overrides/admin changes ----
  const directory = useMemo(() => {
    return baseUsers.map((u) => ({ ...u, ...(peopleOverrides[u.id] || {}) }));
  }, [peopleOverrides]);

  const value = {
    theme,
    toggleTheme,
    posts,
    addPost,
    editPost,
    deletePost,
    react,
    myReactions,
    addComment,
    reportPost,
    following,
    toggleFollow,
    blockedUsers,
    toggleBlock,
    savedPosts,
    toggleSave,
    sharePost,
    conversations,
    sendMessage,
    reactToMessage,
    notifications,
    markNotificationsRead,
    polls,
    voteOnPoll,
    currentUser,
    updateProfile,
    isPremium,
    subscribeToPremium,
    cancelPremium,
    setAccentColor,
    premiumPlan: PREMIUM_PLAN,
    isAdmin,
    loginAdmin,
    logoutAdmin,
    colorMapState,
    updateColorMap,
    resetColorMap,
    directory,
    getPerson,
    setPersonOverride,
    reports,
    resolveReport,
    featureFlags,
    toggleFeatureFlag,
    announcement,
    broadcastAnnouncement,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
