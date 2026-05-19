import { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  Search, 
  Sparkles, 
  Activity, 
  History, 
  Music, 
  Radio, 
  Clock,
  Heart
} from 'lucide-react';

// ==========================================
// INTERFACES
// ==========================================
interface Song {
  id: number;
  title: string;
  artist: string;
  album: string;
  duration: string;
  mood: string;
  coverUrl: string;
  audioUrl?: string;
  youtubeId?: string;
}

interface MoodLog {
  id: number;
  mood: string;
  emoji: string;
  created_at: string;
}

const API_BASE_URL = 'http://localhost:8000/api';

// ==========================================
// PRE-DEFINED MOCK DATA (Fallback & Seeder Reference)
// ==========================================
const MOCK_SONGS: Song[] = [
  // Happy
  { id: 1, title: 'Happy', artist: 'Pharrell Williams', album: 'G I R L', duration: '3:53', mood: 'happy', coverUrl: '☀️', audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4c/ba/89/4cba89f1-1a8a-3f33-b3ac-d88bcad8b996/mzaf_17135561476274403451.plus.aac.p.m4a', youtubeId: 'y6Sxv-sUYtM' },
  { id: 2, title: "Can't Stop the Feeling!", artist: 'Justin Timberlake', album: 'Trolls OST', duration: '3:56', mood: 'happy', coverUrl: '🕺', audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/86/41/2d/86412d20-2f4d-39fc-221b-3f643d7c99c6/mzaf_9909715182585785919.plus.aac.p.m4a', youtubeId: 'ru0K8uYEZWw' },
  { id: 3, title: 'Uptown Funk', artist: 'Mark Ronson', album: 'Uptown Special', duration: '4:30', mood: 'happy', coverUrl: '🎷', audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/62/e1/98/62e19826-cd13-6eff-390e-dbca502bb7b5/mzaf_8006535252627949661.plus.aac.p.m4a', youtubeId: 'OPf0YbXqDm0' },
  { id: 4, title: 'Good Vibrations', artist: 'The Beach Boys', album: 'Smiley Smile', duration: '3:35', mood: 'happy', coverUrl: '🌊', audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/19/81/d4/1981d49b-0843-2b4c-7ead-752489a1b401/mzaf_16571628849823631950.plus.aac.p.m4a', youtubeId: 'Eab_beh07HU' },

  // Sad
  { id: 5, title: 'Someone Like You', artist: 'Adele', album: '21', duration: '4:45', mood: 'sad', coverUrl: '💔', audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/ef/18/7b/ef187b7d-f487-e935-4ca1-af5748313710/mzaf_8455263230305249048.plus.aac.p.m4a', youtubeId: 'hLQl3WQQoQ0' },
  { id: 6, title: 'Fix You', artist: 'Coldplay', album: 'X&Y', duration: '4:55', mood: 'sad', coverUrl: '🕯️', audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e5/42/e3/e542e340-a45c-695e-e0b8-6155e222ebc0/mzaf_14955746616030397665.plus.aac.p.m4a', youtubeId: 'k4V3Mo61fJM' },
  { id: 7, title: 'Stay With Me', artist: 'Sam Smith', album: 'In the Lonely Hour', duration: '2:52', mood: 'sad', coverUrl: '🌧️', audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d8/90/ef/d890ef3d-95b8-2224-5ff2-4ed56a359449/mzaf_8285804271834164275.plus.aac.p.m4a', youtubeId: 'pB-5XG-Db5k' },
  { id: 8, title: 'All I Want', artist: 'Kodaline', album: 'In a Perfect World', duration: '5:05', mood: 'sad', coverUrl: '🍂', audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/00/c2/06/00c20655-c94f-f7ed-de19-f313cef3166e/mzaf_120273781732794019.plus.aac.p.m4a', youtubeId: 'mtf7hC17IBM' },

  // Focus
  { id: 9, title: 'Weightless', artist: 'Marconi Union', album: 'Ambient 1', duration: '8:00', mood: 'focus', coverUrl: '🧘', audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/95/84/05/95840512-b41d-68e4-e7ff-c8987c9bcceb/mzaf_8934420937865408216.plus.aac.p.m4a', youtubeId: 'UfcAVejsrU4' },
  { id: 10, title: 'Clair de Lune', artist: 'Debussy', album: 'Suite Bergamasque', duration: '5:05', mood: 'focus', coverUrl: '🌙', audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/c3/68/35/c36835b6-9cb3-a20a-088b-6c7d39e39636/mzaf_484141242926915999.plus.aac.p.m4a', youtubeId: 'fZrm9h3JRGs' },
  { id: 11, title: 'Lofi Study Session', artist: 'Lofi Girl', album: 'Chilled Cow Beats', duration: '10:00', mood: 'focus', coverUrl: '📚', audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/a2/48/a1/a248a11e-cf62-3cb2-3f27-95c78453d015/mzaf_15531950173881686230.plus.aac.p.m4a', youtubeId: 'jfKfPfyJRdk' },
  { id: 12, title: 'Gymnopédie No. 1', artist: 'Erik Satie', album: 'Gymnopédies', duration: '3:07', mood: 'focus', coverUrl: '🎹', audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/fe/6e/cb/fe6ecb1e-22f2-423b-f4c4-9a13877977fb/mzaf_10663462282757651821.plus.aac.p.m4a', youtubeId: 'S-Xm7s9e9QI' },

  // Energetic
  { id: 13, title: 'Wake Me Up', artist: 'Avicii', album: 'True', duration: '4:09', mood: 'energetic', coverUrl: '⚡', audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/68/1e/60/681e601f-e1f2-4ebb-37de-adf00bdf57b6/mzaf_8266263075137964740.plus.aac.p.m4a', youtubeId: 'IcrbM1l_BoI' },
  { id: 14, title: "Don't Stop Me Now", artist: 'Queen', album: 'Jazz', duration: '3:29', mood: 'energetic', coverUrl: '🚀', audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6a/ec/92/6aec920f-5a05-d93b-ceaa-7de19cdbae88/mzaf_6658285650704260274.plus.aac.p.m4a', youtubeId: 'HgzGwKwLmgM' },
  { id: 15, title: 'Levels', artist: 'Avicii', album: 'Levels EP', duration: '3:20', mood: 'energetic', coverUrl: '🔊', audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ed/6e/bd/ed6ebdf2-0a97-5dae-7fc6-583de355dca1/mzaf_10095989580213298663.plus.aac.p.m4a', youtubeId: '_ovdm2yG4JY' },
  { id: 16, title: 'Lose Yourself', artist: 'Eminem', album: '8 Mile OST', duration: '5:26', mood: 'energetic', coverUrl: '🔥', audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/62/0a/a5/620aa56f-189e-708a-80f0-cebdada3872e/mzaf_7131619873177773332.plus.aac.p.m4a', youtubeId: 'xFYQQPAOz78' },

  // Angry
  { id: 17, title: 'In The End', artist: 'Linkin Park', album: 'Hybrid Theory', duration: '3:36', mood: 'angry', coverUrl: '💥', audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/3f/cb/c7/3fcbc7cc-0606-7f6e-7fc3-793318cfd1ed/mzaf_16081918663584534594.plus.aac.p.m4a', youtubeId: 'eVTXPUF4Oz4' },
  { id: 18, title: 'Killing In The Name', artist: 'Rage Against The Machine', album: 'RATM', duration: '5:14', mood: 'angry', coverUrl: '✊', audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/52/f5/e6/52f5e648-d504-d6d8-a3f4-a2f40db68326/mzaf_8855636367189570390.plus.aac.p.m4a', youtubeId: 'bWXazVhlyxQ' },
  { id: 19, title: 'Chop Suey!', artist: 'System of a Down', album: 'Toxicity', duration: '3:30', mood: 'angry', coverUrl: '👹', audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/f4/a1/c2/f4a1c207-6d73-e3bd-8fcb-bd6c5037021a/mzaf_16212608709217830172.plus.aac.p.m4a', youtubeId: 'CSvFp5KCldM' },
  { id: 20, title: 'Break Stuff', artist: 'Limp Bizkit', album: 'Significant Other', duration: '2:46', mood: 'angry', coverUrl: '🔨', audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/d9/4b/89/d94b896e-c27c-80eb-0518-3d5334683c6f/mzaf_6435698375876213109.plus.aac.p.m4a', youtubeId: 'ZpUYjpKg9KY' }
];

const MOODS_METADATA = [
  { id: 'happy', emoji: '😊', label: 'Happy', color: '#fbbf24', gradient: 'linear-gradient(135deg, #07080f 0%, #1c1507 50%, #2e2003 100%)', glow: 'rgba(251, 191, 36, 0.4)' },
  { id: 'sad', emoji: '😢', label: 'Sad', color: '#60a5fa', gradient: 'linear-gradient(135deg, #07080f 0%, #071524 50%, #031b33 100%)', glow: 'rgba(96, 165, 250, 0.4)' },
  { id: 'focus', emoji: '🧘', label: 'Focus', color: '#34d399', gradient: 'linear-gradient(135deg, #07080f 0%, #051c14 50%, #022b1b 100%)', glow: 'rgba(52, 211, 153, 0.4)' },
  { id: 'energetic', emoji: '⚡', label: 'Energy', color: '#a855f7', gradient: 'linear-gradient(135deg, #07080f 0%, #150a24 50%, #23023b 100%)', glow: 'rgba(168, 85, 247, 0.4)' },
  { id: 'angry', emoji: '🔥', label: 'Angry', color: '#f87171', gradient: 'linear-gradient(135deg, #07080f 0%, #1f0707 50%, #360202 100%)', glow: 'rgba(248, 113, 113, 0.4)' }
];

export default function App() {
  // ==========================================
  // STATE MANAGEMENT
  // ==========================================
  const [activeMood, setActiveMood] = useState<string>('energetic');
  const [songs, setSongs] = useState<Song[]>(MOCK_SONGS.filter(s => s.mood === 'energetic'));
  const [moodLogs, setMoodLogs] = useState<MoodLog[]>([
    { id: 1, mood: 'energetic', emoji: '⚡', created_at: 'Baru saja' }
  ]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playingSong, setPlayingSong] = useState<Song | null>(MOCK_SONGS[12]); // Default start song (Avicii - Wake Me Up)
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const isYoutubeMode = false;
  const [showYoutubeModal, setShowYoutubeModal] = useState<boolean>(false);
  const [hasPrompted, setHasPrompted] = useState<boolean>(false);
  
  // ==========================================
  // REAL AUDIO PLAYER SYSTEM & PROGRESS
  // ==========================================
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [songProgress, setSongProgress] = useState<number>(0);
  const [playTime, setPlayTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(30); // iTunes previews are 30 seconds

  // ==========================================
  // THEME UPDATE EFFECT
  // ==========================================
  useEffect(() => {
    const currentMoodMeta = MOODS_METADATA.find(m => m.id === activeMood);
    if (currentMoodMeta) {
      document.documentElement.style.setProperty('--bg-gradient', currentMoodMeta.gradient);
      document.documentElement.style.setProperty('--accent-color', currentMoodMeta.color);
      document.documentElement.style.setProperty('--accent-glow', currentMoodMeta.glow);
    }
  }, [activeMood]);

  // ==========================================
  // API INTEGRATION & FALLBACKS
  // ==========================================
  const checkApiConnection = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/songs/mood/energetic`);
      if (response.ok) {
        setIsConnected(true);
      } else {
        setIsConnected(false);
      }
    } catch {
      setIsConnected(false);
    }
  };

  const fetchSongs = async (mood: string) => {
    if (isConnected) {
      try {
        const response = await fetch(`${API_BASE_URL}/songs/mood/${mood}`);
        if (response.ok) {
          const data = await response.json();
          setSongs(data);
          return;
        }
      } catch (error) {
        console.error("Gagal memuat lagu dari API Laravel, mengaktifkan data lokal:", error);
      }
    }
    // Fallback ke data lokal
    setSongs(MOCK_SONGS.filter(s => s.mood === mood));
  };

  const fetchMoodLogs = async () => {
    if (isConnected) {
      try {
        const response = await fetch(`${API_BASE_URL}/mood-logs`);
        if (response.ok) {
          const data = await response.json();
          setMoodLogs(data);
          return;
        }
      } catch (error) {
        console.error("Gagal memuat diary dari API Laravel:", error);
      }
    }
  };

  const recordMoodLog = async (mood: string) => {
    const matchingMood = MOODS_METADATA.find(m => m.id === mood);
    const newLogLocal = {
      id: Date.now(),
      mood: mood,
      emoji: matchingMood ? matchingMood.emoji : '🎵',
      created_at: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    };

    if (isConnected) {
      try {
        const response = await fetch(`${API_BASE_URL}/mood-logs`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ mood: mood })
        });
        if (response.ok) {
          fetchMoodLogs();
          return;
        }
      } catch (error) {
        console.error("Gagal menyimpan log mood ke API Laravel:", error);
      }
    }
    
    // Simpan lokal jika API off
    setMoodLogs(prev => [newLogLocal, ...prev]);
  };

  // Initial Load
  useEffect(() => {
    checkApiConnection();
  }, []);

  // Sync data when active mood or connection status changes
  useEffect(() => {
    fetchSongs(activeMood);
    fetchMoodLogs();
  }, [activeMood, isConnected]);

  // Synchronize play and pause with isPlaying state
  useEffect(() => {
    if (isYoutubeMode) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      return;
    }
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(err => console.log("Audio playback blocked by browser:", err));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, isYoutubeMode]);

  // Synchronize audio source when playingSong changes
  useEffect(() => {
    if (playingSong && playingSong.audioUrl) {
      // Stop previous audio
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }

      if (isYoutubeMode) {
        // In YouTube mode, we do not initialize HTML5 audio,
        // we let the YouTube video embed handle the full-length audio/video.
        return;
      }

      // Create new audio instance
      audioRef.current = new Audio(playingSong.audioUrl);
      
      // Sync events
      audioRef.current.addEventListener('timeupdate', () => {
        if (audioRef.current) {
          setPlayTime(audioRef.current.currentTime);
        }
      });

      audioRef.current.addEventListener('loadedmetadata', () => {
        if (audioRef.current) {
          setDuration(audioRef.current.duration || 30);
        }
      });

      audioRef.current.addEventListener('ended', () => {
        handleNextSong();
      });

      // Auto-play if state was playing
      if (isPlaying) {
        audioRef.current.play().catch(err => console.log("Audio playback blocked:", err));
      }
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [playingSong, isYoutubeMode]);

  // Sync Progress Bar percentage & check if song is almost finished
  useEffect(() => {
    const pct = (playTime / duration) * 100;
    setSongProgress(pct > 100 ? 100 : pct);

    // If song is almost finished (within 2.5s of ending) and hasn't prompted yet
    if (playingSong && !hasPrompted && playTime > 0 && duration > 0) {
      if (playTime >= duration - 2.5) {
        setHasPrompted(true);
        setIsPlaying(false);
        if (audioRef.current) {
          audioRef.current.pause();
        }
        setShowYoutubeModal(true);
      }
    }
  }, [playTime, duration, hasPrompted, playingSong]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSelectSong = (song: Song) => {
    setPlayingSong(song);
    setIsPlaying(true);
    setPlayTime(0);
    setHasPrompted(false);
  };

  const handleNextSong = () => {
    const currentIndex = songs.findIndex(s => s.id === playingSong?.id);
    if (currentIndex !== -1 && currentIndex < songs.length - 1) {
      handleSelectSong(songs[currentIndex + 1]);
    } else if (songs.length > 0) {
      handleSelectSong(songs[0]); // Loop back to start
    }
  };

  const handlePrevSong = () => {
    const currentIndex = songs.findIndex(s => s.id === playingSong?.id);
    if (currentIndex > 0) {
      handleSelectSong(songs[currentIndex - 1]);
    } else if (songs.length > 0) {
      handleSelectSong(songs[songs.length - 1]); // Loop back to end
    }
  };

  const handleMoodClick = (moodId: string) => {
    setActiveMood(moodId);
    recordMoodLog(moodId);
  };

  const toggleFavorite = (songId: number) => {
    setFavorites(prev => 
      prev.includes(songId) ? prev.filter(id => id !== songId) : [...prev, songId]
    );
  };

  // Format play time to display string
  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Filtered Songs based on search query
  const filteredSongs = songs.filter(song => 
    song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    song.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
    song.album.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="app-container">
      {/* ==========================================
       * HEADER SECTION
       * ========================================== */}
      <header className="glass-panel app-header">
        <div className="brand-section">
          <div className="brand-icon">
            <Radio size={26} />
          </div>
          <div>
            <h1 className="brand-title glow-text">MusicMind</h1>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Aura & Nada yang Selaras</span>
          </div>
        </div>

        <div className="connection-status">
          <span className={`status-dot ${isConnected ? 'connected' : 'disconnected'}`}></span>
          <span>
            {isConnected ? (
              <strong style={{ color: '#10b981' }}>API Laravel Tersambung</strong>
            ) : (
              <span style={{ color: 'var(--text-secondary)' }}>API Offline (Data Lokal Aktif)</span>
            )}
          </span>
        </div>
      </header>

      {/* ==========================================
       * MOOD SELECTOR SECTION
       * ========================================== */}
      <section className="glass-panel mood-section">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={20} style={{ color: 'var(--accent-color)' }} />
          <h2 className="mood-title">Bagaimana Perasaanmu Saat Ini?</h2>
        </div>
        <p className="mood-subtitle">Pilih emosimu sekarang, kami akan menyesuaikan frekuensi alunan musik terbaik untukmu.</p>
        
        <div className="mood-cards-container">
          {MOODS_METADATA.map((mood) => (
            <div 
              key={mood.id} 
              className={`mood-card ${activeMood === mood.id ? `active-${mood.id}` : ''}`}
              onClick={() => handleMoodClick(mood.id)}
            >
              <span className="mood-emoji">{mood.emoji}</span>
              <span className="mood-label">{mood.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
       * MAIN CONTENT DASHBOARD GRID
       * ========================================== */}
      <div className="dashboard-grid">
        
        {/* LEFT COLUMN: RECOMMENDATIONS & AUDIO PLAYER */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Playlist Panel */}
          <main className="glass-panel playlist-panel">
            <div className="playlist-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Music size={22} style={{ color: 'var(--accent-color)' }} />
                <h3>Rekomendasi Lagu "{activeMood}"</h3>
              </div>
              
              {/* Search Bar */}
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <Search size={16} style={{ position: 'absolute', left: '12px', color: 'var(--text-secondary)' }} />
                <input 
                  type="text" 
                  placeholder="Cari lagu, artis..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                    borderRadius: '50px',
                    padding: '8px 16px 8px 36px',
                    color: 'white',
                    outline: 'none',
                    fontSize: '0.85rem',
                    width: '200px',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'var(--accent-color)';
                    e.target.style.width = '240px';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.06)';
                    e.target.style.width = '200px';
                  }}
                />
              </div>
            </div>

            {/* Songs List */}
            <div className="songs-list">
              {filteredSongs.length > 0 ? (
                filteredSongs.map((song) => (
                  <div 
                    key={song.id} 
                    className={`song-item ${playingSong?.id === song.id ? 'playing' : ''}`}
                    onDoubleClick={() => handleSelectSong(song)}
                  >
                    <span className="song-cover">{song.coverUrl}</span>
                    <div className="song-details">
                      <span className="song-title">{song.title}</span>
                      <span className="song-artist">{song.artist}</span>
                    </div>
                    <span className="song-album">{song.album}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <button 
                        className={`song-action-btn ${favorites.includes(song.id) ? 'active' : ''}`}
                        onClick={() => toggleFavorite(song.id)}
                      >
                        <Heart size={15} fill={favorites.includes(song.id) ? 'var(--accent-color)' : 'none'} />
                      </button>
                      <button 
                        className="song-action-btn"
                        onClick={() => handleSelectSong(song)}
                      >
                        {playingSong?.id === song.id && isPlaying ? (
                          <Pause size={15} style={{ color: 'var(--accent-color)' }} />
                        ) : (
                          <Play size={15} />
                        )}
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-secondary)' }}>
                  Tidak ada lagu yang ditemukan untuk mood ini.
                </div>
              )}
            </div>
          </main>

          {/* Music Player Panel */}
          {playingSong && (
            <footer className="glass-panel music-player-panel">
              {/* Animated Waveform Visualizer & Action Prompt */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '10px', marginBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <button 
                    onClick={() => setShowYoutubeModal(true)}
                    style={{
                      background: 'linear-gradient(90deg, #ff0055, #ff5500)',
                      border: 'none',
                      borderRadius: '50px',
                      padding: '6px 16px',
                      color: '#fff',
                      fontSize: '0.75rem',
                      fontWeight: '700',
                      cursor: 'pointer',
                      boxShadow: '0 0 15px rgba(255, 0, 85, 0.4)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      transition: 'all 0.3s ease'
                    }}
                    className="yt-continue-btn"
                  >
                    🎬 Lanjutkan Tonton Video Lengkap
                  </button>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    • Sedang memutar cuplikan 30 detik
                  </span>
                </div>
                
                {isPlaying && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div className="wave-bars">
                      <div className="wave-bar" style={{ animation: 'bounce 0.8s ease-in-out infinite alternate' }}></div>
                      <div className="wave-bar" style={{ animation: 'bounce 0.5s ease-in-out infinite alternate 0.2s' }}></div>
                      <div className="wave-bar" style={{ animation: 'bounce 0.7s ease-in-out infinite alternate 0.4s' }}></div>
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--accent-color)', fontWeight: '600' }}>Audio Aktif</span>
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                
                {/* Active Song Info */}
                <div className="player-details">
                  <span className="song-cover player-cover-large">{playingSong.coverUrl}</span>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span className="song-title" style={{ fontSize: '1.05rem' }}>{playingSong.title}</span>
                    <span className="song-artist" style={{ fontSize: '0.85rem' }}>{playingSong.artist}</span>
                  </div>
                </div>

                {/* Media Controls */}
                <div className="player-controls">
                  <button className="player-btn" onClick={handlePrevSong}>
                    <SkipBack size={20} />
                  </button>
                  <button className="player-btn play-btn" onClick={handlePlayPause}>
                    {isPlaying ? <Pause size={22} fill="white" /> : <Play size={22} fill="white" style={{ marginLeft: '2px' }} />}
                  </button>
                  <button className="player-btn" onClick={handleNextSong}>
                    <SkipForward size={20} />
                  </button>
                </div>

                {/* Duration/Clock */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                  <Clock size={14} />
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Progress Slider (Real for Preview) */}
              <div className="progress-bar-container">
                <span>{formatTime(playTime)}</span>
                <div className="progress-bar-bg" onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const clickPct = (e.clientX - rect.left) / rect.width;
                  const newTime = clickPct * duration;
                  if (audioRef.current) {
                    audioRef.current.currentTime = newTime;
                  }
                  setPlayTime(newTime);
                }}>
                  <div className="progress-bar-fill" style={{ width: `${songProgress}%` }}></div>
                </div>
                <span>{formatTime(duration)}</span>
              </div>
            </footer>
          )}
        </div>

        {/* RIGHT COLUMN: DIARY & REAL-TIME STATS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* YouTube Video Visualizer Panel */}
          {playingSong && (
            <aside className="glass-panel youtube-visualizer-panel" style={{ overflow: 'hidden' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Radio size={20} className="glow-icon" style={{ color: 'var(--accent-color)' }} />
                  <h3 style={{ fontSize: '1rem', fontWeight: '600', margin: 0 }}>Video Musik YouTube</h3>
                </div>
                <span className="live-badge" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--accent-color)', border: '1px solid var(--accent-color)' }}>OFFLINE</span>
              </div>
              
              <div 
                onClick={() => setShowYoutubeModal(true)}
                style={{ 
                  position: 'relative', 
                  width: '100%', 
                  paddingBottom: '56.25%', 
                  height: 0, 
                  borderRadius: '12px', 
                  overflow: 'hidden', 
                  boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.4)', 
                  border: '1px solid rgba(255,255,255,0.06)',
                  cursor: 'pointer',
                  background: 'linear-gradient(135deg, rgba(255,0,85,0.1) 0%, rgba(255,85,0,0.2) 100%)',
                  transition: 'all 0.3s ease'
                }}
                className="video-teaser-card"
              >
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px', padding: '15px', textAlign: 'center' }}>
                  <span style={{ fontSize: '2.5rem', filter: 'drop-shadow(0 0 10px rgba(255,0,85,0.6))' }}>📺</span>
                  <span style={{ fontSize: '0.85rem', fontWeight: '600', color: '#fff' }}>Tonton Video Musik Penuh ({playingSong.duration})</span>
                  <button style={{ background: 'var(--accent-color)', color: '#000', border: 'none', borderRadius: '20px', padding: '6px 16px', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    Lanjutkan ke YouTube 🚀
                  </button>
                </div>
              </div>
              
              <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '1.5rem', width: '40px', height: '40px', background: 'rgba(255,255,255,0.03)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{playingSong.coverUrl}</span>
                <div>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: '600', color: '#fff', margin: 0 }}>{playingSong.title}</h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: 0 }}>{playingSong.artist} • {playingSong.album}</p>
                </div>
              </div>
            </aside>
          )}
          
          {/* Mood Diary Panel */}
          <aside className="glass-panel diary-panel">
            <div className="diary-title-row">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <History size={20} style={{ color: 'var(--accent-color)' }} />
                <h3>Mood Diary</h3>
              </div>
              <button 
                onClick={() => setMoodLogs([{ id: Date.now(), mood: activeMood, emoji: MOODS_METADATA.find(m=>m.id===activeMood)?.emoji || '⚡', created_at: 'Baru saja' }])}
                style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  borderRadius: '6px',
                  padding: '4px 10px',
                  color: 'var(--text-secondary)',
                  fontSize: '0.75rem',
                  cursor: 'pointer'
                }}
              >
                Reset
              </button>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Riwayat suasana hati Anda yang tersimpan di server API.</p>

            <div className="diary-logs">
              {moodLogs.map((log) => {
                const moodColor = MOODS_METADATA.find(m => m.id === log.mood)?.color || '#fff';
                return (
                  <div key={log.id} className="diary-item">
                    <div className="diary-mood-badge">
                      <span className="diary-emoji">{log.emoji}</span>
                      <span className="diary-mood-name" style={{ color: moodColor }}>{log.mood}</span>
                    </div>
                    <span className="diary-time">{log.created_at}</span>
                  </div>
                );
              })}
            </div>
          </aside>

          {/* Stats Summary Panel */}
          <aside className="glass-panel stat-card" style={{ padding: '2rem', textAlign: 'left' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
              <Activity size={20} style={{ color: 'var(--accent-color)' }} />
              <h3>Statistik Anda</h3>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}>
                  <span>Persentase Favorit Lagu</span>
                  <span style={{ color: 'var(--accent-color)', fontWeight: '600' }}>
                    {songs.length > 0 ? Math.round((favorites.filter(id => songs.some(s => s.id === id)).length / songs.length) * 100) : 0}%
                  </span>
                </div>
                <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px' }}>
                  <div 
                    style={{ 
                      height: '100%', 
                      background: 'var(--accent-color)', 
                      borderRadius: '10px', 
                      width: `${songs.length > 0 ? (favorites.filter(id => songs.some(s => s.id === id)).length / songs.length) * 100 : 0}%`,
                      transition: 'width 0.4s ease'
                    }}
                  ></div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '0.5rem' }}>
                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '10px', textAlign: 'center' }}>
                  <span className="stat-val" style={{ fontSize: '1.5rem' }}>{favorites.length}</span>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Total Menyukai</p>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '10px', textAlign: 'center' }}>
                  <span className="stat-val" style={{ fontSize: '1.5rem', color: '#10b981' }}>{moodLogs.length}</span>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Log Mood</p>
                </div>
              </div>
            </div>
          </aside>

        </div>

      </div>

      {/* Sleek Custom Redirect Confirmation Modal */}
      {showYoutubeModal && playingSong && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(0, 0, 0, 0.75)',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 10000,
          transition: 'all 0.3s ease'
        }}>
          <div className="glass-panel" style={{
            width: '420px',
            padding: '2.5rem 2rem',
            borderRadius: '20px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            textAlign: 'center',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.65)',
            background: 'rgba(15, 10, 25, 0.7)'
          }}>
            <span style={{ fontSize: '3.5rem', display: 'block', marginBottom: '1.25rem', filter: 'drop-shadow(0 0 15px var(--accent-glow))' }}>🎬</span>
            <h3 style={{ fontSize: '1.35rem', fontWeight: '700', color: '#fff', marginBottom: '0.75rem', letterSpacing: '-0.02em' }}>Konfirmasi Menuju Video YouTube</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '2rem' }}>
              Anda akan diarahkan untuk memutar video klip resmi durasi penuh dari lagu <strong style={{ color: '#fff', fontWeight: '700' }}>"{playingSong.title}"</strong> oleh <strong style={{ color: '#fff', fontWeight: '700' }}>{playingSong.artist}</strong> langsung di kanal YouTube resmi milik penyanyi.
            </p>
            <div style={{ display: 'flex', gap: '14px', justifyContent: 'center' }}>
              <button 
                onClick={() => setShowYoutubeModal(false)}
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '30px',
                  padding: '11px 24px',
                  color: '#fff',
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  flex: 1,
                  transition: 'background 0.2s'
                }}
              >
                Batal
              </button>
              <button 
                onClick={() => {
                  setShowYoutubeModal(false);
                  window.open(`https://www.youtube.com/watch?v=${playingSong.youtubeId}`, '_blank');
                }}
                style={{
                  background: 'var(--accent-color)',
                  border: 'none',
                  borderRadius: '30px',
                  padding: '11px 24px',
                  color: '#000',
                  fontSize: '0.85rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  flex: 1,
                  boxShadow: '0 4px 20px var(--accent-glow)',
                  transition: 'transform 0.2s'
                }}
              >
                Buka YouTube 🚀
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
