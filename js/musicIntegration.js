/**
 * Music Integration System
 * Integración del sistema de música con la página romántica
 * Para Sayda & Eli - Amor Eterno
 */

/**
 * Clase para integrar música con la página romántica
 */
class RomanticMusicIntegration {
    constructor(romanticApp) {
        this.romanticApp = romanticApp;
        this.musicAPI = null;
        this.musicRecommender = null;
        this.musicUI = null;
        this.currentMood = 'romantic';
        this.autoPlayEnabled = false;
        this.init();
    }

    async init() {
        try {
            // Inicializar sistema de música
            this.musicAPI = new MusicSystem.MusicAPIManager();
            this.musicRecommender = new MusicSystem.MoodBasedMusicRecommender(this.musicAPI);
            
            // Crear interfaz de música
            this.createMusicUI();
            
            // Intentar inicializar provider de música
            await this.initializeMusicProvider();
            
            // Configurar eventos
            this.setupMusicEvents();
            
            // Cargar playlist inicial
            await this.loadRomanticPlaylist();
            
            console.log('🎵 Sistema de música integrado exitosamente');
        } catch (error) {
            console.error('❌ Error inicializando música:', error);
            this.handleMusicError(error);
        }
    }

    async initializeMusicProvider() {
        // Intentar diferentes providers en orden de preferencia
        const providers = ['local', 'youtube', 'spotify', 'deezer'];
        
        for (const provider of providers) {
            try {
                const success = await this.musicAPI.initializeProvider(provider);
                if (success) {
                    console.log(`✅ Usando ${provider} como proveedor de música`);
                    this.updateMusicProviderUI(provider);
                    return;
                }
            } catch (error) {
                console.warn(`⚠️ ${provider} no disponible:`, error.message);
            }
        }
        
        throw new Error('No se pudo inicializar ningún proveedor de música');
    }

    createMusicUI() {
        // Crear contenedor principal de música
        const musicContainer = document.createElement('div');
        musicContainer.id = 'music-container';
        musicContainer.className = 'music-container';
        
        musicContainer.innerHTML = `
            <div class="music-player">
                <div class="music-header">
                    <h3><i class="fas fa-music"></i> Música para Nuestro Amor</h3>
                    <div class="music-controls-header">
                        <button id="music-toggle" class="music-btn" title="Activar/Desactivar música">
                            <i class="fas fa-volume-up"></i>
                        </button>
                        <button id="music-mood" class="music-btn" title="Cambiar ambiente">
                            <i class="fas fa-heart"></i>
                        </button>
                        <button id="music-provider" class="music-btn" title="Cambiar proveedor">
                            <i class="fas fa-cog"></i>
                        </button>
                    </div>
                </div>
                
                <div class="current-track" id="current-track">
                    <div class="track-info">
                        <div class="track-title">Selecciona una canción romántica</div>
                        <div class="track-artist">Sayda & Eli</div>
                    </div>
                    <div class="track-image">
                        <i class="fas fa-heart"></i>
                    </div>
                </div>
                
                <div class="music-controls">
                    <button id="prev-track" class="control-btn" title="Anterior">
                        <i class="fas fa-step-backward"></i>
                    </button>
                    <button id="play-pause" class="control-btn main-control" title="Reproducir/Pausar">
                        <i class="fas fa-play"></i>
                    </button>
                    <button id="next-track" class="control-btn" title="Siguiente">
                        <i class="fas fa-step-forward"></i>
                    </button>
                </div>
                
                <div class="music-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" id="progress-fill"></div>
                    </div>
                    <div class="time-display">
                        <span id="current-time">0:00</span>
                        <span id="total-time">0:00</span>
                    </div>
                </div>
                
                <div class="volume-control">
                    <i class="fas fa-volume-down"></i>
                    <input type="range" id="volume-slider" min="0" max="100" value="70" class="volume-slider">
                    <i class="fas fa-volume-up"></i>
                </div>
                
                <div class="playlist-container" id="playlist-container">
                    <div class="playlist-header">
                        <h4>Lista Romántica</h4>
                        <span class="playlist-count" id="playlist-count">0 canciones</span>
                    </div>
                    <div class="playlist" id="playlist">
                        <!-- Las canciones se cargarán dinámicamente -->
                    </div>
                </div>
            </div>
            
            <!-- Modal de configuración de música -->
            <div class="music-modal" id="music-modal">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>Configuración de Música</h3>
                        <button class="modal-close" id="modal-close">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="modal-body">
                        <div class="config-section">
                            <h4>Proveedor de Música</h4>
                            <div class="provider-options">
                                <label class="provider-option">
                                    <input type="radio" name="provider" value="local" checked>
                                    <span>Local (Recomendado)</span>
                                </label>
                                <label class="provider-option">
                                    <input type="radio" name="provider" value="youtube">
                                    <span>YouTube</span>
                                </label>
                                <label class="provider-option">
                                    <input type="radio" name="provider" value="spotify">
                                    <span>Spotify (Requiere Premium)</span>
                                </label>
                            </div>
                        </div>
                        
                        <div class="config-section">
                            <h4>Ambiente Musical</h4>
                            <div class="mood-options">
                                <button class="mood-btn active" data-mood="romantic">
                                    <i class="fas fa-heart"></i> Romántico
                                </button>
                                <button class="mood-btn" data-mood="anniversary">
                                    <i class="fas fa-birthday-cake"></i> Aniversario
                                </button>
                                <button class="mood-btn" data-mood="latin">
                                    <i class="fas fa-music"></i> Latino
                                </button>
                                <button class="mood-btn" data-mood="relaxing">
                                    <i class="fas fa-leaf"></i> Relajante
                                </button>
                            </div>
                        </div>
                        
                        <div class="config-section">
                            <h4>Configuraciones</h4>
                            <label class="config-toggle">
                                <input type="checkbox" id="auto-play-toggle">
                                <span>Reproducción automática en fechas especiales</span>
                            </label>
                            <label class="config-toggle">
                                <input type="checkbox" id="mood-sync-toggle" checked>
                                <span>Sincronizar con ambiente de la página</span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Insertar antes del footer
        const footer = document.querySelector('.footer');
        if (footer) {
            footer.parentNode.insertBefore(musicContainer, footer);
        } else {
            document.body.appendChild(musicContainer);
        }
        
        // Aplicar estilos
        this.addMusicStyles();
        
        // Configurar elementos de la UI
        this.musicUI = {
            container: musicContainer,
            playPauseBtn: document.getElementById('play-pause'),
            prevBtn: document.getElementById('prev-track'),
            nextBtn: document.getElementById('next-track'),
            volumeSlider: document.getElementById('volume-slider'),
            progressFill: document.getElementById('progress-fill'),
            currentTime: document.getElementById('current-time'),
            totalTime: document.getElementById('total-time'),
            playlist: document.getElementById('playlist'),
            playlistCount: document.getElementById('playlist-count'),
            currentTrack: document.getElementById('current-track'),
            musicToggle: document.getElementById('music-toggle'),
            musicMood: document.getElementById('music-mood'),
            musicProvider: document.getElementById('music-provider'),
            modal: document.getElementById('music-modal'),
            modalClose: document.getElementById('modal-close')
        };
    }

    addMusicStyles() {
        const styles = `
            .music-container {
                background: rgba(26, 26, 46, 0.9);
                border: 1px solid rgba(255, 182, 193, 0.3);
                border-radius: 20px;
                padding: 2rem;
                margin: 3rem auto;
                max-width: 800px;
                backdrop-filter: blur(15px);
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
                position: relative;
                z-index: 100;
            }

            .music-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 2rem;
                padding-bottom: 1rem;
                border-bottom: 1px solid rgba(255, 182, 193, 0.2);
            }

            .music-header h3 {
                color: var(--secondary-color);
                font-family: 'Dancing Script', cursive;
                font-size: 1.8rem;
                margin: 0;
            }

            .music-controls-header {
                display: flex;
                gap: 0.5rem;
            }

            .music-btn {
                background: rgba(255, 107, 139, 0.2);
                border: 1px solid rgba(255, 182, 193, 0.3);
                border-radius: 50%;
                width: 40px;
                height: 40px;
                color: var(--primary-color);
                cursor: pointer;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .music-btn:hover {
                background: rgba(255, 107, 139, 0.4);
                transform: scale(1.1);
            }

            .current-track {
                display: flex;
                align-items: center;
                gap: 1rem;
                padding: 1.5rem;
                background: rgba(255, 107, 139, 0.1);
                border-radius: 15px;
                margin-bottom: 2rem;
                border: 1px solid rgba(255, 182, 193, 0.2);
            }

            .track-info {
                flex: 1;
            }

            .track-title {
                font-size: 1.2rem;
                font-weight: 600;
                color: var(--text-light);
                margin-bottom: 0.5rem;
            }

            .track-artist {
                color: var(--text-secondary);
                font-size: 1rem;
            }

            .track-image {
                width: 60px;
                height: 60px;
                background: linear-gradient(45deg, var(--primary-color), var(--accent-color));
                border-radius: 10px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 1.5rem;
                color: white;
            }

            .music-controls {
                display: flex;
                justify-content: center;
                align-items: center;
                gap: 1rem;
                margin-bottom: 2rem;
            }

            .control-btn {
                background: rgba(255, 107, 139, 0.2);
                border: 1px solid rgba(255, 182, 193, 0.3);
                border-radius: 50%;
                width: 50px;
                height: 50px;
                color: var(--primary-color);
                cursor: pointer;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 1.2rem;
            }

            .main-control {
                width: 60px;
                height: 60px;
                background: linear-gradient(45deg, var(--primary-color), var(--accent-color));
                color: white;
                font-size: 1.5rem;
            }

            .control-btn:hover {
                transform: scale(1.1);
                box-shadow: 0 5px 15px rgba(255, 107, 139, 0.4);
            }

            .music-progress {
                margin-bottom: 1.5rem;
            }

            .progress-bar {
                width: 100%;
                height: 6px;
                background: rgba(255, 182, 193, 0.2);
                border-radius: 3px;
                margin-bottom: 0.5rem;
                cursor: pointer;
                position: relative;
            }

            .progress-fill {
                height: 100%;
                background: linear-gradient(45deg, var(--primary-color), var(--accent-color));
                border-radius: 3px;
                width: 0%;
                transition: width 0.2s ease;
            }

            .time-display {
                display: flex;
                justify-content: space-between;
                font-size: 0.9rem;
                color: var(--text-secondary);
            }

            .volume-control {
                display: flex;
                align-items: center;
                gap: 1rem;
                margin-bottom: 2rem;
                color: var(--text-secondary);
            }

            .volume-slider {
                flex: 1;
                height: 4px;
                background: rgba(255, 182, 193, 0.2);
                border-radius: 2px;
                outline: none;
                cursor: pointer;
            }

            .volume-slider::-webkit-slider-thumb {
                appearance: none;
                width: 16px;
                height: 16px;
                background: var(--primary-color);
                border-radius: 50%;
                cursor: pointer;
            }

            .playlist-container {
                border-top: 1px solid rgba(255, 182, 193, 0.2);
                padding-top: 1.5rem;
            }

            .playlist-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 1rem;
            }

            .playlist-header h4 {
                color: var(--secondary-color);
                font-family: 'Dancing Script', cursive;
                font-size: 1.5rem;
                margin: 0;
            }

            .playlist-count {
                color: var(--text-secondary);
                font-size: 0.9rem;
            }

            .playlist {
                max-height: 300px;
                overflow-y: auto;
            }

            .playlist-item {
                display: flex;
                align-items: center;
                gap: 1rem;
                padding: 1rem;
                border-radius: 10px;
                cursor: pointer;
                transition: all 0.3s ease;
                border: 1px solid transparent;
            }

            .playlist-item:hover {
                background: rgba(255, 107, 139, 0.1);
                border-color: rgba(255, 182, 193, 0.3);
            }

            .playlist-item.active {
                background: rgba(255, 107, 139, 0.2);
                border-color: var(--primary-color);
            }

            .playlist-item-info {
                flex: 1;
            }

            .playlist-item-title {
                font-weight: 600;
                color: var(--text-light);
                margin-bottom: 0.3rem;
            }

            .playlist-item-artist {
                color: var(--text-secondary);
                font-size: 0.9rem;
            }

            .playlist-item-duration {
                color: var(--text-secondary);
                font-size: 0.9rem;
            }

            .music-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(26, 26, 46, 0.95);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 1000;
                opacity: 0;
                pointer-events: none;
                transition: opacity 0.3s ease;
                backdrop-filter: blur(5px);
            }

            .music-modal.active {
                opacity: 1;
                pointer-events: all;
            }

            .modal-content {
                background: var(--glass-bg);
                padding: 2rem;
                border-radius: 20px;
                max-width: 500px;
                width: 90%;
                border: 1px solid var(--border-color);
                backdrop-filter: blur(15px);
            }

            .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 2rem;
                padding-bottom: 1rem;
                border-bottom: 1px solid rgba(255, 182, 193, 0.2);
            }

            .modal-header h3 {
                color: var(--secondary-color);
                font-family: 'Dancing Script', cursive;
                font-size: 1.8rem;
                margin: 0;
            }

            .modal-close {
                background: none;
                border: none;
                color: var(--primary-color);
                font-size: 1.5rem;
                cursor: pointer;
                transition: all 0.3s ease;
            }

            .modal-close:hover {
                transform: scale(1.2);
                color: var(--accent-color);
            }

            .config-section {
                margin-bottom: 2rem;
            }

            .config-section h4 {
                color: var(--text-light);
                margin-bottom: 1rem;
                font-size: 1.2rem;
            }

            .provider-options {
                display: flex;
                flex-direction: column;
                gap: 0.8rem;
            }

            .provider-option {
                display: flex;
                align-items: center;
                gap: 0.8rem;
                cursor: pointer;
                color: var(--text-secondary);
                transition: color 0.3s ease;
            }

            .provider-option:hover {
                color: var(--text-light);
            }

            .provider-option input[type="radio"] {
                accent-color: var(--primary-color);
            }

            .mood-options {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 1rem;
            }

            .mood-btn {
                padding: 1rem;
                background: rgba(255, 107, 139, 0.1);
                border: 1px solid rgba(255, 182, 193, 0.3);
                border-radius: 10px;
                color: var(--text-secondary);
                cursor: pointer;
                transition: all 0.3s ease;
                text-align: center;
            }

            .mood-btn:hover, .mood-btn.active {
                background: rgba(255, 107, 139, 0.3);
                color: var(--text-light);
                border-color: var(--primary-color);
            }

            .config-toggle {
                display: flex;
                align-items: center;
                gap: 0.8rem;
                margin-bottom: 1rem;
                cursor: pointer;
                color: var(--text-secondary);
            }

            .config-toggle input[type="checkbox"] {
                accent-color: var(--primary-color);
            }

            /* Responsive */
            @media (max-width: 768px) {
                .music-container {
                    padding: 1.5rem;
                    margin: 2rem auto;
                }

                .music-controls {
                    gap: 0.8rem;
                }

                .control-btn {
                    width: 45px;
                    height: 45px;
                }

                .main-control {
                    width: 55px;
                    height: 55px;
                }

                .mood-options {
                    grid-template-columns: 1fr;
                }

                .current-track {
                    flex-direction: column;
                    text-align: center;
                    gap: 1rem;
                }
            }
        `;

        const styleSheet = document.createElement('style');
        styleSheet.textContent = styles;
        document.head.appendChild(styleSheet);
    }

    setupMusicEvents() {
        // Eventos de controles principales
        this.musicUI.playPauseBtn.addEventListener('click', () => this.togglePlayPause());
        this.musicUI.prevBtn.addEventListener('click', () => this.previousTrack());
        this.musicUI.nextBtn.addEventListener('click', () => this.nextTrack());
        
        // Control de volumen
        this.musicUI.volumeSlider.addEventListener('input', (e) => {
            this.setVolume(e.target.value / 100);
        });
        
        // Eventos de configuración
        this.musicUI.musicToggle.addEventListener('click', () => this.toggleMusicContainer());
        this.musicUI.musicMood.addEventListener('click', () => this.changeMood());
        this.musicUI.musicProvider.addEventListener('click', () => this.showConfigModal());
        
        // Modal events
        this.musicUI.modalClose.addEventListener('click', () => this.hideConfigModal());
        this.musicUI.modal.addEventListener('click', (e) => {
            if (e.target === this.musicUI.modal) this.hideConfigModal();
        });
        
        // Eventos de configuración del modal
        this.setupModalEvents();
        
        // Integración con eventos de la página romántica
        this.setupRomanticPageIntegration();
    }

    setupModalEvents() {
        // Provider selection
        const providerInputs = document.querySelectorAll('input[name="provider"]');
        providerInputs.forEach(input => {
            input.addEventListener('change', async (e) => {
                if (e.target.checked) {
                    await this.changeProvider(e.target.value);
                }
            });
        });
        
        // Mood buttons
        const moodBtns = document.querySelectorAll('.mood-btn');
        moodBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                moodBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.changeMoodTo(btn.dataset.mood);
            });
        });
        
        // Config toggles
        const autoPlayToggle = document.getElementById('auto-play-toggle');
        const moodSyncToggle = document.getElementById('mood-sync-toggle');
        
        autoPlayToggle.addEventListener('change', (e) => {
            this.autoPlayEnabled = e.target.checked;
            localStorage.setItem('music_auto_play', this.autoPlayEnabled);
        });
        
        moodSyncToggle.addEventListener('change', (e) => {
            const moodSync = e.target.checked;
            localStorage.setItem('music_mood_sync', moodSync);
            if (moodSync) {
                this.syncWithPageMood();
            }
        });
    }

    setupRomanticPageIntegration() {
        // Escuchar eventos de la página romántica
        window.onMusicTrackChange = (trackId, isPlaying) => {
            this.updateCurrentTrackUI(trackId, isPlaying);
        };
        
        // Sincronizar con fechas especiales
        if (this.romanticApp && this.romanticApp.specialDatesManager) {
            this.syncWithSpecialDates();
        }
        
        // Auto-play en aniversarios
        this.checkAutoPlayConditions();
    }

    async loadRomanticPlaylist() {
        try {
            const romanticTracks = this.musicAPI.getRomanticPlaylist(this.currentMood);
            await this.displayPlaylist(romanticTracks);
            
            // Cargar canciones adicionales si hay conexión
            if (this.musicAPI.currentProvider !== 'local') {
                const additionalTracks = await this.musicRecommender.getRecommendations(this.currentMood);
                await this.displayPlaylist([...romanticTracks, ...additionalTracks]);
            }
        } catch (error) {
            console.error('Error cargando playlist:', error);
            this.showMusicError('Error cargando la playlist romántica');
        }
    }

    async displayPlaylist(tracks) {
        const playlist = this.musicUI.playlist;
        const playlistCount = this.musicUI.playlistCount;
        
        playlist.innerHTML = '';
        playlistCount.textContent = `${tracks.length} canciones`;
        
        tracks.forEach((track, index) => {
            const playlistItem = document.createElement('div');
            playlistItem.className = 'playlist-item';
            playlistItem.dataset.trackId = track.id || `track_${index}`;
            
            playlistItem.innerHTML = `
                <div class="playlist-item-info">
                    <div class="playlist-item-title">${track.title}</div>
                    <div class="playlist-item-artist">${track.artist}</div>
                </div>
                <div class="playlist-item-duration">${track.duration}</div>
            `;
            
            playlistItem.addEventListener('click', () => {
                this.playTrack(track, index);
            });
            
            playlist.appendChild(playlistItem);
        });
    }

    async playTrack(track, index) {
        try {
            // Actualizar UI
            this.updateActivePlaylistItem(index);
            this.updateCurrentTrackInfo(track);
            
            // Reproducir en el API
            const success = await this.musicAPI.playTrack(track.id || `track_${index}`);
            
            if (success) {
                this.updatePlayPauseButton(true);
                this.createMusicVisualEffects();
            } else {
                this.showMusicError('No se pudo reproducir la canción');
            }
        } catch (error) {
            console.error('Error reproduciendo track:', error);
            this.showMusicError('Error en la reproducción');
        }
    }

    async togglePlayPause() {
        try {
            if (this.musicAPI.isPlaying) {
                await this.musicAPI.pauseTrack();
                this.updatePlayPauseButton(false);
            } else {
                await this.musicAPI.resumeTrack();
                this.updatePlayPauseButton(true);
                this.createMusicVisualEffects();
            }
        } catch (error) {
            console.error('Error en play/pause:', error);
        }
    }

    async previousTrack() {
        const currentIndex = this.getCurrentTrackIndex();
        const playlist = document.querySelectorAll('.playlist-item');
        const prevIndex = currentIndex > 0 ? currentIndex - 1 : playlist.length - 1;
        
        if (playlist[prevIndex]) {
            playlist[prevIndex].click();
        }
    }

    async nextTrack() {
        const currentIndex = this.getCurrentTrackIndex();
        const playlist = document.querySelectorAll('.playlist-item');
        const nextIndex = currentIndex < playlist.length - 1 ? currentIndex + 1 : 0;
        
        if (playlist[nextIndex]) {
            playlist[nextIndex].click();
        }
    }

    async setVolume(volume) {
        await this.musicAPI.setVolume(volume);
        localStorage.setItem('music_volume', volume);
    }

    // Métodos de UI
    updateCurrentTrackInfo(track) {
        const trackTitle = document.querySelector('.track-title');
        const trackArtist = document.querySelector('.track-artist');
        
        if (trackTitle) trackTitle.textContent = track.title;
        if (trackArtist) trackArtist.textContent = track.artist;
    }

    updatePlayPauseButton(isPlaying) {
        const icon = this.musicUI.playPauseBtn.querySelector('i');
        icon.className = isPlaying ? 'fas fa-pause' : 'fas fa-play';
    }

    updateActivePlaylistItem(index) {
        const items = document.querySelectorAll('.playlist-item');
        items.forEach((item, i) => {
            item.classList.toggle('active', i === index);
        });
    }

    getCurrentTrackIndex() {
        const activeItem = document.querySelector('.playlist-item.active');
        if (!activeItem) return 0;
        
        const items = Array.from(document.querySelectorAll('.playlist-item'));
        return items.indexOf(activeItem);
    }

    // Efectos visuales
    createMusicVisualEffects() {
        // Crear ondas de música
        const musicWaves = document.createElement('div');
        musicWaves.className = 'music-waves';
        musicWaves.innerHTML = `
            <div class="wave"></div>
            <div class="wave"></div>
            <div class="wave"></div>
        `;
        
        const trackImage = document.querySelector('.track-image');
        if (trackImage) {
            trackImage.appendChild(musicWaves);
            
            // Remover después de la animación
            setTimeout(() => {
                if (musicWaves.parentNode) {
                    musicWaves.parentNode.removeChild(musicWaves);
                }
            }, 3000);
        }
        
        // Añadir estilos para las ondas
        if (!document.querySelector('#music-waves-styles')) {
            const waveStyles = `
                .music-waves {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    display: flex;
                    gap: 2px;
                }
                
                .wave {
                    width: 3px;
                    height: 20px;
                    background: linear-gradient(45deg, var(--primary-color), var(--accent-color));
                    border-radius: 1px;
                    animation: musicWave 1s infinite alternate;
                }
                
                .wave:nth-child(2) { animation-delay: 0.2s; }
                .wave:nth-child(3) { animation-delay: 0.4s; }
                
                @keyframes musicWave {
                    0% { height: 10px; }
                    100% { height: 25px; }
                }
            `;
            
            const styleSheet = document.createElement('style');
            styleSheet.id = 'music-waves-styles';
            styleSheet.textContent = waveStyles;
            document.head.appendChild(styleSheet);
        }
    }

    // Métodos de configuración
    async changeProvider(provider) {
        try {
            const success = await this.musicAPI.initializeProvider(provider);
            if (success) {
                this.updateMusicProviderUI(provider);
                await this.loadRomanticPlaylist();
                this.showMusicSuccess(`Cambiado a ${provider}`);
            } else {
                this.showMusicError(`No se pudo cambiar a ${provider}`);
            }
        } catch (error) {
            console.error('Error cambiando provider:', error);
            this.showMusicError('Error cambiando proveedor de música');
        }
    }

    async changeMoodTo(mood) {
        this.currentMood = mood;
        localStorage.setItem('music_current_mood', mood);
        
        try {
            await this.loadRomanticPlaylist();
            this.showMusicSuccess(`Ambiente cambiado a ${mood}`);
        } catch (error) {
            console.error('Error cambiando mood:', error);
            this.showMusicError('Error cambiando ambiente musical');
        }
    }

    syncWithSpecialDates() {
        if (this.romanticApp.specialDatesManager.isRelationshipAnniversary()) {
            this.changeMoodTo('anniversary');
        } else if (this.romanticApp.specialDatesManager.isValentinesDay()) {
            this.changeMoodTo('romantic');
        }
    }

    syncWithPageMood() {
        const moodSyncEnabled = localStorage.getItem('music_mood_sync') !== 'false';
        if (!moodSyncEnabled) return;
        
        // Detectar el mood basado en elementos de la página
        if (document.querySelector('.special-day')) {
            this.changeMoodTo('anniversary');
        } else if (document.querySelector('.valentine-theme')) {
            this.changeMoodTo('romantic');
        }
    }

    checkAutoPlayConditions() {
        const autoPlayEnabled = localStorage.getItem('music_auto_play') === 'true';
        if (!autoPlayEnabled) return;
        
        if (this.romanticApp.specialDatesManager.shouldShowAnniversaryNotification()) {
            setTimeout(() => {
                const firstTrack = document.querySelector('.playlist-item');
                if (firstTrack) {
                    firstTrack.click();
                }
            }, 3000);
        }
    }

    // Métodos de UI modal
    showConfigModal() {
        this.musicUI.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    hideConfigModal() {
        this.musicUI.modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    toggleMusicContainer() {
        const container = this.musicUI.container;
        const isHidden = container.style.display === 'none';
        
        container.style.display = isHidden ? 'block' : 'none';
        
        const icon = this.musicUI.musicToggle.querySelector('i');
        icon.className = isHidden ? 'fas fa-volume-up' : 'fas fa-volume-mute';
        
        localStorage.setItem('music_container_visible', isHidden);
    }

    changeMood() {
        const moods = ['romantic', 'anniversary', 'latin', 'relaxing'];
        const currentIndex = moods.indexOf(this.currentMood);
        const nextMood = moods[(currentIndex + 1) % moods.length];
        
        this.changeMoodTo(nextMood);
    }

    updateMusicProviderUI(provider) {
        const providerBtn = this.musicUI.musicProvider;
        const icons = {
            spotify: 'fab fa-spotify',
            youtube: 'fab fa-youtube',
            deezer: 'fas fa-music',
            local: 'fas fa-hdd'
        };
        
        const icon = providerBtn.querySelector('i');
        icon.className = icons[provider] || 'fas fa-music';
        providerBtn.title = `Usando ${provider}`;
    }

    // Métodos de feedback
    showMusicError(message) {
        this.showMusicNotification(message, 'error');
    }

    showMusicSuccess(message) {
        this.showMusicNotification(message, 'success');
    }

    showMusicNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `music-notification ${type}`;
        notification.textContent = message;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? '#ff4757' : type === 'success' ? '#2ed573' : 'var(--primary-color)'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            z-index: 1001;
            animation: slideInRight 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    handleMusicError(error) {
        console.error('Error en sistema de música:', error);
        this.showMusicError('Sistema de música no disponible');
        
        // Ocultar controles si hay error crítico
        if (error.message.includes('No se pudo inicializar')) {
            this.musicUI.container.style.display = 'none';
        }
    }

    // Métodos de persistencia
    loadMusicSettings() {
        const volume = localStorage.getItem('music_volume');
        const mood = localStorage.getItem('music_current_mood');
        const autoPlay = localStorage.getItem('music_auto_play');
        const containerVisible = localStorage.getItem('music_container_visible');
        
        if (volume) {
            this.musicUI.volumeSlider.value = volume * 100;
            this.setVolume(volume);
        }
        
        if (mood) {
            this.currentMood = mood;
        }
        
        if (autoPlay === 'true') {
            this.autoPlayEnabled = true;
            document.getElementById('auto-play-toggle').checked = true;
        }
        
        if (containerVisible === 'false') {
            this.toggleMusicContainer();
        }
    }

    // Inicialización final
    async finishInitialization() {
        this.loadMusicSettings();
        
        // Añadir estilos de animación para notificaciones
        const animationStyles = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        
        const styleSheet = document.createElement('style');
        styleSheet.textContent = animationStyles;
        document.head.appendChild(styleSheet);
        
        console.log('🎵 Integración de música completada para Sayda & Eli 💕');
    }
}

// Función para inicializar la integración de música
async function initializeMusicIntegration() {
    try {
        // Esperar a que la app romántica esté lista
        if (window.RomanticWebsite && window.RomanticWebsite.app) {
            const musicIntegration = new RomanticMusicIntegration(window.RomanticWebsite.app);
            await musicIntegration.finishInitialization();
            
            // Exportar para uso global
            window.RomanticWebsite.musicSystem = musicIntegration;
            
            return musicIntegration;
        } else {
            console.warn('⚠️ App romántica no encontrada, reintentando...');
            setTimeout(initializeMusicIntegration, 1000);
        }
    } catch (error) {
        console.error('❌ Error inicializando integración de música:', error);
    }
}

// Auto-inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeMusicIntegration);
} else {
    initializeMusicIntegration();
}

// Exportar para uso global
window.RomanticMusicIntegration = RomanticMusicIntegration;