/**
 * Music API System for Romantic Website
 * Sistema de música romántica para Sayda & Eli
 * Aplicando principios SOLID y programación orientada a objetos
 */

/**
 * Clase para manejar múltiples APIs de música
 */
class MusicAPIManager {
    constructor() {
        this.currentProvider = 'spotify';
        this.providers = {
            spotify: new SpotifyAPI(),
            youtube: new YouTubeAPI(),
            deezer: new DeezerAPI(),
            local: new LocalMusicAPI()
        };
        this.currentPlaylist = [];
        this.currentTrack = null;
        this.isPlaying = false;
        this.volume = 0.7;
        this.romanticPlaylists = this.initializeRomanticPlaylists();
    }

    initializeRomanticPlaylists() {
        return {
            romantic: [
                { title: "Perfect", artist: "Ed Sheeran", duration: "4:23", mood: "romantic" },
                { title: "All of Me", artist: "John Legend", duration: "4:29", mood: "romantic" },
                { title: "Thinking Out Loud", artist: "Ed Sheeran", duration: "4:41", mood: "romantic" },
                { title: "A Thousand Years", artist: "Christina Perri", duration: "4:45", mood: "romantic" },
                { title: "Make You Feel My Love", artist: "Adele", duration: "3:32", mood: "romantic" },
                { title: "Marry Me", artist: "Train", duration: "4:16", mood: "romantic" },
                { title: "Lucky", artist: "Jason Mraz & Colbie Caillat", duration: "3:13", mood: "romantic" },
                { title: "Better Days", artist: "OneRepublic", duration: "3:24", mood: "romantic" }
            ],
            latin: [
                { title: "Despacito", artist: "Luis Fonsi ft. Daddy Yankee", duration: "3:47", mood: "latin" },
                { title: "La Vida Es Un Carnaval", artist: "Celia Cruz", duration: "4:12", mood: "latin" },
                { title: "Bamboléo", artist: "Gipsy Kings", duration: "3:28", mood: "latin" },
                { title: "Corazón Espinado", artist: "Santana ft. Maná", duration: "4:31", mood: "latin" },
                { title: "Vivir Mi Vida", artist: "Marc Anthony", duration: "4:21", mood: "latin" }
            ],
            anniversary: [
                { title: "Can't Help Myself", artist: "Four Tops", duration: "2:57", mood: "anniversary" },
                { title: "At Last", artist: "Etta James", duration: "3:01", mood: "anniversary" },
                { title: "The Way You Look Tonight", artist: "Frank Sinatra", duration: "3:22", mood: "anniversary" },
                { title: "Fly Me to the Moon", artist: "Frank Sinatra", duration: "2:28", mood: "anniversary" }
            ]
        };
    }

    async initializeProvider(provider = 'spotify') {
        try {
            this.currentProvider = provider;
            await this.providers[provider].initialize();
            console.log(`✅ ${provider} API inicializada correctamente`);
            return true;
        } catch (error) {
            console.error(`❌ Error inicializando ${provider}:`, error);
            return false;
        }
    }

    async searchSongs(query, limit = 10) {
        try {
            const provider = this.providers[this.currentProvider];
            const results = await provider.search(query, limit);
            return results;
        } catch (error) {
            console.error('Error buscando canciones:', error);
            return [];
        }
    }

    async playTrack(trackId) {
        try {
            const provider = this.providers[this.currentProvider];
            await provider.play(trackId);
            this.isPlaying = true;
            this.currentTrack = trackId;
            this.onTrackChange(trackId);
            return true;
        } catch (error) {
            console.error('Error reproduciendo canción:', error);
            return false;
        }
    }

    async pauseTrack() {
        try {
            const provider = this.providers[this.currentProvider];
            await provider.pause();
            this.isPlaying = false;
            return true;
        } catch (error) {
            console.error('Error pausando canción:', error);
            return false;
        }
    }

    async resumeTrack() {
        try {
            const provider = this.providers[this.currentProvider];
            await provider.resume();
            this.isPlaying = true;
            return true;
        } catch (error) {
            console.error('Error reanudando canción:', error);
            return false;
        }
    }

    async setVolume(volume) {
        try {
            this.volume = Math.max(0, Math.min(1, volume));
            const provider = this.providers[this.currentProvider];
            await provider.setVolume(this.volume);
            return true;
        } catch (error) {
            console.error('Error ajustando volumen:', error);
            return false;
        }
    }

    getRomanticPlaylist(mood = 'romantic') {
        return this.romanticPlaylists[mood] || this.romanticPlaylists.romantic;
    }

    onTrackChange(trackId) {
        // Callback para cuando cambia la canción
        if (typeof window.onMusicTrackChange === 'function') {
            window.onMusicTrackChange(trackId, this.isPlaying);
        }
    }
}

/**
 * Implementación para Spotify Web API
 */
class SpotifyAPI {
    constructor() {
        this.clientId = null; // Se configurará dinámicamente
        this.accessToken = null;
        this.player = null;
        this.deviceId = null;
    }

    async initialize() {
        // Para desarrollo, usaremos Spotify Web Playback SDK
        await this.loadSpotifySDK();
        await this.authenticateUser();
    }

    async loadSpotifySDK() {
        return new Promise((resolve, reject) => {
            if (window.Spotify) {
                resolve();
                return;
            }

            const script = document.createElement('script');
            script.src = 'https://sdk.scdn.co/spotify-player.js';
            script.async = true;
            
            script.onload = () => {
                window.onSpotifyWebPlaybackSDKReady = () => {
                    resolve();
                };
            };
            
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    async authenticateUser() {
        // Implementación simplificada - en producción usar OAuth 2.0
        // Por ahora usaremos token de demo o local storage
        this.accessToken = localStorage.getItem('BQD5axbbKWSPEhCSOohv22ymvQFZuQxxAVjQ63L1WjTuv8_k0olbp0O6qAkjKT3ZphF6_GR0O38xDPMESL0DFLOFwZKUQjjqcC6EwwhA9MoNePen71Bbfi9QsQNjNLBtqCmjLYs-TSw3UbKu_z3D5eF8T46ziqgX7Da0oE5V6uSUe3HdcWPRkDTTTvk-nfCtC0SNS2K3T6uUUi4Ed4Ww5a9VnLDwvMtr3uwTVaL8ETZlI6Hrn4fkfWLvw_NNu40_pw9pDnIjOmD5Tzy2CQuMU2ahCPT6nBtGAixm3kNCiKZjt1X4T9L_XK2xhK_S4_go');
        
        if (!this.accessToken) {
            throw new Error('Token de acceso de Spotify requerido');
        }

        await this.initializePlayer();
    }

    async initializePlayer() {
        this.player = new Spotify.Player({
            name: 'Sayda & Eli Love Player',
            getOAuthToken: cb => { cb(this.accessToken); },
            volume: 0.7
        });

        this.player.addListener('ready', ({ device_id }) => {
            this.deviceId = device_id;
            console.log('🎵 Spotify player listo:', device_id);
        });

        this.player.addListener('not_ready', ({ device_id }) => {
            console.log('❌ Spotify player no está listo:', device_id);
        });

        await this.player.connect();
    }

    async search(query, limit = 10) {
        try {
            const response = await fetch(`https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=track&limit=${limit}`, {
                headers: {
                    'Authorization': `Bearer ${this.accessToken}`
                }
            });
            
            const data = await response.json();
            return data.tracks.items.map(track => ({
                id: track.id,
                title: track.name,
                artist: track.artists[0].name,
                duration: this.formatDuration(track.duration_ms),
                image: track.album.images[0]?.url,
                preview_url: track.preview_url,
                external_url: track.external_urls.spotify
            }));
        } catch (error) {
            console.error('Error en búsqueda de Spotify:', error);
            return [];
        }
    }

    async play(trackId) {
        await fetch(`https://api.spotify.com/v1/me/player/play?device_id=${this.deviceId}`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${this.accessToken}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                uris: [`spotify:track:${trackId}`]
            })
        });
    }

    async pause() {
        await this.player.pause();
    }

    async resume() {
        await this.player.resume();
    }

    async setVolume(volume) {
        await this.player.setVolume(volume);
    }

    formatDuration(ms) {
        const minutes = Math.floor(ms / 60000);
        const seconds = ((ms % 60000) / 1000).toFixed(0);
        return minutes + ":" + (seconds < 10 ? '0' : '') + seconds;
    }
}

/**
 * Implementación para YouTube API
 */
class YouTubeAPI {
    constructor() {
        this.apiKey = null; // Se configurará dinámicamente
        this.player = null;
        this.currentVideoId = null;
    }

    async initialize() {
        await this.loadYouTubeAPI();
        this.initializePlayer();
    }

    async loadYouTubeAPI() {
        return new Promise((resolve, reject) => {
            if (window.YT) {
                resolve();
                return;
            }

            const script = document.createElement('script');
            script.src = 'https://www.youtube.com/iframe_api';
            script.async = true;
            
            window.onYouTubeIframeAPIReady = () => {
                resolve();
            };
            
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    initializePlayer() {
        // Crear contenedor para el player si no existe
        let playerContainer = document.getElementById('youtube-player');
        if (!playerContainer) {
            playerContainer = document.createElement('div');
            playerContainer.id = 'youtube-player';
            playerContainer.style.display = 'none';
            document.body.appendChild(playerContainer);
        }

        this.player = new YT.Player('youtube-player', {
            height: '0',
            width: '0',
            playerVars: {
                'playsinline': 1,
                'controls': 0,
                'disablekb': 1,
                'fs': 0,
                'modestbranding': 1
            },
            events: {
                'onReady': () => {
                    console.log('🎵 YouTube player listo');
                },
                'onStateChange': (event) => {
                    this.onPlayerStateChange(event);
                }
            }
        });
    }

    async search(query, limit = 10) {
        try {
            // Para búsqueda romántica, añadimos palabras clave
            const romanticQuery = `${query} romantic love songs`;
            
            // Simulación de resultados - en producción usar YouTube Data API
            const mockResults = [
                { id: 'JGwWNGJdvx8', title: 'Perfect - Ed Sheeran', artist: 'Ed Sheeran', duration: '4:23' },
                { id: 'k2qgadSvNyU', title: 'All of Me - John Legend', artist: 'John Legend', duration: '4:29' },
                { id: 'lp-EO5I60KA', title: 'Thinking Out Loud - Ed Sheeran', artist: 'Ed Sheeran', duration: '4:41' }
            ];

            return mockResults.slice(0, limit);
        } catch (error) {
            console.error('Error en búsqueda de YouTube:', error);
            return [];
        }
    }

    async play(videoId) {
        this.currentVideoId = videoId;
        this.player.loadVideoById(videoId);
        this.player.playVideo();
    }

    async pause() {
        this.player.pauseVideo();
    }

    async resume() {
        this.player.playVideo();
    }

    async setVolume(volume) {
        this.player.setVolume(volume * 100);
    }

    onPlayerStateChange(event) {
        // Manejar cambios de estado del reproductor
        if (event.data === YT.PlayerState.PLAYING) {
            console.log('▶️ Reproduciendo en YouTube');
        } else if (event.data === YT.PlayerState.PAUSED) {
            console.log('⏸️ Pausado en YouTube');
        }
    }
}

/**
 * Implementación para Deezer API
 */
class DeezerAPI {
    constructor() {
        this.appId = null;
        this.player = null;
    }

    async initialize() {
        await this.loadDeezerSDK();
    }

    async loadDeezerSDK() {
        return new Promise((resolve, reject) => {
            if (window.DZ) {
                resolve();
                return;
            }

            const script = document.createElement('script');
            script.src = 'https://e-cdn-files.dzcdn.net/js/dz.js';
            script.async = true;
            
            script.onload = () => {
                DZ.init({
                    appId: this.appId || 'demo',
                    channelUrl: window.location.origin + '/channel.html'
                });
                resolve();
            };
            
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    async search(query, limit = 10) {
        return new Promise((resolve, reject) => {
            DZ.api('/search?q=' + encodeURIComponent(query) + '&limit=' + limit, (response) => {
                if (response.data) {
                    const tracks = response.data.map(track => ({
                        id: track.id,
                        title: track.title,
                        artist: track.artist.name,
                        duration: this.formatDuration(track.duration),
                        image: track.album.cover_medium,
                        preview: track.preview
                    }));
                    resolve(tracks);
                } else {
                    reject(new Error('No se encontraron resultados'));
                }
            });
        });
    }

    async play(trackId) {
        DZ.player.playTracks([trackId]);
    }

    async pause() {
        DZ.player.pause();
    }

    async resume() {
        DZ.player.play();
    }

    async setVolume(volume) {
        DZ.player.setVolume(volume * 100);
    }

    formatDuration(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return minutes + ":" + (remainingSeconds < 10 ? '0' : '') + remainingSeconds;
    }
}

/**
 * Implementación para música local (Audio API)
 */
class LocalMusicAPI {
    constructor() {
        this.audio = new Audio();
        this.currentTrack = null;
        this.localTracks = this.initializeLocalTracks();
    }

    initializeLocalTracks() {
        // Pistas románticas embebidas o locales
        return [
            {
                id: 'local_1',
                title: 'Romantic Piano',
                artist: 'Ambient Love',
                duration: '3:45',
                url: './assets/music/romantic_piano.mp3',
                mood: 'romantic'
            },
            {
                id: 'local_2',
                title: 'Guitar Serenade',
                artist: 'Love Strings',
                duration: '4:12',
                url: './assets/music/guitar_serenade.mp3',
                mood: 'romantic'
            }
        ];
    }

    async initialize() {
        this.setupAudioEvents();
        console.log('🎵 Local Music API inicializada');
    }

    setupAudioEvents() {
        this.audio.addEventListener('ended', () => {
            console.log('🎵 Canción terminada');
            // Auto-reproducir siguiente canción
        });

        this.audio.addEventListener('error', (e) => {
            console.error('❌ Error reproduciendo audio local:', e);
        });
    }

    async search(query, limit = 10) {
        // Filtrar pistas locales por query
        const filtered = this.localTracks.filter(track => 
            track.title.toLowerCase().includes(query.toLowerCase()) ||
            track.artist.toLowerCase().includes(query.toLowerCase())
        );
        
        return filtered.slice(0, limit);
    }

    async play(trackId) {
        const track = this.localTracks.find(t => t.id === trackId);
        if (track) {
            this.audio.src = track.url;
            this.audio.volume = 0.7;
            await this.audio.play();
            this.currentTrack = track;
        }
    }

    async pause() {
        this.audio.pause();
    }

    async resume() {
        await this.audio.play();
    }

    async setVolume(volume) {
        this.audio.volume = volume;
    }
}

/**
 * Clase para manejar estados de ánimo y recomendaciones
 */
class MoodBasedMusicRecommender {
    constructor(musicAPI) {
        this.musicAPI = musicAPI;
        this.moodPlaylists = {
            romantic: ['perfect ed sheeran', 'all of me john legend', 'thinking out loud'],
            anniversary: ['marry me train', 'a thousand years christina perri'],
            celebration: ['happy pharrell williams', 'celebration kool gang'],
            relaxing: ['weightless marconi union', 'clair de lune debussy'],
            latin: ['despacito luis fonsi', 'bamboleo gipsy kings']
        };
    }

    async getRecommendations(mood, specialDate = null) {
        let playlist = [];
        
        if (specialDate) {
            mood = this.getMoodForSpecialDate(specialDate);
        }

        const queries = this.moodPlaylists[mood] || this.moodPlaylists.romantic;
        
        for (const query of queries) {
            const results = await this.musicAPI.searchSongs(query, 2);
            playlist.push(...results);
        }

        return playlist;
    }

    getMoodForSpecialDate(date) {
        if (date.includes('anniversary')) return 'anniversary';
        if (date.includes('valentine')) return 'romantic';
        if (date.includes('birthday')) return 'celebration';
        return 'romantic';
    }
}

// Exportar clases para uso global
window.MusicSystem = {
    MusicAPIManager,
    SpotifyAPI,
    YouTubeAPI,
    DeezerAPI,
    LocalMusicAPI,
    MoodBasedMusicRecommender
};

console.log('🎵 Sistema de música romántica cargado para Sayda & Eli 💕');