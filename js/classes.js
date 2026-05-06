// --- KEY CLASS ---
class KeyClass {
    #id; #letter; #isDon; #htmlElement; #isPressable; #lightDurationMs; #timePressed;
    constructor(id, letter, isDon, htmlElement) {
        this.#id = id; this.#letter = letter; this.#isDon = isDon; this.#htmlElement = htmlElement;
        this.#isPressable = true; this.#lightDurationMs = 100; this.#timePressed = 0;
    }
    resetTimer() { this.#timePressed = new Date().getTime(); }
    checkTimer() {
        let percentage = (new Date().getTime() - this.#timePressed) / this.#lightDurationMs;
        if (percentage < 1) {
            if (!this.#htmlElement.classList.contains("key-active")) this.#htmlElement.classList.add("key-active");
        } else {
            this.#htmlElement.classList.remove("key-active");
        }
    }
    getId() { return this.#id; }
    checkIfIsDon() { return this.#isDon; }
    setPressable() { this.#isPressable = true; }
    setUnPressable() { this.#isPressable = false; }
    press() {
        if (!this.#isPressable) return;
        if (window.gc && window.gc.isPaused()) return; // Prevent hitting while paused
        
        window.gc.hitNextNote(this.#isDon); // Tell GameController to process the hit
        if (this.#isDon) window.gc.hitNormal.play();
        else window.gc.hitClap.play();
        this.resetTimer();
        this.setUnPressable();
    }
}

// --- FEEDBACK CLASS ---
class Feedback {
    static count = 0;
    #id; #feedbackNumber;
    constructor(type) {
        this.#id = "feedback" + (++this.constructor.count);
        this.#feedbackNumber = type === 3 ? "feedback_miss" : type === 2 ? "feedback_fifty" : "feedback_hundred";
        this.#create();
        this.#position();
        setTimeout(() => document.getElementById(this.#id)?.remove(), 500);
    }
    #create() {
        let div = document.createElement("div");
        div.className = `feedback ${this.#feedbackNumber}`;
        div.id = this.#id;
        // MODIFIED: Append to 'content' instead of 'playfield' so the absolute top/left coordinates match the OG script perfectly
        document.getElementById("content").appendChild(div);
    }
    #position() {
        let div = document.getElementById(this.#id);
        if (!div) return;
        let top = parseInt(window.getComputedStyle(div).top) || 140;
        let left = parseInt(window.getComputedStyle(div).left) || 104;
        div.style.top = top + (Math.random() * 10 - 5) + "px";
        div.style.left = left + (Math.random() * 10 - 5) + "px";
    }
}

// --- NOTE CLASS ---
class Note {
    static count = 0;
    disabled = false;
    
    type; sv; bpm; offset; id; totalLengthPx; zeroPositionPx;
    
    constructor(type, sv, bpm, offset) {
        this.type = type; this.sv = sv; this.bpm = bpm; this.offset = offset;
        this.id = `note${Note.count++}`;
        this.zeroPositionPx = 120; // Cursor offset
        this.totalLengthPx = this.offset * (this.sv * this.bpm / 300);
    }
    create() {
        let div = document.createElement("div");
        div.id = this.id;
        div.className = `circle note ${this.type === 0 ? "don" : "katsu"}`;
        document.getElementById("notes").appendChild(div);
        this.setPosition(this.totalLengthPx);
    }
    move(elapsedMs, odMiss) {
        if (this.disabled) return;
        let percentage = elapsedMs / this.offset;
        let posPx = this.totalLengthPx - (this.totalLengthPx * percentage) + this.zeroPositionPx;
        this.setPosition(posPx);
        
        let hitErrorMs = elapsedMs - this.offset;
        if (hitErrorMs > odMiss) {
            new Feedback(3); // 3 = Miss
            window.gc.registerHit(3); 
            this.setDisabled();
        }
    }
    hit(isDon, elapsedMs, od100, od50, odMiss) {
        let hitErrorMs = elapsedMs - this.offset;
        let isHitColorRight = (this.type === 0) === isDon;
        let feedbackNumber = 0;

        if (isHitColorRight && Math.abs(hitErrorMs) <= od100) feedbackNumber = 1; // Great
        else if (isHitColorRight && Math.abs(hitErrorMs) <= od50) feedbackNumber = 2; // Ok
        else if (Math.abs(hitErrorMs) <= odMiss) feedbackNumber = 3; // Miss

        if (feedbackNumber !== 0) {
            // MODIFIED: Only spawn the visual square if it's NOT a Great (1)
            if (feedbackNumber !== 1) {
                new Feedback(feedbackNumber);
            }
            window.gc.registerHit(feedbackNumber);
            this.setDisabled();
        }
    }
    setPosition(pos) { 
        let el = document.getElementById(this.id);
        if(el) el.style.left = `${pos}px`; 
    }
    setDisabled() { 
        this.disabled = true; 
        document.getElementById(this.id)?.remove(); 
    }
    getOffset() { return this.offset; }
}

// --- BEATMAP CLASS ---
class Beatmap {
    static counter = 0;
    constructor(audio, previewTime, title, artist, od, noteArray) {
        this.audio = audio; this.previewTime = previewTime;
        this.title = title; this.artist = artist; this.od = od;
        this.noteArray = noteArray;
        this.index = Beatmap.counter++;
    }
}

// --- GAME SETTING CLASS ---
class GameSetting {
    constructor(key, defaultVal) {
        this.key = key;
        this.value = localStorage.getItem(key) || defaultVal;
    }
    setValue(v) { this.value = v; localStorage.setItem(this.key, v); }
}

// --- HIT AUDIO CLASS ---
class HitAudio {
    #audioArray;
    constructor(audioBase64) {
        this.#audioArray =[];
        for (let i = 0; i < 20; i++) {
            this.#audioArray.push(new Audio(audioBase64));
        }
    }
    play() {
        for (let i = 0; i < 10; i++) {
            if (this.#audioArray[i].paused) {
                this.#audioArray[i].play();
                break;
            }
        }
    }
    changeVolume(volume) {
        this.#audioArray.forEach(audio => {
            audio.volume = volume;
        });
    }
}