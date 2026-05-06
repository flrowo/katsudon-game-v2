class GameController {
    #audioElement; #beatmapArray; #playingNowBeatmapIndex;
    #isGameplay; #mapOriginMs; #notesArray; #keyArray;
    #od100; #od50; #odMiss;
    
    // State variables for menu and pause
    #isMenuOpen; #pressedLetterO; #pressedCtrl; #isBackButtonEnabled;
    #isGameplayPaused; #pauseStartTime;
    
    constructor() {
        this.#audioElement = new Audio();
        this.stats = { great: 0, ok: 0, miss: 0, combo: 0, maxCombo: 0 };
        
        // Settings
        this.username = new GameSetting("username", "PLAYER1");
        this.masterVolume = new GameSetting("masterVolume", 0.3);
        this.musicVolume = new GameSetting("musicVolume", 1);
        this.effectsVolume = new GameSetting("effectsVolume", 1);
        this.globalNoteOffsetMs = 0; // Syncs audio with notes
        
        this.hitNormal = new HitAudio(base64database.hitKeys.hitNormalString);
        this.hitClap = new HitAudio(base64database.hitKeys.hitClapString);
        
        // Setup beatmaps from base64database
        this.#beatmapArray =[
            new Beatmap(base64database.mochio.audio, 0, "Mochio-", "Kyoro", 7, [
                new Note(0, 1, 200, 1000), new Note(0, 1, 200, 1500), new Note(2, 1, 200, 2000)
            ]),
            new Beatmap(base64database.afroknuckle.audio, 0, "AFRO KNUCKLE", "Nekomata Master+", 6.5, [
                new Note(0, 1.05, 145, 554),
                new Note(1, 1.05, 145, 760),
                new Note(0, 1.05, 145, 864),
                new Note(1, 1.05, 145, 1381),
                new Note(0, 1.05, 145, 1588),
                new Note(1, 1.05, 145, 1691),
                new Note(0, 1.05, 145, 1795),
                new Note(0, 1.05, 145, 2002),
                new Note(1, 1.05, 145, 2209),
                new Note(0, 1.05, 145, 2347),
                new Note(1, 1.05, 145, 2485),
                new Note(0, 1.05, 145, 2622),
                new Note(0, 1.05, 145, 2829),
                new Note(1, 1.05, 145, 3036),
                new Note(0, 1.05, 145, 3174),
                new Note(1, 1.05, 145, 3243),
                new Note(0, 1.05, 145, 3312),
                new Note(0, 1.05, 145, 3381),
                new Note(1, 1.05, 145, 3450),
                new Note(0, 1.05, 145, 3554),
                new Note(1, 1.05, 145, 3657),
                new Note(0, 1.1, 145, 3864),
                new Note(1, 1.1, 145, 4071),
                new Note(1, 1.1, 145, 4174),
                new Note(0, 1.1, 145, 4691),
                new Note(1, 1.1, 145, 4898),
                new Note(1, 1.1, 145, 5002),
                new Note(0, 1.1, 145, 5105),
                new Note(0, 1.1, 145, 5209),
                new Note(1, 1.1, 145, 5312),
                new Note(0, 1.1, 145, 5416),
                new Note(1, 1.1, 145, 5519),
                new Note(0, 1.1, 145, 5657),
                new Note(0, 1.1, 145, 5726),
                new Note(0, 1.09, 145, 5795),
                new Note(1, 1.08, 145, 5933),
                new Note(0, 1.07, 145, 6071),
                new Note(1, 1.06, 145, 6209),
                new Note(0, 1.05, 145, 6347),
                new Note(0, 1.04, 145, 6450),
                new Note(1, 1.03, 145, 6554),
                new Note(1, 1.02, 145, 6657),
                new Note(0, 1.01, 145, 6760),
                new Note(0, 1.01, 145, 6967),
                new Note(1, 1.0, 145, 7174),
                new Note(0, 1.0, 145, 7381),
                new Note(0, 1.0, 145, 7485),
                new Note(1, 1.0, 145, 7588),
                new Note(1, 1.0, 145, 7795),
                new Note(0, 1.0, 145, 7898),
                new Note(1, 1.0, 145, 8002),
                new Note(1, 1.0, 145, 8209),
                new Note(0, 1.0, 145, 8312),
                new Note(0, 1.0, 145, 8416),
                new Note(1, 1.0, 145, 8519),
                new Note(0, 1.0, 145, 8622),
                new Note(1, 1.0, 145, 8726),
                new Note(0, 1.0, 145, 8829),
                new Note(1, 1.0, 145, 9036),
                new Note(0, 1.0, 145, 9140),
                new Note(0, 1.0, 145, 9243),
                new Note(1, 1.0, 145, 9450),
                new Note(1, 1.0, 145, 9554),
                new Note(0, 1.0, 145, 9657),
                new Note(1, 1.0, 145, 9864),
                new Note(0, 1.0, 145, 9967),
                new Note(1, 1.0, 145, 10071),
                new Note(1, 1.0, 145, 10174),
                new Note(0, 1.0, 145, 10278),
                new Note(1, 1.0, 145, 10381),
                new Note(0, 1.0, 145, 10485),
                new Note(1, 1.0, 145, 10691),
                new Note(0, 1.0, 145, 10795),
                new Note(1, 1.0, 145, 10898),
                new Note(1, 1.0, 145, 11105),
                new Note(1, 1.0, 145, 11209),
                new Note(0, 1.0, 145, 11312),
                new Note(0, 1.0, 145, 11519),
                new Note(0, 1.0, 145, 11622),
                new Note(1, 1.0, 145, 11726),
                new Note(1, 1.0, 145, 11829),
                new Note(1, 1.0, 145, 12036),
                new Note(0, 1.0, 145, 12140),
                new Note(1, 1.0, 145, 12347),
                new Note(0, 1.0, 145, 12450),
                new Note(1, 1.0, 145, 12554),
                new Note(1, 1.0, 145, 12760),
                new Note(1, 1.0, 145, 12829),
                new Note(1, 1.0, 145, 12898),
                new Note(0, 1.0, 145, 12967),
                new Note(0, 1.0, 145, 13174),
                new Note(1, 1.0, 145, 13278),
                new Note(0, 1.0, 145, 13381),
                new Note(0, 1.0, 145, 13588),
                new Note(1, 1.0, 145, 13795),
                new Note(1, 1.0, 145, 14002),
                new Note(0, 1.0, 145, 14105),
                new Note(1, 1.0, 145, 14209),
                new Note(1, 1.0, 145, 14416),
                new Note(0, 1.0, 145, 14519),
                new Note(0, 1.0, 145, 14622),
                new Note(1, 1.0, 145, 14829),
                new Note(0, 1.0, 145, 14933),
                new Note(1, 1.0, 145, 15036),
                new Note(1, 1.0, 145, 15243),
                new Note(0, 1.0, 145, 15347),
                new Note(0, 1.0, 145, 15450),
                new Note(1, 1.0, 145, 15657),
                new Note(1, 1.0, 145, 15760),
                new Note(0, 1.0, 145, 15864),
                new Note(1, 1.0, 145, 16071),
                new Note(0, 1.0, 145, 16174),
                new Note(0, 1.0, 145, 16278),
                new Note(0, 1.0, 145, 16381),
                new Note(1, 1.0, 145, 16485),
                new Note(0, 1.0, 145, 16588),
                new Note(1, 1.0, 145, 16691),
                new Note(1, 1.0, 145, 16795),
                new Note(0, 1.0, 145, 16898),
                new Note(0, 1.0, 145, 17002),
                new Note(1, 1.0, 145, 17105),
                new Note(1, 1.0, 145, 17209),
                new Note(0, 1.0, 145, 17312),
                new Note(0, 1.0, 145, 17416),
                new Note(1, 1.0, 145, 17519),
                new Note(1, 1.0, 145, 17622),
                new Note(0, 1.0, 145, 17726),
                new Note(0, 1.0, 145, 17829),
                new Note(1, 1.0, 145, 17933),
                new Note(1, 1.0, 145, 18036),
                new Note(0, 1.0, 145, 18140),
                new Note(1, 1.0, 145, 18243),
                new Note(0, 1.0, 145, 18347),
                new Note(0, 1.0, 145, 18450),
                new Note(1, 1.0, 145, 18554),
                new Note(1, 1.0, 145, 18622),
                new Note(1, 1.0, 145, 18691),
                new Note(0, 1.0, 145, 18760),
                new Note(0, 1.0, 145, 18967),
                new Note(0, 1.0, 145, 19036),
                new Note(0, 1.0, 145, 19105),
                new Note(1, 1.0, 145, 19174),
                new Note(0, 1.0, 145, 19381),
                new Note(1, 1.0, 145, 19588),
                new Note(1, 1.0, 145, 20002),
                new Note(0, 1.0, 145, 20416),
                new Note(1, 1.0, 145, 20622),
                new Note(1, 1.0, 145, 20726),
                new Note(0, 1.0, 145, 20829),
                new Note(1, 1.0, 145, 21036),
                new Note(0, 1.0, 145, 21140),
                new Note(0, 1.0, 145, 21243),
                new Note(1, 1.0, 145, 21347),
                new Note(1, 1.0, 145, 21554),
                new Note(0, 1.0, 145, 21657),
                new Note(1, 1.0, 145, 21760),
                new Note(1, 1.0, 145, 21967),
                new Note(0, 1.0, 145, 22071),
                new Note(1, 1.0, 145, 22278),
                new Note(1, 1.0, 145, 22381),
                new Note(0, 1.0, 145, 22485),
                new Note(1, 1.0, 145, 22691),
                new Note(0, 1.0, 145, 22898),
                new Note(1, 1.0, 145, 23002),
                new Note(1, 1.0, 145, 23209),
                new Note(0, 1.0, 145, 23312),
                new Note(1, 1.0, 145, 23416),
                new Note(1, 1.0, 145, 23622),
                new Note(0, 1.0, 145, 23726),
                new Note(0, 1.0, 145, 23829),
                new Note(1, 1.0, 145, 23933),
                new Note(0, 1.0, 145, 24036),
                new Note(1, 1.0, 145, 24140),
                new Note(1, 1.0, 145, 24347),
                new Note(1, 1.0, 145, 24450),
                new Note(0, 1.0, 145, 24554),
                new Note(1, 1.0, 145, 24657),
                new Note(1, 1.0, 145, 24864),
                new Note(0, 1.0, 145, 24967),
                new Note(1, 1.0, 145, 25071),
                new Note(1, 1.0, 145, 25278),
                new Note(0, 1.0, 145, 25381),
                new Note(1, 1.0, 145, 25588),
                new Note(0, 1.0, 145, 25795),
                new Note(1, 1.0, 145, 25898),
                new Note(1, 1.0, 145, 26002),
                new Note(1, 1.0, 145, 26105),
                new Note(0, 1.0, 145, 26209),
                new Note(0, 1.0, 145, 26312),
                new Note(1, 1.0, 145, 26416),
                new Note(1, 1.0, 145, 26519),
                new Note(0, 1.0, 145, 26622),
                new Note(1, 1.0, 145, 26726),
                new Note(1, 1.0, 145, 26829),
                new Note(1, 1.0, 145, 26933),
                new Note(0, 1.0, 145, 27036),
                new Note(0, 1.0, 145, 27243),
                new Note(1, 1.0, 145, 27450)
            ])
        ];
        
        this.#playingNowBeatmapIndex = 0;
        this.#isMenuOpen = false;
        this.#pressedLetterO = false;
        this.#pressedCtrl = false;
        this.#isBackButtonEnabled = false;
        
        this.#isGameplayPaused = false;
        this.#pauseStartTime = 0;

        this.initializeInputs();
        this.setSettings();
        
        // Initialize the first song
        this.setBeatmap(0);
        this.goToMainScreen();
    }

    // --- SETTINGS & AUDIO ---
    setSettings() {
        document.getElementById("username-label").innerText = this.username.value;
        document.getElementById("username-input").value = this.username.value;

        document.getElementById("master-volume").value = this.masterVolume.value * 100;
        document.getElementById("master-volume").nextElementSibling.value = `${this.masterVolume.value * 100}%`;
        document.getElementById("music-volume").value = this.musicVolume.value * 100;
        document.getElementById("music-volume").nextElementSibling.value = `${this.musicVolume.value * 100}%`;
        document.getElementById("effects-volume").value = this.effectsVolume.value * 100;
        document.getElementById("effects-volume").nextElementSibling.value = `${this.effectsVolume.value * 100}%`;

        this.setVolume();
    }

    setVolume() {
        this.#audioElement.volume = this.masterVolume.value * this.musicVolume.value;
        this.hitNormal.changeVolume(this.effectsVolume.value * this.masterVolume.value);
        this.hitClap.changeVolume(this.effectsVolume.value * this.masterVolume.value);
    }

    changeMasterVolume() { this.masterVolume.setValue(document.getElementById("master-volume").value / 100); this.setVolume(); }
    changeMusicVolume() { this.musicVolume.setValue(document.getElementById("music-volume").value / 100); this.setVolume(); }
    changeEffectsVolume() { this.effectsVolume.setValue(document.getElementById("effects-volume").value / 100); this.setVolume(); }
    changeUsername() { this.username.setValue(document.getElementById("username-input").value); document.getElementById("username-label").innerText = this.username.value; }

    // --- MUSIC PLAYER ---
    playSong() { 
        this.#audioElement.play().catch(e => console.log("Autoplay prevented by browser. Click play manually.")); 
    }
    playSongFromPreview() {
        let map = this.#beatmapArray[this.#playingNowBeatmapIndex];
        this.#audioElement.currentTime = (map.previewTime || 0) / 1000;
        this.playSong();
    }
    pauseSong() { this.#audioElement.pause(); }
    stopSong() { this.#audioElement.pause(); this.#audioElement.currentTime = 0; }
    
    playNextSong() { 
        let nextIndex = (this.#playingNowBeatmapIndex + 1) % this.#beatmapArray.length;
        this.setBeatmap(nextIndex);
        this.playSong();
    }
    
    playPreviousSong() { 
        let prevIndex = (this.#playingNowBeatmapIndex - 1 + this.#beatmapArray.length) % this.#beatmapArray.length;
        this.setBeatmap(prevIndex);
        this.playSong();
    }

    setBeatmap(index) {
        this.#playingNowBeatmapIndex = index;
        let map = this.#beatmapArray[index];
        document.getElementById("now-playing-name").innerText = `${map.artist} - ${map.title}`;
        
        // Load the audio source
        this.#audioElement.src = map.audio;
        this.#audioElement.load();
    }

    // --- SCREEN MANAGEMENT ---
    disableAllScreens() {
        document.getElementById("main-screen").classList.add("disabled");
        document.getElementById("beatmap-select").classList.add("disabled");
        document.getElementById("playfield").classList.add("disabled");
        document.getElementById("results-screen").classList.add("disabled");
        document.getElementById("pause-screen").classList.add("disabled");
    }

    goToMainScreen() {
        this.disableAllScreens();
        document.getElementById("main-screen").classList.remove("disabled");
        document.getElementById("username-label").innerText = this.username.value;
        if (this.#audioElement.paused) {
            this.playSongFromPreview();
        }
    }

    goToBeatmapSelect() {
        this.disableAllScreens();
        document.getElementById("beatmap-select").classList.remove("disabled");
        this.renderBeatmapList();
        this.playSongFromPreview();
    }

    renderBeatmapList() {
        const list = document.getElementById("beatmap-list");
        list.innerHTML = ""; // Clear existing
        
        this.#beatmapArray.forEach(map => {
            let el = document.createElement("div");
            el.className = `beatmap-item ${map.index === this.#playingNowBeatmapIndex ? "selected" : ""}`;
            el.innerText = `${map.artist} - ${map.title}`;
            el.onclick = () => {
                this.setBeatmap(map.index);
                this.renderBeatmapList(); // Re-render to update selection highlight
                this.playSongFromPreview();
            };
            list.appendChild(el);
        });
        document.getElementById("selected-beatmap-title").innerText = this.#beatmapArray[this.#playingNowBeatmapIndex].title;
    }

    goToResultsScreen() {
        this.#isGameplay = false;
        this.stopSong(); // Stop the music when results show
        this.disableAllScreens();
        document.getElementById("results-screen").classList.remove("disabled");
        
        // Populate stats
        document.getElementById("res-great").innerText = this.stats.great;
        document.getElementById("res-ok").innerText = this.stats.ok;
        document.getElementById("res-miss").innerText = this.stats.miss;
        document.getElementById("res-combo").innerText = this.stats.maxCombo;
    }

    // --- MENU LOGIC ---
    openMenu() {
        if (this.#isMenuOpen) return;
        if (!this.#isBackButtonEnabled) {
            document.querySelector(".back-button").classList.remove("back-button-disabled");
            this.#isBackButtonEnabled = true;
        }
        this.#isMenuOpen = true;
        document.getElementById("menu").style.opacity = "1";
        document.getElementById("menu").style.left = "0";
    }

    closeMenu() {
        if (!this.#isMenuOpen) return;
        if (this.#isBackButtonEnabled) {
            document.querySelector(".back-button").classList.add("back-button-disabled");
            this.#isBackButtonEnabled = false;
        }
        this.#isMenuOpen = false;
        document.getElementById("menu").style.opacity = "0";
        document.getElementById("menu").style.left = "-50%";
    }

    // --- GAMEPLAY & PAUSE LOGIC ---
    isPaused() { return this.#isGameplayPaused; }

    pauseGameplay() {
        if (!this.#isGameplay || this.#isGameplayPaused) return;
        this.#isGameplayPaused = true;
        this.#pauseStartTime = new Date().getTime();
        this.#audioElement.pause();
        document.getElementById("pause-screen").classList.remove("disabled");
    }

    resumeGameplay() {
        if (!this.#isGameplay || !this.#isGameplayPaused) return;
        this.#isGameplayPaused = false;
        this.#mapOriginMs += (new Date().getTime() - this.#pauseStartTime);
        this.#audioElement.play();
        document.getElementById("pause-screen").classList.add("disabled");
    }

    playBeatmap() {
        this.disableAllScreens();
        document.getElementById("playfield").classList.remove("disabled");
        
        // Reset Stats
        this.stats = { great: 0, ok: 0, miss: 0, combo: 0, maxCombo: 0 };
        document.getElementById("combo-counter").innerText = "";
        document.getElementById("notes").innerHTML = ""; // Clear old notes
        
        let map = this.#beatmapArray[this.#playingNowBeatmapIndex];
        
        // Clone notes using public properties
        this.#notesArray = map.noteArray.map(n => new Note(n.type, n.sv, n.bpm, n.offset)); 
        
        // Calculate OD
        let od = map.od;
        this.#od100 = od <= 5 ? (35 - (35 - 50) * (5 - od) / 5) : (35 + (20 - 35) * (od - 5) / 5);
        this.#od50 = od <= 5 ? (80 - (80 - 120) * (5 - od) / 5) : (80 + (50 - 80) * (od - 5) / 5);
        this.#odMiss = od <= 5 ? (95 - (95 - 135) * (5 - od) / 5) : (95 - (95 - 135) * (5 - od) / 5);

        this.#notesArray.forEach(n => n.create());
        
        // Start Audio and Timer
        this.stopSong();
        this.#audioElement.currentTime = 0; // Ensure it starts from the beginning
        this.playSong();
        this.#mapOriginMs = new Date().getTime();
        this.#isGameplay = true;
        this.#isGameplayPaused = false;
        
        this.fixedUpdate();
    }

    fixedUpdate = () => {
        if (!this.#isGameplay) return;
        if (this.#isGameplayPaused) {
            setTimeout(this.fixedUpdate, 1);
            return;
        }
        
        // Calculate elapsed time with the global offset to sync audio and visuals
        let elapsedMs = new Date().getTime() - this.#mapOriginMs - this.globalNoteOffsetMs;
        let moved = false;

        this.#notesArray.forEach(note => {
            if (!note.disabled) {
                note.move(elapsedMs, this.#odMiss);
                moved = true;
            }
        });

        this.#keyArray.forEach(key => key.checkTimer());

        if (!moved) {
            setTimeout(() => this.goToResultsScreen(), 1000); // Wait 1s after last note
            return;
        }
        setTimeout(this.fixedUpdate, 1); // 1000 FPS loop
    }

    hitNextNote(isDon) {
        if (this.#isGameplayPaused) return; // Prevent hitting notes while paused
        let elapsedMs = new Date().getTime() - this.#mapOriginMs - this.globalNoteOffsetMs;
        let noteToHit = this.#notesArray.find(n => !n.disabled);
        if (noteToHit) noteToHit.hit(isDon, elapsedMs, this.#od100, this.#od50, this.#odMiss);
    }

    registerHit(type) {
        if (type === 1) { this.stats.great++; this.stats.combo++; }
        else if (type === 2) { this.stats.ok++; this.stats.combo++; }
        else if (type === 3) { this.stats.miss++; this.stats.combo = 0; }
        
        if (this.stats.combo > this.stats.maxCombo) this.stats.maxCombo = this.stats.combo;
        document.getElementById("combo-counter").innerText = this.stats.combo > 0 ? this.stats.combo : "";
    }

    // --- INPUTS & UTILS ---
    initializeInputs() {
        this.#keyArray =[
            new KeyClass(68, "D", false, document.getElementById("key-light-left-k")),
            new KeyClass(70, "F", true, document.getElementById("key-light-left-d")),
            new KeyClass(74, "J", true, document.getElementById("key-light-right-d")),
            new KeyClass(75, "K", false, document.getElementById("key-light-right-k")),
        ];
        
        document.onkeydown = (e) => {
            // Gameplay keys
            if (this.#isGameplay) {
                this.#keyArray.forEach(k => { if (e.keyCode === k.getId()) k.press(); });
            }

            // Escape key to close menu or pause
            if (e.keyCode === 27) {
                if (this.#isMenuOpen) {
                    this.closeMenu();
                } else if (this.#isGameplay) {
                    if (this.#isGameplayPaused) this.resumeGameplay();
                    else this.pauseGameplay();
                }
            }

            // Ctrl + O logic
            if (e.keyCode == 17) this.#pressedLetterO = true;
            if (e.keyCode == 79) this.#pressedCtrl = true;

            if (this.#pressedLetterO && this.#pressedCtrl) {
                if (this.#isMenuOpen) this.closeMenu();
                else this.openMenu();
                
                e.cancelBubble = true;
                return false;
            }
        };
        
        document.onkeyup = (e) => {
            this.#keyArray.forEach(k => { if (e.keyCode === k.getId()) k.setPressable(); });
            
            if (e.keyCode == 17) this.#pressedLetterO = false;
            if (e.keyCode == 79) this.#pressedCtrl = false;
        };
    }

    exitGame() { alert("there is no such for the web version!"); }
}