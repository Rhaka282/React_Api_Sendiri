<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class MusicApiController extends Controller
{
    // Database Lagu Berdasarkan Kategori Mood
    private $songs = [
        // Happy
        ['id' => 1, 'title' => 'Happy', 'artist' => 'Pharrell Williams', 'album' => 'G I R L', 'duration' => '3:53', 'mood' => 'happy', 'coverUrl' => '☀️', 'audioUrl' => 'https://cdnt-preview.dzcdn.net/api/1/1/9/0/5/0/90543b3c88fed677915d879fa4320288.mp3?hdnea=exp=1779160160~acl=/api/1/1/9/0/5/0/90543b3c88fed677915d879fa4320288.mp3*~data=user_id=0,application_id=42~hmac=bf8467562ca61f52162fa6bd0b2e3bc27c7ab9002009bca0133a4103dc4e0172', 'youtubeId' => 'y6Sxv-sUYtM'],
        ['id' => 2, 'title' => "Can't Stop the Feeling!", 'artist' => 'Justin Timberlake', 'album' => 'Trolls OST', 'duration' => '3:56', 'mood' => 'happy', 'coverUrl' => '🕺', 'audioUrl' => 'https://cdnt-preview.dzcdn.net/api/1/1/9/4/b/0/94b08535e1d86650c891c720af3aa77a.mp3?hdnea=exp=1779160161~acl=/api/1/1/9/4/b/0/94b08535e1d86650c891c720af3aa77a.mp3*~data=user_id=0,application_id=42~hmac=0bda36ff9562842bd037931a7f1ed242474603c2e6542bbf0d96612b8b2dcbb8', 'youtubeId' => 'ru0K8uYEZWw'],
        ['id' => 3, 'title' => 'Uptown Funk', 'artist' => 'Mark Ronson ft. Bruno Mars', 'album' => 'Uptown Special', 'duration' => '4:30', 'mood' => 'happy', 'coverUrl' => '🎷', 'audioUrl' => 'https://cdnt-preview.dzcdn.net/api/1/1/b/0/a/0/b0a30d99fddf73c172e0d3f308899dd5.mp3?hdnea=exp=1779160106~acl=/api/1/1/b/0/a/0/b0a30d99fddf73c172e0d3f308899dd5.mp3*~data=user_id=0,application_id=42~hmac=2aab9036bd9f288dd32847dd5a0fe114dea615a78d0168c3c03079ff712e17b9', 'youtubeId' => 'OPf0YbXqDm0'],
        ['id' => 4, 'title' => 'Good Vibrations', 'artist' => 'The Beach Boys', 'album' => 'Smiley Smile', 'duration' => '3:35', 'mood' => 'happy', 'coverUrl' => '🌊', 'audioUrl' => 'https://cdnt-preview.dzcdn.net/api/1/1/3/b/8/0/3b8ae26a77c0a4f808019edfb9e3a672.mp3?hdnea=exp=1779160107~acl=/api/1/1/3/b/8/0/3b8ae26a77c0a4f808019edfb9e3a672.mp3*~data=user_id=0,application_id=42~hmac=6ace1b01f841fe5d72b85bcaedfa135e6b0368051f261d65d6a50dcc5ef99b54', 'youtubeId' => 'Eab_beh07HU'],

        // Sad
        ['id' => 5, 'title' => 'Someone Like You', 'artist' => 'Adele', 'album' => '21', 'duration' => '4:45', 'mood' => 'sad', 'coverUrl' => '💔', 'audioUrl' => 'https://cdnt-preview.dzcdn.net/api/1/1/c/f/6/0/cf61cfa01f653ad6b8696a81c6e4d747.mp3?hdnea=exp=1779160107~acl=/api/1/1/c/f/6/0/cf61cfa01f653ad6b8696a81c6e4d747.mp3*~data=user_id=0,application_id=42~hmac=90a4ae903a715a98d093ab01133142779957d2e83f0fdba00e7499bfae3acc8a', 'youtubeId' => 'hLQl3WQQoQ0'],
        ['id' => 6, 'title' => 'Fix You', 'artist' => 'Coldplay', 'album' => 'X&Y', 'duration' => '4:55', 'mood' => 'sad', 'coverUrl' => '🕯️', 'audioUrl' => 'https://cdnt-preview.dzcdn.net/api/1/1/a/8/1/0/a81b6f3b4d941ab1e0beae57cba05960.mp3?hdnea=exp=1779160108~acl=/api/1/1/a/8/1/0/a81b6f3b4d941ab1e0beae57cba05960.mp3*~data=user_id=0,application_id=42~hmac=45e43bee6de2c1118da46fc833a01b2d6a27fa402019d732fb4f8a247e28bdb6', 'youtubeId' => 'k4V3Mo61fJM'],
        ['id' => 7, 'title' => 'Stay With Me', 'artist' => 'Sam Smith', 'album' => 'In the Lonely Hour', 'duration' => '2:52', 'mood' => 'sad', 'coverUrl' => '🌧️', 'audioUrl' => 'https://cdnt-preview.dzcdn.net/api/1/1/f/0/f/0/f0f514a1570e12288bc06fc42dd3e567.mp3?hdnea=exp=1779160108~acl=/api/1/1/f/0/f/0/f0f514a1570e12288bc06fc42dd3e567.mp3*~data=user_id=0,application_id=42~hmac=2ebf19a0e34fc667e1ad80afa7ac36a9a45de3b8f0ad256b651efbdc92082483', 'youtubeId' => 'pB-5XG-Db5k'],
        ['id' => 8, 'title' => 'All I Want', 'artist' => 'Kodaline', 'album' => 'In a Perfect World', 'duration' => '5:05', 'mood' => 'sad', 'coverUrl' => '🍂', 'audioUrl' => 'https://cdnt-preview.dzcdn.net/api/1/1/9/3/e/0/93ef116a1a3ee70ccd1fbb9cbdc45b9d.mp3?hdnea=exp=1779160109~acl=/api/1/1/9/3/e/0/93ef116a1a3ee70ccd1fbb9cbdc45b9d.mp3*~data=user_id=0,application_id=42~hmac=759a630f64aee44282a4182cce18c59a2af2f0cc0bb7208082da0aee0e573e2f', 'youtubeId' => 'mtf7hC17IBM'],

        // Focus
        ['id' => 9, 'title' => 'Weightless', 'artist' => 'Marconi Union', 'album' => 'Ambient 1', 'duration' => '8:00', 'mood' => 'focus', 'coverUrl' => '🧘', 'audioUrl' => 'https://cdnt-preview.dzcdn.net/api/1/1/9/1/d/0/91d314a78bf077b66b71cd4b03dda7c9.mp3?hdnea=exp=1779160109~acl=/api/1/1/9/1/d/0/91d314a78bf077b66b71cd4b03dda7c9.mp3*~data=user_id=0,application_id=42~hmac=48522656866286fff6e5275316ff852e8e9ba60f8a7476feb77a69834f57300d', 'youtubeId' => 'UfcAVejsrU4'],
        ['id' => 10, 'title' => 'Clair de Lune', 'artist' => 'Debussy', 'album' => 'Suite Bergamasque', 'duration' => '5:05', 'mood' => 'focus', 'coverUrl' => '🌙', 'audioUrl' => 'https://cdnt-preview.dzcdn.net/api/1/1/a/3/b/0/a3bae9e136629912078eddf056555829.mp3?hdnea=exp=1779160110~acl=/api/1/1/a/3/b/0/a3bae9e136629912078eddf056555829.mp3*~data=user_id=0,application_id=42~hmac=884584b2d86e2ec42fd471dfb73c396a83c97546cc9e9d1a11bfb67512ad2f40', 'youtubeId' => 'fZrm9h3JRGs'],
        ['id' => 11, 'title' => 'Lofi Study Session', 'artist' => 'Lofi Girl', 'album' => 'Chilled Cow Beats', 'duration' => '10:00', 'mood' => 'focus', 'coverUrl' => '📚', 'audioUrl' => 'https://cdnt-preview.dzcdn.net/api/1/1/1/5/9/0/159ec3c1b28dbe3ccd79a97c3f41eaf1.mp3?hdnea=exp=1779160111~acl=/api/1/1/1/5/9/0/159ec3c1b28dbe3ccd79a97c3f41eaf1.mp3*~data=user_id=0,application_id=42~hmac=0cb5adbcbc3db56c9de49c5f8833bb2e897ca622358a7e19e478d52f204d2418', 'youtubeId' => 'jfKfPfyJRdk'],
        ['id' => 12, 'title' => 'Gymnopédie No. 1', 'artist' => 'Erik Satie', 'album' => 'Gymnopédies', 'duration' => '3:07', 'mood' => 'focus', 'coverUrl' => '🎹', 'audioUrl' => 'https://cdnt-preview.dzcdn.net/api/1/1/5/9/2/0/5924daa6fe07e567e57209ce01cf6536.mp3?hdnea=exp=1779160111~acl=/api/1/1/5/9/2/0/5924daa6fe07e567e57209ce01cf6536.mp3*~data=user_id=0,application_id=42~hmac=e3b0058263f5d8318ceb45c8577ef49276280d5b38638a5e68c2da9f0a3d626c', 'youtubeId' => 'S-Xm7s9e9QI'],

        // Energetic
        ['id' => 13, 'title' => 'Wake Me Up', 'artist' => 'Avicii', 'album' => 'True', 'duration' => '4:09', 'mood' => 'energetic', 'coverUrl' => '⚡', 'audioUrl' => 'https://cdnt-preview.dzcdn.net/api/1/1/9/3/a/0/93a023759118ca2f5bc17c7c0c07ba1b.mp3?hdnea=exp=1779160112~acl=/api/1/1/9/3/a/0/93a023759118ca2f5bc17c7c0c07ba1b.mp3*~data=user_id=0,application_id=42~hmac=a1965c75dc971e1fc7f016febf507ad154dabbd112630d4f82b00fd4e81f85ef', 'youtubeId' => 'IcrbM1l_BoI'],
        ['id' => 14, 'title' => "Don't Stop Me Now", 'artist' => 'Queen', 'album' => 'Jazz', 'duration' => '3:29', 'mood' => 'energetic', 'coverUrl' => '🚀', 'audioUrl' => 'https://cdnt-preview.dzcdn.net/api/1/1/4/2/4/0/424c67c4ef4d10490bdfad20a9f31c50.mp3?hdnea=exp=1779160113~acl=/api/1/1/4/2/4/0/424c67c4ef4d10490bdfad20a9f31c50.mp3*~data=user_id=0,application_id=42~hmac=7dccad471d42e993edc27128a916eb302f735afefc0d894c30a9559f1fdff487', 'youtubeId' => 'HgzGwKwLmgM'],
        ['id' => 15, 'title' => 'Levels', 'artist' => 'Avicii', 'album' => 'Levels EP', 'duration' => '3:20', 'mood' => 'energetic', 'coverUrl' => '🔊', 'audioUrl' => 'https://cdnt-preview.dzcdn.net/api/1/1/0/d/9/0/0d9d5592d4169f2d6772234f5198662d.mp3?hdnea=exp=1779160113~acl=/api/1/1/0/d/9/0/0d9d5592d4169f2d6772234f5198662d.mp3*~data=user_id=0,application_id=42~hmac=616ac02d404d340c059691ccdac3e38a1feebfc2ba359b720ad8a7795c0e99c5', 'youtubeId' => '_ovdm2yG4JY'],
        ['id' => 16, 'title' => 'Lose Yourself', 'artist' => 'Eminem', 'album' => '8 Mile OST', 'duration' => '5:26', 'mood' => 'energetic', 'coverUrl' => '🔥', 'audioUrl' => 'https://cdnt-preview.dzcdn.net/api/1/1/2/7/a/0/27a14827ff1e82c5e40e8b6a934a8637.mp3?hdnea=exp=1779160114~acl=/api/1/1/2/7/a/0/27a14827ff1e82c5e40e8b6a934a8637.mp3*~data=user_id=0,application_id=42~hmac=d31657117b82dc3035d7dd40ce38172a3d70efed3a719e54906ae7bb4a9ee078', 'youtubeId' => 'xFYQQPAOz78'],

        // Angry
        ['id' => 17, 'title' => 'In The End', 'artist' => 'Linkin Park', 'album' => 'Hybrid Theory', 'duration' => '3:36', 'mood' => 'angry', 'coverUrl' => '💥', 'audioUrl' => 'https://cdnt-preview.dzcdn.net/api/1/1/9/b/3/0/9b3b33fa47f00eb43729de30e8027afa.mp3?hdnea=exp=1779160114~acl=/api/1/1/9/b/3/0/9b3b33fa47f00eb43729de30e8027afa.mp3*~data=user_id=0,application_id=42~hmac=8b1d129693abc116cfc3ccec0e25b234a6a2fab738190034ad51131fc01a6ad3', 'youtubeId' => 'eVTXPUF4Oz4'],
        ['id' => 18, 'title' => 'Killing In The Name', 'artist' => 'Rage Against The Machine', 'album' => 'RATM', 'duration' => '5:14', 'mood' => 'angry', 'coverUrl' => '✊', 'audioUrl' => 'https://cdnt-preview.dzcdn.net/api/1/1/0/1/0/0/010c6f527fdcc5abe6b0764fd5e6eb31.mp3?hdnea=exp=1779160115~acl=/api/1/1/0/1/0/0/010c6f527fdcc5abe6b0764fd5e6eb31.mp3*~data=user_id=0,application_id=42~hmac=decbc3948f6cccc7427f430835ff5d09ff949f9961d1a6ae855af042ba74cabd', 'youtubeId' => 'bWXazVhlyxQ'],
        ['id' => 19, 'title' => 'Chop Suey!', 'artist' => 'System of a Down', 'album' => 'Toxicity', 'duration' => '3:30', 'mood' => 'angry', 'coverUrl' => '👹', 'audioUrl' => 'https://cdnt-preview.dzcdn.net/api/1/1/d/6/e/0/d6e21047dfd33e0c1f8206940445779c.mp3?hdnea=exp=1779160116~acl=/api/1/1/d/6/e/0/d6e21047dfd33e0c1f8206940445779c.mp3*~data=user_id=0,application_id=42~hmac=8dad2020c66421fe998692f1617cd3133d974f8ac4860a5c210164d2b03eb6a3', 'youtubeId' => 'CSvFp5KCldM'],
        ['id' => 20, 'title' => 'Break Stuff', 'artist' => 'Limp Bizkit', 'album' => 'Significant Other', 'duration' => '2:46', 'mood' => 'angry', 'coverUrl' => '🔨', 'audioUrl' => 'https://cdnt-preview.dzcdn.net/api/1/1/c/4/f/0/c4f2e311d3f1c6be5c4c73f4687a4c04.mp3?hdnea=exp=1779160117~acl=/api/1/1/c/4/f/0/c4f2e311d3f1c6be5c4c73f4687a4c04.mp3*~data=user_id=0,application_id=42~hmac=641b302dac3dc6291bc1c92586c02e7c421b1d56b4706dd70cb3ff1bf5860a4b', 'youtubeId' => 'ZpUYjpKg9KY']
    ];

    private function getLogsFile()
    {
        return 'mood_logs.json';
    }

    // 1. GET /api/songs/mood/{mood}
    public function getSongsByMood($mood)
    {
        $filtered = array_values(array_filter($this->songs, function($song) use ($mood) {
            return strtolower($song['mood']) === strtolower($mood);
        }));

        return response()->json($filtered)
                         ->header('Access-Control-Allow-Origin', '*')
                         ->header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    }

    // 2. GET /api/mood-logs
    public function getMoodLogs()
    {
        if (!Storage::exists($this->getLogsFile())) {
            Storage::put($this->getLogsFile(), json_encode([]));
        }

        $logs = json_decode(Storage::get($this->getLogsFile()), true);
        
        // Urutkan dari log terbaru (descending)
        usort($logs, function($a, $b) {
            return $b['id'] - $a['id'];
        });

        return response()->json($logs)
                         ->header('Access-Control-Allow-Origin', '*')
                         ->header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    }

    // 3. POST /api/mood-logs
    public function storeMoodLog(Request $request)
    {
        $request->validate([
            'mood' => 'required|string'
        ]);

        $mood = $request->input('mood');
        
        // Pencocokan Emoji
        $emojis = [
            'happy' => '😊',
            'sad' => '😢',
            'focus' => '🧘',
            'energetic' => '⚡',
            'angry' => '🔥'
        ];
        
        $emoji = $emojis[strtolower($mood)] ?? '🎵';

        $newLog = [
            'id' => round(microtime(true) * 1000),
            'mood' => $mood,
            'emoji' => $emoji,
            'created_at' => date('H:i') . ' WIB'
        ];

        if (!Storage::exists($this->getLogsFile())) {
            Storage::put($this->getLogsFile(), json_encode([]));
        }

        $logs = json_decode(Storage::get($this->getLogsFile()), true);
        $logs[] = $newLog;

        Storage::put($this->getLogsFile(), json_encode($logs));

        return response()->json($newLog, 201)
                         ->header('Access-Control-Allow-Origin', '*')
                         ->header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    }
}
