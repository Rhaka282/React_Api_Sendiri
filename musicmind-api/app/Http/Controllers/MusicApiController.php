<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class MusicApiController extends Controller
{
    // Database Lagu Berdasarkan Kategori Mood
    private $songs = [
        // Happy
        ['id' => 1, 'title' => 'Happy', 'artist' => 'Pharrell Williams', 'album' => 'G I R L', 'duration' => '3:53', 'mood' => 'happy', 'coverUrl' => '☀️', 'audioUrl' => 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4c/ba/89/4cba89f1-1a8a-3f33-b3ac-d88bcad8b996/mzaf_17135561476274403451.plus.aac.p.m4a', 'youtubeId' => 'y6Sxv-sUYtM'],
        ['id' => 2, 'title' => "Can't Stop the Feeling!", 'artist' => 'Justin Timberlake', 'album' => 'Trolls OST', 'duration' => '3:56', 'mood' => 'happy', 'coverUrl' => '🕺', 'audioUrl' => 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/86/41/2d/86412d20-2f4d-39fc-221b-3f643d7c99c6/mzaf_9909715182585785919.plus.aac.p.m4a', 'youtubeId' => 'ru0K8uYEZWw'],
        ['id' => 3, 'title' => 'Uptown Funk', 'artist' => 'Mark Ronson', 'album' => 'Uptown Special', 'duration' => '4:30', 'mood' => 'happy', 'coverUrl' => '🎷', 'audioUrl' => 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/62/e1/98/62e19826-cd13-6eff-390e-dbca502bb7b5/mzaf_8006535252627949661.plus.aac.p.m4a', 'youtubeId' => 'OPf0YbXqDm0'],
        ['id' => 4, 'title' => 'Good Vibrations', 'artist' => 'The Beach Boys', 'album' => 'Smiley Smile', 'duration' => '3:35', 'mood' => 'happy', 'coverUrl' => '🌊', 'audioUrl' => 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/19/81/d4/1981d49b-0843-2b4c-7ead-752489a1b401/mzaf_16571628849823631950.plus.aac.p.m4a', 'youtubeId' => 'Eab_beh07HU'],

        // Sad
        ['id' => 5, 'title' => 'Someone Like You', 'artist' => 'Adele', 'album' => '21', 'duration' => '4:45', 'mood' => 'sad', 'coverUrl' => '💔', 'audioUrl' => 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/ef/18/7b/ef187b7d-f487-e935-4ca1-af5748313710/mzaf_8455263230305249048.plus.aac.p.m4a', 'youtubeId' => 'hLQl3WQQoQ0'],
        ['id' => 6, 'title' => 'Fix You', 'artist' => 'Coldplay', 'album' => 'X&Y', 'duration' => '4:55', 'mood' => 'sad', 'coverUrl' => '🕯️', 'audioUrl' => 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e5/42/e3/e542e340-a45c-695e-e0b8-6155e222ebc0/mzaf_14955746616030397665.plus.aac.p.m4a', 'youtubeId' => 'k4V3Mo61fJM'],
        ['id' => 7, 'title' => 'Stay With Me', 'artist' => 'Sam Smith', 'album' => 'In the Lonely Hour', 'duration' => '2:52', 'mood' => 'sad', 'coverUrl' => '🌧️', 'audioUrl' => 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d8/90/ef/d890ef3d-95b8-2224-5ff2-4ed56a359449/mzaf_8285804271834164275.plus.aac.p.m4a', 'youtubeId' => 'pB-5XG-Db5k'],
        ['id' => 8, 'title' => 'All I Want', 'artist' => 'Kodaline', 'album' => 'In a Perfect World', 'duration' => '5:05', 'mood' => 'sad', 'coverUrl' => '🍂', 'audioUrl' => 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/00/c2/06/00c20655-c94f-f7ed-de19-f313cef3166e/mzaf_120273781732794019.plus.aac.p.m4a', 'youtubeId' => 'mtf7hC17IBM'],

        // Focus
        ['id' => 9, 'title' => 'Weightless', 'artist' => 'Marconi Union', 'album' => 'Ambient 1', 'duration' => '8:00', 'mood' => 'focus', 'coverUrl' => '🧘', 'audioUrl' => 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/95/84/05/95840512-b41d-68e4-e7ff-c8987c9bcceb/mzaf_8934420937865408216.plus.aac.p.m4a', 'youtubeId' => 'UfcAVejsrU4'],
        ['id' => 10, 'title' => 'Clair de Lune', 'artist' => 'Debussy', 'album' => 'Suite Bergamasque', 'duration' => '5:05', 'mood' => 'focus', 'coverUrl' => '🌙', 'audioUrl' => 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/c3/68/35/c36835b6-9cb3-a20a-088b-6c7d39e39636/mzaf_484141242926915999.plus.aac.p.m4a', 'youtubeId' => 'fZrm9h3JRGs'],
        ['id' => 11, 'title' => 'Lofi Study Session', 'artist' => 'Lofi Girl', 'album' => 'Chilled Cow Beats', 'duration' => '10:00', 'mood' => 'focus', 'coverUrl' => '📚', 'audioUrl' => 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/a2/48/a1/a248a11e-cf62-3cb2-3f27-95c78453d015/mzaf_15531950173881686230.plus.aac.p.m4a', 'youtubeId' => 'jfKfPfyJRdk'],
        ['id' => 12, 'title' => 'Gymnopédie No. 1', 'artist' => 'Erik Satie', 'album' => 'Gymnopédies', 'duration' => '3:07', 'mood' => 'focus', 'coverUrl' => '🎹', 'audioUrl' => 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/fe/6e/cb/fe6ecb1e-22f2-423b-f4c4-9a13877977fb/mzaf_10663462282757651821.plus.aac.p.m4a', 'youtubeId' => 'S-Xm7s9e9QI'],

        // Energetic
        ['id' => 13, 'title' => 'Wake Me Up', 'artist' => 'Avicii', 'album' => 'True', 'duration' => '4:09', 'mood' => 'energetic', 'coverUrl' => '⚡', 'audioUrl' => 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/68/1e/60/681e601f-e1f2-4ebb-37de-adf00bdf57b6/mzaf_8266263075137964740.plus.aac.p.m4a', 'youtubeId' => 'IcrbM1l_BoI'],
        ['id' => 14, 'title' => "Don't Stop Me Now", 'artist' => 'Queen', 'album' => 'Jazz', 'duration' => '3:29', 'mood' => 'energetic', 'coverUrl' => '🚀', 'audioUrl' => 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6a/ec/92/6aec920f-5a05-d93b-ceaa-7de19cdbae88/mzaf_6658285650704260274.plus.aac.p.m4a', 'youtubeId' => 'HgzGwKwLmgM'],
        ['id' => 15, 'title' => 'Levels', 'artist' => 'Avicii', 'album' => 'Levels EP', 'duration' => '3:20', 'mood' => 'energetic', 'coverUrl' => '🔊', 'audioUrl' => 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ed/6e/bd/ed6ebdf2-0a97-5dae-7fc6-583de355dca1/mzaf_10095989580213298663.plus.aac.p.m4a', 'youtubeId' => '_ovdm2yG4JY'],
        ['id' => 16, 'title' => 'Lose Yourself', 'artist' => 'Eminem', 'album' => '8 Mile OST', 'duration' => '5:26', 'mood' => 'energetic', 'coverUrl' => '🔥', 'audioUrl' => 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/62/0a/a5/620aa56f-189e-708a-80f0-cebdada3872e/mzaf_7131619873177773332.plus.aac.p.m4a', 'youtubeId' => 'xFYQQPAOz78'],

        // Angry
        ['id' => 17, 'title' => 'In The End', 'artist' => 'Linkin Park', 'album' => 'Hybrid Theory', 'duration' => '3:36', 'mood' => 'angry', 'coverUrl' => '💥', 'audioUrl' => 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/3f/cb/c7/3fcbc7cc-0606-7f6e-7fc3-793318cfd1ed/mzaf_16081918663584534594.plus.aac.p.m4a', 'youtubeId' => 'eVTXPUF4Oz4'],
        ['id' => 18, 'title' => 'Killing In The Name', 'artist' => 'Rage Against The Machine', 'album' => 'RATM', 'duration' => '5:14', 'mood' => 'angry', 'coverUrl' => '✊', 'audioUrl' => 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/52/f5/e6/52f5e648-d504-d6d8-a3f4-a2f40db68326/mzaf_8855636367189570390.plus.aac.p.m4a', 'youtubeId' => 'bWXazVhlyxQ'],
        ['id' => 19, 'title' => 'Chop Suey!', 'artist' => 'System of a Down', 'album' => 'Toxicity', 'duration' => '3:30', 'mood' => 'angry', 'coverUrl' => '👹', 'audioUrl' => 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/f4/a1/c2/f4a1c207-6d73-e3bd-8fcb-bd6c5037021a/mzaf_16212608709217830172.plus.aac.p.m4a', 'youtubeId' => 'CSvFp5KCldM'],
        ['id' => 20, 'title' => 'Break Stuff', 'artist' => 'Limp Bizkit', 'album' => 'Significant Other', 'duration' => '2:46', 'mood' => 'angry', 'coverUrl' => '🔨', 'audioUrl' => 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/d9/4b/89/d94b896e-c27c-80eb-0518-3d5334683c6f/mzaf_6435698375876213109.plus.aac.p.m4a', 'youtubeId' => 'ZpUYjpKg9KY']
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
