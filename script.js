class GuitarMetronome {
    constructor() {
        // Audio context
        this.audioContext = null;
        
        // Metronome state
        this.isPlaying = false;
        this.tempo = 120;
        this.beatsPerMeasure = 4;
        this.currentBeat = 0;
        this.nextNoteTime = 0.0;
        this.timerID = null;
        
        // Keep track of tap tempo timing
        this.lastTapTime = 0;
        this.tapTimes = [];
        
        // Sound type
        this.soundType = 'click';
        
        // Subdivision setting
        this.subdivision = 1; // 1 = quarter notes, 2 = eighth notes, etc.
        
        // Swing setting (0 = straight, 0.33 = light swing, 0.5 = heavy swing)
        this.swingFactor = 0;
        
        // Volume control
        this.volumeLevel = 0.5;
        
        // Count-in feature
        this.countInMeasures = 0;
        this.isCountingIn = false;
        
        // Timer
        this.practiceTimer = null;
        this.practiceTimeElapsed = 0;
        
        // Speed trainer
        this.speedTrainerActive = false;
        this.initialTempo = 120;
        this.targetTempo = 120;
        this.tempoIncrement = 5;
        this.incrementMeasures = 4;
        this.measuresCounter = 0;
        
        // Visual cue color
        this.accentColor = '#e74c3c';
        this.beatColor = '#7f8c8d';
        
        // Theme
        this.isDarkTheme = true;
        
        // Loop practice feature
        this.loopPracticeActive = false;
        this.loopStartMeasure = 1;
        this.loopEndMeasure = 4;
        this.loopCount = 0;
        this.currentMeasure = 1;
        this.loopMaxCount = 0; // 0 means infinite loop
        
        // Rhythm patterns
        this.rhythmPatterns = {
            standard: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
            waltz: [1, 0, 0, 1, 0, 0, 1, 0, 0],
            bossaNova: [1, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0],
            samba: [1, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0],
            custom: []
        };
        this.currentRhythmPattern = 'standard';
        
        // Practice streak
        this.practiceStreak = {
            current: 0,
            lastPracticeDate: null,
            minSessionTime: 300, // 5 minutes minimum to count
            history: []
        };
        
        // Presets/favorites
        this.presets = [];
        
        // DOM elements
        this.bpmValueEl = document.getElementById('bpm-value');
        this.tempoSlider = document.getElementById('tempo-slider');
        this.beatsPerMeasureSelect = document.getElementById('beats-per-measure');
        this.startStopButton = document.getElementById('start-stop');
        this.tapTempoButton = document.getElementById('tap-tempo');
        this.decreaseTempoButton = document.getElementById('decrease-tempo');
        this.increaseTempoButton = document.getElementById('increase-tempo');
        this.beatVisEl = document.getElementById('beat-vis');
        this.soundOptions = document.querySelectorAll('input[name="sound"]');
        this.subdivisionSelect = document.getElementById('subdivision');
        this.swingSlider = document.getElementById('swing-slider');
        this.swingValueEl = document.getElementById('swing-value');
        this.themeToggle = document.getElementById('theme-toggle');
        this.timerDisplayEl = document.getElementById('timer-display');
        this.timerToggleEl = document.getElementById('timer-toggle');
        this.volumeSlider = document.getElementById('volume-slider');
        this.countInSelect = document.getElementById('count-in');
        this.presetSelect = document.getElementById('rhythm-preset');
        this.speedTrainerToggle = document.getElementById('speed-trainer-toggle');
        this.initialTempoInput = document.getElementById('initial-tempo');
        this.targetTempoInput = document.getElementById('target-tempo');
        this.incrementInput = document.getElementById('tempo-increment');
        this.measuresInput = document.getElementById('increment-measures');
        this.accentColorPicker = document.getElementById('accent-color');
        this.beatColorPicker = document.getElementById('beat-color');
        this.loopStartInput = document.getElementById('loop-start');
        this.loopEndInput = document.getElementById('loop-end');
        this.loopToggleButton = document.getElementById('loop-toggle');
        this.loopMaxCountInput = document.getElementById('loop-max-count');
        this.rhythmPatternSelect = document.getElementById('rhythm-pattern');
        this.streakCounterEl = document.getElementById('streak-counter');
        this.presetNameInput = document.getElementById('preset-name');
        this.presetSaveButton = document.getElementById('save-preset');
        this.presetsContainer = document.getElementById('presets-container');
        this.fullscreenButton = document.getElementById('fullscreen-button');
        this.songLibraryList = document.getElementById('song-library-list');
        this.saveSongButton = document.getElementById('save-song');
        this.accentPatternContainer = document.getElementById('accent-pattern');
        this.startRoutineButton = document.getElementById('start-routine-button');
        this.addStageButton = document.getElementById('add-stage-button');
        this.routineStagesContainer = document.getElementById('routine-stages');
        this.startDetectorButton = document.getElementById('start-detector');
        this.detectedNoteElement = document.getElementById('detected-note');
        this.dynamicsToggleButton = document.getElementById('dynamics-toggle');
        this.dynamicsPatternContainer = document.getElementById('dynamics-pattern');
        this.dynamicsIndicator = document.getElementById('dynamics-indicator');
        
        // Practice routine
        this.practiceRoutine = {
            active: false,
            stages: [],
            currentStage: 0,
            stageTimeRemaining: 0
        };
        
        // Song library
        this.songs = [
            { name: "Example Song", tempo: 120, beatsPerMeasure: 4, subdivision: 1, swingFactor: 0 },
            { name: "Blues Jam", tempo: 90, beatsPerMeasure: 4, subdivision: 3, swingFactor: 0.33 }
        ];
        
        // Accent patterns
        this.accentPattern = [];
        
        // Note detector
        this.noteDetector = {
            active: false,
            audioContext: null,
            analyzer: null,
            dataArray: null,
            mediaStream: null
        };
        
        // Dynamics options
        this.dynamicsEnabled = false;
        this.dynamicsPattern = [];
        this.dynamicsTypes = ['piano', 'mezzo-piano', 'mezzo-forte', 'forte'];
        this.currentDynamics = 'mezzo-forte';
        
        // Fullscreen mode
        this.isFullscreen = false;
        
        this.initializeAudio();
        this.initializeEventListeners();
        this.createBeatVisualizer();
        this.updateSwingDisplay();
        this.populateSongLibrary();
        this.initializeAccentPattern();
        this.initializeDynamicsPattern();
    }
    
    initializeAudio() {
        // Initialize AudioContext when user interacts
        const enableAudio = () => {
            if (!this.audioContext) {
                this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            }
            // Remove event listeners once audio is enabled
            document.removeEventListener('click', enableAudio);
            document.removeEventListener('keydown', enableAudio);
        };
        
        document.addEventListener('click', enableAudio);
        document.addEventListener('keydown', enableAudio);
    }
    
    initializeEventListeners() {
        // Tempo slider
        this.tempoSlider.addEventListener('input', () => {
            this.setTempo(parseInt(this.tempoSlider.value));
        });
        
        // Increment/decrement tempo
        this.decreaseTempoButton.addEventListener('click', () => {
            this.setTempo(Math.max(parseInt(this.tempoSlider.min), this.tempo - 1));
        });
        
        this.increaseTempoButton.addEventListener('click', () => {
            this.setTempo(Math.min(parseInt(this.tempoSlider.max), this.tempo + 1));
        });
        
        // Volume control
        this.volumeSlider.addEventListener('input', () => {
            this.volumeLevel = parseFloat(this.volumeSlider.value);
        });
        
        // Count-in selection
        this.countInSelect.addEventListener('change', () => {
            this.countInMeasures = parseInt(this.countInSelect.value);
        });
        
        // Rhythm presets
        this.presetSelect.addEventListener('change', () => {
            this.applyRhythmPreset(this.presetSelect.value);
        });
        
        // Speed trainer
        this.speedTrainerToggle.addEventListener('click', () => {
            this.toggleSpeedTrainer();
        });
        
        this.initialTempoInput.addEventListener('change', () => {
            this.initialTempo = parseInt(this.initialTempoInput.value);
            if (!this.speedTrainerActive) {
                this.setTempo(this.initialTempo);
            }
        });
        
        this.targetTempoInput.addEventListener('change', () => {
            this.targetTempo = parseInt(this.targetTempoInput.value);
        });
        
        this.incrementInput.addEventListener('change', () => {
            this.tempoIncrement = parseInt(this.incrementInput.value);
        });
        
        this.measuresInput.addEventListener('change', () => {
            this.incrementMeasures = parseInt(this.measuresInput.value);
        });
        
        // Visual cue colors
        this.accentColorPicker.addEventListener('input', () => {
            this.accentColor = this.accentColorPicker.value;
            document.documentElement.style.setProperty('--accent-color', this.accentColor);
        });
        
        this.beatColorPicker.addEventListener('input', () => {
            this.beatColor = this.beatColorPicker.value;
            document.documentElement.style.setProperty('--beat-color', this.beatColor);
        });
        
        // Time signature (beats per measure)
        this.beatsPerMeasureSelect.addEventListener('change', () => {
            this.beatsPerMeasure = parseInt(this.beatsPerMeasureSelect.value);
            this.createBeatVisualizer();
            this.initializeDynamicsPattern();
        });
        
        // Start/stop button
        this.startStopButton.addEventListener('click', () => {
            if (this.isPlaying) {
                this.stop();
            } else {
                this.start();
            }
        });
        
        // Tap tempo
        this.tapTempoButton.addEventListener('click', () => {
            this.tapTempo();
        });
        
        // Sound type
        this.soundOptions.forEach(option => {
            option.addEventListener('change', (event) => {
                this.soundType = event.target.value;
            });
        });
        
        // Subdivision
        this.subdivisionSelect.addEventListener('change', () => {
            this.subdivision = parseInt(this.subdivisionSelect.value);
            this.createBeatVisualizer();
            this.initializeDynamicsPattern();
        });
        
        // Swing factor
        this.swingSlider.addEventListener('input', () => {
            this.swingFactor = parseFloat(this.swingSlider.value);
            this.updateSwingDisplay();
        });
        
        // Theme toggle
        this.themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });
        
        // Timer toggle
        this.timerToggleEl.addEventListener('click', () => {
            this.togglePracticeTimer();
        });
        
        // Fullscreen toggle
        this.fullscreenButton.addEventListener('click', () => {
            this.toggleFullscreen();
        });
        
        // Save song to library
        this.saveSongButton.addEventListener('click', () => {
            this.saveCurrentSongToLibrary();
        });
        
        // Start practice routine
        this.startRoutineButton.addEventListener('click', () => {
            this.togglePracticeRoutine();
        });
        
        // Add routine stage
        this.addStageButton.addEventListener('click', () => {
            this.addRoutineStage();
        });
        
        // Start note detector
        this.startDetectorButton.addEventListener('click', () => {
            this.toggleNoteDetector();
        });
        
        // Loop practice controls
        this.loopToggleButton.addEventListener('click', () => {
            this.toggleLoopPractice();
        });
        
        this.loopStartInput.addEventListener('change', () => {
            this.loopStartMeasure = parseInt(this.loopStartInput.value);
        });
        
        this.loopEndInput.addEventListener('change', () => {
            this.loopEndMeasure = parseInt(this.loopEndInput.value);
        });
        
        this.loopMaxCountInput.addEventListener('change', () => {
            this.loopMaxCount = parseInt(this.loopMaxCountInput.value);
        });
        
        // Rhythm pattern select
        this.rhythmPatternSelect.addEventListener('change', () => {
            this.currentRhythmPattern = this.rhythmPatternSelect.value;
            this.applyRhythmPattern();
        });
        
        // Preset save button
        this.presetSaveButton.addEventListener('click', () => {
            this.savePreset();
        });
        
        // Dynamics toggle
        this.dynamicsToggleButton.addEventListener('click', () => {
            this.toggleDynamics();
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
            
            switch(e.key) {
                case ' ': // Space bar to start/stop
                    if (this.isPlaying) {
                        this.stop();
                    } else {
                        this.start();
                    }
                    e.preventDefault();
                    break;
                case 't': // 't' for tap tempo
                    this.tapTempo();
                    e.preventDefault();
                    break;
                case 'ArrowUp': // Up arrow to increase tempo
                    this.setTempo(Math.min(parseInt(this.tempoSlider.max), this.tempo + 1));
                    e.preventDefault();
                    break;
                case 'ArrowDown': // Down arrow to decrease tempo
                    this.setTempo(Math.max(parseInt(this.tempoSlider.min), this.tempo - 1));
                    e.preventDefault();
                    break;
            }
        });
        
        // Load saved data on startup
        window.addEventListener('load', () => {
            this.loadStreakData();
            this.loadPresetsFromStorage();
        });
    }
    
    createBeatVisualizer() {
        // Clear existing beats
        this.beatVisEl.innerHTML = '';
        
        // Calculate total number of subdivision beats
        const totalBeats = this.beatsPerMeasure * this.subdivision;
        
        // Create beat indicators
        for (let i = 0; i < totalBeats; i++) {
            const beat = document.createElement('div');
            beat.className = 'beat';
            
            // Determine if this is a main beat (not a subdivision)
            const isMainBeat = i % this.subdivision === 0;
            
            // Apply accent if in accent pattern
            if (isMainBeat) {
                const mainBeatIndex = i / this.subdivision;
                if (this.accentPattern[mainBeatIndex]) {
                    beat.classList.add('accent');
                }
            }
            
            // First beat is accented
            if (i === 0) {
                beat.classList.add('accent');
            }
            
            // Main beats are larger
            if (isMainBeat) {
                beat.classList.add('main-beat');
            } else {
                beat.classList.add('sub-beat');
            }
            
            this.beatVisEl.appendChild(beat);
        }
    }
    
    setTempo(newTempo) {
        this.tempo = newTempo;
        this.tempoSlider.value = this.tempo;
        this.bpmValueEl.textContent = this.tempo;
    }
    
    tapTempo() {
        const now = performance.now();
        const tapInterval = now - this.lastTapTime;
        
        // Reset if more than 2 seconds between taps
        if (tapInterval > 2000) {
            this.tapTimes = [];
        }
        
        this.lastTapTime = now;
        this.tapTimes.push(tapInterval);
        
        // Keep only the last 4 taps for averaging
        if (this.tapTimes.length > 4) {
            this.tapTimes.shift();
        }
        
        // Need at least 2 taps to calculate
        if (this.tapTimes.length > 1) {
            // Calculate average interval
            const averageInterval = this.tapTimes.reduce((sum, interval) => sum + interval, 0) / this.tapTimes.length;
            // Convert to BPM (60000 ms in a minute)
            const tappedTempo = Math.round(60000 / averageInterval);
            
            // Ensure it's within valid range
            if (tappedTempo >= parseInt(this.tempoSlider.min) && tappedTempo <= parseInt(this.tempoSlider.max)) {
                this.setTempo(tappedTempo);
            }
        }
    }
    
    start() {
        if (this.isPlaying) return;
        
        if (!this.audioContext) {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
        
        this.isPlaying = true;
        this.currentBeat = 0;
        this.nextNoteTime = this.audioContext.currentTime;
        this.startStopButton.textContent = 'STOP';
        this.startStopButton.classList.remove('play');
        this.startStopButton.classList.add('stop');
        
        // Reset speed trainer counter if active
        if (this.speedTrainerActive) {
            this.measuresCounter = 0;
            this.setTempo(this.initialTempo);
        }
        
        // Handle count-in if enabled
        if (this.countInMeasures > 0) {
            this.isCountingIn = true;
            this.countInBeats = this.countInMeasures * this.beatsPerMeasure;
        }
        
        this.scheduler();
    }
    
    stop() {
        this.isPlaying = false;
        clearTimeout(this.timerID);
        this.startStopButton.textContent = 'START';
        this.startStopButton.classList.remove('stop');
        this.startStopButton.classList.add('play');
        
        // Reset beat visualization
        const beats = this.beatVisEl.querySelectorAll('.beat');
        beats.forEach(beat => beat.classList.remove('active'));
    }
    
    scheduler() {
        // Look ahead 100ms for scheduling
        while (this.nextNoteTime < this.audioContext.currentTime + 0.1) {
            this.scheduleNote(this.currentBeat, this.nextNoteTime);
            this.nextBeat();
        }
        
        this.timerID = setTimeout(() => this.scheduler(), 25);
    }
    
    scheduleNote(beatNumber, time) {
        // We need to consider both main beats and subdivisions
        const isMainBeat = beatNumber % this.subdivision === 0;
        const mainBeatNumber = Math.floor(beatNumber / this.subdivision);
        
        // Only play sound for main beats or if subdivisions are enabled
        if (isMainBeat || this.subdivision > 1) {
            // Play sound with appropriate accent
            this.playSound(isMainBeat, mainBeatNumber === 0, time);
        }
        
        // Update visual indication
        const beats = this.beatVisEl.querySelectorAll('.beat');
        
        // Schedule beat visualization
        setTimeout(() => {
            // Remove active class from all beats
            beats.forEach(beat => beat.classList.remove('active'));
            // Add active class to current beat
            if (beatNumber < beats.length) {
                beats[beatNumber].classList.add('active');
            }
        }, (time - this.audioContext.currentTime) * 1000);
        
        // Handle measure completion for speed trainer
        if (this.speedTrainerActive && !this.isCountingIn && beatNumber === 0 && this.currentBeat !== 0) {
            this.measuresCounter++;
            if (this.measuresCounter >= this.incrementMeasures && this.tempo < this.targetTempo) {
                // Increase tempo by the increment amount
                const newTempo = Math.min(this.targetTempo, this.tempo + this.tempoIncrement);
                this.setTempo(newTempo);
                this.measuresCounter = 0;
            }
        }
    }
    
    nextBeat() {
        // Calculate total number of subdivision beats in a measure
        const totalSubdivisionBeats = this.beatsPerMeasure * this.subdivision;
        
        // Calculate beat duration based on BPM
        let secondsPerBeat = 60.0 / this.tempo / this.subdivision;
        
        // Apply swing if enabled (only affects subdivisions)
        if (this.swingFactor > 0 && this.currentBeat % this.subdivision !== 0) {
            // If this is an off-beat (like the "and" in "1 and 2 and")
            // Adjust timing based on swing factor
            if (this.currentBeat % 2 === 1) {
                // Delay the off-beat by the swing factor
                secondsPerBeat *= (1 + this.swingFactor);
            } else {
                // Compensate by shortening the following on-beat
                secondsPerBeat *= (1 - this.swingFactor);
            }
        }
        
        this.nextNoteTime += secondsPerBeat;
        
        // Handle count-in if active
        if (this.isCountingIn) {
            this.countInBeats--;
            if (this.countInBeats <= 0) {
                this.isCountingIn = false;
                this.currentBeat = 0; // Reset to start of measure after count-in
                this.currentMeasure = 1;
                return;
            }
        }
        
        // Move to the next beat, considering subdivisions
        this.currentBeat = (this.currentBeat + 1) % totalSubdivisionBeats;
        
        // Update measure counter when we complete a measure
        if (this.currentBeat === 0) {
            this.currentMeasure++;
            this.handleLoopPractice();
        }
    }
    
    handleLoopPractice() {
        if (!this.loopPracticeActive) return;
        
        // If we've reached the end of the loop
        if (this.currentMeasure > this.loopEndMeasure) {
            this.loopCount++;
            
            // Check if we've reached the maximum loop count
            if (this.loopMaxCount > 0 && this.loopCount >= this.loopMaxCount) {
                // Stop the metronome after reaching the loop count
                this.stop();
                // Display a completion message
                alert(`Loop practice completed! ${this.loopCount} loops finished.`);
                return;
            }
            
            // Reset to loop start
            this.currentMeasure = this.loopStartMeasure;
            
            // Visual feedback that we've looped
            this.flashLoopIndicator();
        }
    }
    
    flashLoopIndicator() {
        const loopIndicator = document.getElementById('loop-indicator');
        loopIndicator.classList.add('flash');
        setTimeout(() => {
            loopIndicator.classList.remove('flash');
        }, 300);
    }
    
    toggleLoopPractice() {
        this.loopPracticeActive = !this.loopPracticeActive;
        
        if (this.loopPracticeActive) {
            this.loopCount = 0;
            this.loopToggleButton.textContent = 'Disable Loop Practice';
            document.getElementById('loop-controls').classList.remove('hidden');
        } else {
            this.loopToggleButton.textContent = 'Enable Loop Practice';
            document.getElementById('loop-controls').classList.add('hidden');
        }
    }
    
    playSound(isMainBeat, isAccent, time) {
        const oscillator = this.audioContext.createOscillator();
        const envelope = this.audioContext.createGain();
        
        oscillator.connect(envelope);
        envelope.connect(this.audioContext.destination);
        
        // Apply volume level
        let volumeAdjusted = this.isCountingIn ? this.volumeLevel * 0.7 : this.volumeLevel;
        
        // Apply dynamics if enabled
        if (this.dynamicsEnabled && isMainBeat) {
            const mainBeatIndex = Math.floor(this.currentBeat / this.subdivision);
            const beatDynamics = this.dynamicsPattern[mainBeatIndex % this.beatsPerMeasure];
            
            // Update the dynamics indicator
            if (this.dynamicsIndicator) {
                this.dynamicsIndicator.textContent = this.getDynamicsSymbol(beatDynamics);
                this.dynamicsIndicator.className = 'dynamics-indicator ' + beatDynamics;
            }
            
            // Adjust volume based on dynamics
            switch (beatDynamics) {
                case 'piano':
                    volumeAdjusted *= 0.4;
                    break;
                case 'mezzo-piano':
                    volumeAdjusted *= 0.6;
                    break;
                case 'mezzo-forte':
                    volumeAdjusted *= 0.8;
                    break;
                case 'forte':
                    volumeAdjusted *= 1.0;
                    break;
            }
        }
        
        // Sound variations based on selected type
        switch (this.soundType) {
            case 'click':
                // Simple click - short sine wave
                oscillator.type = 'sine';
                // Different pitches for accented beat, main beat, subdivision
                if (isAccent) {
                    oscillator.frequency.value = 1000; // Accent beat
                } else if (isMainBeat) {
                    oscillator.frequency.value = 800; // Main beat
                } else {
                    oscillator.frequency.value = 600; // Subdivision
                }
                
                envelope.gain.setValueAtTime(0.0, time);
                envelope.gain.linearRampToValueAtTime(isMainBeat ? volumeAdjusted : volumeAdjusted * 0.6, time + 0.001);
                envelope.gain.linearRampToValueAtTime(0.0, time + 0.02);
                break;
                
            case 'cowbell':
                // Cowbell-like sound - mix of square waves
                oscillator.type = 'square';
                oscillator.frequency.value = isAccent ? 800 : 600;
                
                // Add some metallic character with a second oscillator
                const osc2 = this.audioContext.createOscillator();
                osc2.type = 'square';
                osc2.frequency.value = isAccent ? 1200 : 900;
                osc2.connect(envelope);
                
                envelope.gain.setValueAtTime(0.0, time);
                envelope.gain.linearRampToValueAtTime(0.3, time + 0.001);
                envelope.gain.linearRampToValueAtTime(0.0, time + 0.1);
                
                osc2.start(time);
                osc2.stop(time + 0.1);
                break;
                
            case 'woodblock':
                // Woodblock-like sound - short sine with quick decay
                oscillator.type = 'sine';
                oscillator.frequency.value = isAccent ? 880 : 660;
                
                envelope.gain.setValueAtTime(0.0, time);
                envelope.gain.linearRampToValueAtTime(0.7, time + 0.001);
                envelope.gain.exponentialRampToValueAtTime(0.01, time + 0.05);
                break;
                
            case 'drumkit':
                // Drum kit sounds
                return this.playDrumSound(isMainBeat, isAccent, time, volumeAdjusted);
        }
        
        oscillator.start(time);
        oscillator.stop(time + 0.1);
    }
    
    playDrumSound(isMainBeat, isAccent, time, volume) {
        // Create audio buffer for drum sounds
        const bufferSize = this.audioContext.sampleRate * 0.5; // 0.5 seconds buffer
        const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
        const data = buffer.getChannelData(0);
        
        // Generate different drum sounds based on beat type
        if (isAccent) {
            // Bass drum (kick) - low frequency with quick attack
            const frequency = 60;
            const decay = 0.5;
            for (let i = 0; i < bufferSize; i++) {
                const t = i / this.audioContext.sampleRate;
                data[i] = Math.sin(2 * Math.PI * frequency * t) * Math.exp(-decay * t) * volume;
            }
        } else if (isMainBeat) {
            // Snare drum - noise with some mid frequencies
            const decay = 5;
            for (let i = 0; i < bufferSize; i++) {
                const t = i / this.audioContext.sampleRate;
                data[i] = (Math.random() * 2 - 1) * Math.exp(-decay * t) * volume;
            }
        } else {
            // Hi-hat - high frequency noise with very quick decay
            const decay = 20;
            for (let i = 0; i < bufferSize; i++) {
                const t = i / this.audioContext.sampleRate;
                data[i] = (Math.random() * 2 - 1) * Math.exp(-decay * t) * volume * 0.7;
            }
        }
        
        // Play the drum sound
        const source = this.audioContext.createBufferSource();
        source.buffer = buffer;
        source.connect(this.audioContext.destination);
        source.start(time);
        
        return source;
    }
    
    updateSwingDisplay() {
        let swingText;
        if (this.swingFactor === 0) {
            swingText = "Straight";
        } else if (this.swingFactor <= 0.2) {
            swingText = "Light Swing";
        } else if (this.swingFactor <= 0.35) {
            swingText = "Medium Swing";
        } else {
            swingText = "Heavy Swing";
        }
        this.swingValueEl.textContent = swingText;
    }
    
    toggleTheme() {
        this.isDarkTheme = !this.isDarkTheme;
        document.body.classList.toggle('light-theme');
        
        // Update button text
        this.themeToggle.textContent = this.isDarkTheme ? 'Light Mode' : 'Dark Mode';
    }
    
    togglePracticeTimer() {
        if (this.practiceTimer) {
            // Stop the timer
            clearInterval(this.practiceTimer);
            this.practiceTimer = null;
            this.timerToggleEl.textContent = 'Start Timer';
            
            // Check if this session was long enough to count for streak
            if (this.practiceTimeElapsed >= this.practiceStreak.minSessionTime) {
                this.updatePracticeStreak();
            }
        } else {
            // Start the timer
            this.practiceTimer = setInterval(() => {
                this.practiceTimeElapsed++;
                this.updateTimerDisplay();
            }, 1000);
            this.timerToggleEl.textContent = 'Stop Timer';
        }
    }
    
    updateTimerDisplay() {
        const hours = Math.floor(this.practiceTimeElapsed / 3600);
        const minutes = Math.floor((this.practiceTimeElapsed % 3600) / 60);
        const seconds = this.practiceTimeElapsed % 60;
        
        this.timerDisplayEl.textContent = 
            `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    
    applyRhythmPreset(presetValue) {
        switch(presetValue) {
            case 'rock':
                this.setTempo(120);
                this.beatsPerMeasure = 4;
                this.subdivision = 2;
                this.swingFactor = 0;
                break;
            case 'blues':
                this.setTempo(90);
                this.beatsPerMeasure = 4;
                this.subdivision = 3;
                this.swingFactor = 0.33;
                break;
            case 'jazz':
                this.setTempo(130);
                this.beatsPerMeasure = 4;
                this.subdivision = 2;
                this.swingFactor = 0.4;
                break;
            case 'waltz':
                this.setTempo(110);
                this.beatsPerMeasure = 3;
                this.subdivision = 1;
                this.swingFactor = 0;
                break;
            case 'metal':
                this.setTempo(180);
                this.beatsPerMeasure = 4;
                this.subdivision = 2;
                this.swingFactor = 0;
                break;
        }
        
        // Update UI elements to match preset
        this.tempoSlider.value = this.tempo;
        this.bpmValueEl.textContent = this.tempo;
        this.beatsPerMeasureSelect.value = this.beatsPerMeasure;
        this.subdivisionSelect.value = this.subdivision;
        this.swingSlider.value = this.swingFactor;
        this.updateSwingDisplay();
        this.createBeatVisualizer();
    }
    
    toggleSpeedTrainer() {
        this.speedTrainerActive = !this.speedTrainerActive;
        
        if (this.speedTrainerActive) {
            this.speedTrainerToggle.textContent = 'Disable Speed Trainer';
            document.getElementById('speed-trainer-controls').classList.remove('hidden');
            this.setTempo(this.initialTempo);
        } else {
            this.speedTrainerToggle.textContent = 'Enable Speed Trainer';
            document.getElementById('speed-trainer-controls').classList.add('hidden');
        }
    }
    
    toggleFullscreen() {
        const metronomeElement = document.querySelector('.metronome');
        this.isFullscreen = !this.isFullscreen;
        
        if (this.isFullscreen) {
            metronomeElement.classList.add('fullscreen');
            this.fullscreenButton.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="M5 5h5V3H3v7h2zm5 14H5v-5H3v7h7zm11-5h-2v5h-5v2h7zm-2-4h2V3h-7v2h5z"/></svg>';
        } else {
            metronomeElement.classList.remove('fullscreen');
            this.fullscreenButton.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="M3 8V3h5v2H5v3zm5 13v-2H5v-3H3v5zm11-5v3h-3v2h5v-5zm0-13h-5v2h3v3h2z"/></svg>';
        }
    }
    
    saveCurrentSongToLibrary() {
        const songName = prompt("Enter a name for this song:");
        if (songName) {
            const song = {
                name: songName,
                tempo: this.tempo,
                beatsPerMeasure: this.beatsPerMeasure,
                subdivision: this.subdivision,
                swingFactor: this.swingFactor,
                accentPattern: [...this.accentPattern],
                dynamicsPattern: [...this.dynamicsPattern]
            };
            
            this.songs.push(song);
            this.populateSongLibrary();
        }
    }
    
    populateSongLibrary() {
        this.songLibraryList.innerHTML = '';
        
        this.songs.forEach((song, index) => {
            const songItem = document.createElement('div');
            songItem.className = 'song-item';
            songItem.innerHTML = `
                <span>${song.name} - ${song.tempo} BPM (${song.beatsPerMeasure}/4)</span>
                <div>
                    <button class="load-song" data-index="${index}">Load</button>
                    <button class="delete-song" data-index="${index}">×</button>
                </div>
            `;
            
            this.songLibraryList.appendChild(songItem);
        });
        
        // Add event listeners to load and delete buttons
        document.querySelectorAll('.load-song').forEach(button => {
            button.addEventListener('click', (e) => {
                const index = e.target.getAttribute('data-index');
                this.loadSong(index);
            });
        });
        
        document.querySelectorAll('.delete-song').forEach(button => {
            button.addEventListener('click', (e) => {
                const index = e.target.getAttribute('data-index');
                this.songs.splice(index, 1);
                this.populateSongLibrary();
            });
        });
    }
    
    loadSong(index) {
        const song = this.songs[index];
        
        this.setTempo(song.tempo);
        this.beatsPerMeasure = song.beatsPerMeasure;
        this.beatsPerMeasureSelect.value = song.beatsPerMeasure;
        this.subdivision = song.subdivision;
        this.subdivisionSelect.value = song.subdivision;
        this.swingFactor = song.swingFactor;
        this.swingSlider.value = song.swingFactor;
        
        if (song.accentPattern) {
            this.accentPattern = [...song.accentPattern];
            this.updateAccentPatternUI();
        }
        
        if (song.dynamicsPattern) {
            this.dynamicsPattern = [...song.dynamicsPattern];
            this.updateDynamicsPatternUI();
        }
        
        this.updateSwingDisplay();
        this.createBeatVisualizer();
    }
    
    initializeAccentPattern() {
        this.accentPattern = Array(this.beatsPerMeasure).fill(false);
        this.accentPattern[0] = true; // First beat is accented by default
        this.updateAccentPatternUI();
    }
    
    updateAccentPatternUI() {
        this.accentPatternContainer.innerHTML = '';
        
        for (let i = 0; i < this.beatsPerMeasure; i++) {
            const toggleButton = document.createElement('div');
            toggleButton.className = 'accent-toggle';
            if (this.accentPattern[i]) {
                toggleButton.classList.add('accented');
            }
            
            toggleButton.textContent = i + 1;
            toggleButton.dataset.beat = i;
            
            toggleButton.addEventListener('click', (e) => {
                const beatIndex = parseInt(e.target.dataset.beat);
                this.accentPattern[beatIndex] = !this.accentPattern[beatIndex];
                e.target.classList.toggle('accented');
                this.createBeatVisualizer(); // Update visualizer to show accents
            });
            
            this.accentPatternContainer.appendChild(toggleButton);
        }
    }
    
    initializeDynamicsPattern() {
        this.dynamicsPattern = Array(this.beatsPerMeasure).fill('mezzo-forte');
        this.updateDynamicsPatternUI();
    }
    
    updateDynamicsPatternUI() {
        this.dynamicsPatternContainer.innerHTML = '';
        
        for (let i = 0; i < this.beatsPerMeasure; i++) {
            const beatElement = document.createElement('div');
            beatElement.className = `dynamics-beat ${this.dynamicsPattern[i]}`;
            beatElement.textContent = i + 1;
            beatElement.dataset.beat = i;
            
            beatElement.addEventListener('click', (e) => {
                const beatIndex = parseInt(e.target.dataset.beat);
                // Cycle through dynamics options
                const currentIndex = this.dynamicsTypes.indexOf(this.dynamicsPattern[beatIndex]);
                const nextIndex = (currentIndex + 1) % this.dynamicsTypes.length;
                this.dynamicsPattern[beatIndex] = this.dynamicsTypes[nextIndex];
                this.updateDynamicsPatternUI();
            });
            
            this.dynamicsPatternContainer.appendChild(beatElement);
        }
    }
    
    toggleDynamics() {
        this.dynamicsEnabled = !this.dynamicsEnabled;
        
        if (this.dynamicsEnabled) {
            this.dynamicsToggleButton.textContent = 'Disable Dynamics';
            document.getElementById('dynamics-controls').classList.remove('hidden');
        } else {
            this.dynamicsToggleButton.textContent = 'Enable Dynamics';
            document.getElementById('dynamics-controls').classList.add('hidden');
        }
    }
    
    getDynamicsSymbol(dynamics) {
        switch(dynamics) {
            case 'piano': return 'p';
            case 'mezzo-piano': return 'mp';
            case 'mezzo-forte': return 'mf';
            case 'forte': return 'f';
            default: return 'mf';
        }
    }
    
    addRoutineStage() {
        const stage = {
            tempo: this.tempo,
            duration: 60 // Default 60 seconds per stage
        };
        
        this.practiceRoutine.stages.push(stage);
        this.updateRoutineStagesUI();
    }
    
    updateRoutineStagesUI() {
        this.routineStagesContainer.innerHTML = '';
        
        this.practiceRoutine.stages.forEach((stage, index) => {
            const stageElement = document.createElement('div');
            stageElement.className = 'routine-stage';
            if (this.practiceRoutine.active && this.practiceRoutine.currentStage === index) {
                stageElement.classList.add('active');
            }
            
            const tempoInput = document.createElement('input');
            tempoInput.type = 'number';
            tempoInput.min = 40;
            tempoInput.max = 220;
            tempoInput.value = stage.tempo;
            tempoInput.addEventListener('change', (e) => {
                stage.tempo = parseInt(e.target.value);
            });
            
            const durationInput = document.createElement('input');
            durationInput.type = 'number';
            durationInput.min = 10;
            durationInput.value = stage.duration;
            durationInput.addEventListener('change', (e) => {
                stage.duration = parseInt(e.target.value);
            });
            
            const removeButton = document.createElement('button');
            removeButton.innerHTML = '×';
            removeButton.addEventListener('click', () => {
                this.practiceRoutine.stages.splice(index, 1);
                this.updateRoutineStagesUI();
            });
            
            stageElement.innerHTML = `<div>Stage ${index + 1}</div>`;
            stageElement.appendChild(document.createElement('div')).textContent = 'Tempo:';
            stageElement.appendChild(tempoInput);
            stageElement.appendChild(document.createElement('div')).textContent = 'Duration (s):';
            stageElement.appendChild(durationInput);
            stageElement.appendChild(removeButton);
            
            this.routineStagesContainer.appendChild(stageElement);
        });
    }
    
    togglePracticeRoutine() {
        if (this.practiceRoutine.active) {
            this.practiceRoutine.active = false;
            this.startRoutineButton.textContent = 'Start Routine';
            clearInterval(this.practiceRoutine.timer);
        } else if (this.practiceRoutine.stages.length > 0) {
            this.practiceRoutine.active = true;
            this.startRoutineButton.textContent = 'Stop Routine';
            this.practiceRoutine.currentStage = 0;
            this.startRoutineStage();
        } else {
            alert("Please add stages to your practice routine first.");
        }
    }
    
    startRoutineStage() {
        const stage = this.practiceRoutine.stages[this.practiceRoutine.currentStage];
        this.setTempo(stage.tempo);
        
        if (!this.isPlaying) {
            this.start();
        }
        
        this.practiceRoutine.stageTimeRemaining = stage.duration;
        this.updateRoutineStagesUI();
        
        this.practiceRoutine.timer = setInterval(() => {
            this.practiceRoutine.stageTimeRemaining--;
            
            if (this.practiceRoutine.stageTimeRemaining <= 0) {
                // Move to next stage or end routine
                this.practiceRoutine.currentStage++;
                
                if (this.practiceRoutine.currentStage >= this.practiceRoutine.stages.length) {
                    // End of routine
                    this.togglePracticeRoutine();
                    return;
                }
                
                this.startRoutineStage();
            }
        }, 1000);
    }
    
    toggleNoteDetector() {
        if (this.noteDetector.active) {
            this.stopNoteDetector();
        } else {
            this.startNoteDetector();
        }
    }
    
    async startNoteDetector() {
        try {
            if (!this.noteDetector.audioContext) {
                this.noteDetector.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            }
            
            this.noteDetector.mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
            
            const source = this.noteDetector.audioContext.createMediaStreamSource(this.noteDetector.mediaStream);
            this.noteDetector.analyzer = this.noteDetector.audioContext.createAnalyser();
            this.noteDetector.analyzer.fftSize = 2048;
            source.connect(this.noteDetector.analyzer);
            
            const bufferLength = this.noteDetector.analyzer.frequencyBinCount;
            this.noteDetector.dataArray = new Uint8Array(bufferLength);
            
            this.noteDetector.active = true;
            this.startDetectorButton.textContent = 'Stop Detector';
            
            this.detectNotes();
            this.updateVolumeMeter();
        } catch (err) {
            console.error('Error accessing microphone:', err);
            alert('Could not access microphone. Please check permissions and try again.');
        }
    }
    
    stopNoteDetector() {
        if (this.noteDetector.mediaStream) {
            this.noteDetector.mediaStream.getTracks().forEach(track => track.stop());
        }
        
        this.noteDetector.active = false;
        this.startDetectorButton.textContent = 'Start Detector';
        this.detectedNoteElement.textContent = '-';
    }
    
    detectNotes() {
        if (!this.noteDetector.active) return;
        
        this.noteDetector.analyzer.getByteTimeDomainData(this.noteDetector.dataArray);
        
        // Simple fundamental frequency detection
        const fundamentalFreq = this.autoCorrelate(this.noteDetector.dataArray, this.noteDetector.audioContext.sampleRate);
        
        if (fundamentalFreq > 0) {
            const note = this.getNote(fundamentalFreq);
            this.detectedNoteElement.textContent = note;
            
            // Update tuning indicator
            const cents = this.getCents(fundamentalFreq, note);
            this.updateTuningIndicator(cents);
        }
        
        requestAnimationFrame(() => this.detectNotes());
    }
    
    updateVolumeMeter() {
        if (!this.noteDetector.active) return;
        
        this.noteDetector.analyzer.getByteFrequencyData(this.noteDetector.dataArray);
        
        const volumeMetersEl = document.getElementById('volume-meters');
        if (!volumeMetersEl) return;
        
        // Clear existing bars
        volumeMetersEl.innerHTML = '';
        
        // Create 30 volume bars
        for (let i = 0; i < 30; i++) {
            const bar = document.createElement('div');
            bar.className = 'volume-bar';
            volumeMetersEl.appendChild(bar);
        }
        
        const bars = document.querySelectorAll('.volume-bar');
        
        // Calculate average volume
        let sum = 0;
        for (let i = 0; i < this.noteDetector.dataArray.length; i++) {
            sum += this.noteDetector.dataArray[i];
        }
        const average = sum / this.noteDetector.dataArray.length;
        
        // Adjust volume bars height
        const volumeMultiplier = Math.min(average / 40, 1);
        bars.forEach((bar, i) => {
            const barHeight = Math.max(3, (i + 1) * 2 * volumeMultiplier);
            bar.style.height = `${barHeight}px`;
        });
        
        requestAnimationFrame(() => this.updateVolumeMeter());
    }
    
    autoCorrelate(buffer, sampleRate) {
        // Implementation of autocorrelation for pitch detection
        const bufferSize = buffer.length;
        const correlations = new Array(bufferSize).fill(0);
        
        for (let i = 0; i < bufferSize; i++) {
            for (let j = 0; j < bufferSize - i; j++) {
                correlations[i] += buffer[j] * buffer[j + i];
            }
        }
        
        let maxCorrelation = 0;
        let maxCorrelationIndex = 0;
        
        for (let i = 1; i < bufferSize; i++) {
            if (correlations[i] > maxCorrelation) {
                maxCorrelation = correlations[i];
                maxCorrelationIndex = i;
            }
        }
        
        const fundamentalPeriod = maxCorrelationIndex;
        return fundamentalPeriod > 0 ? sampleRate / fundamentalPeriod : 0;
    }
    
    getNote(frequency) {
        // Guitar note frequencies (in standard tuning)
        const notes = {
            'E2': 82.41,
            'A2': 110.00,
            'D3': 146.83,
            'G3': 196.00,
            'B3': 246.94,
            'E4': 329.63
        };
        
        // Find the closest note
        let closestNote = 'E2';
        let minDiff = Infinity;
        
        for (const [note, noteFreq] of Object.entries(notes)) {
            const diff = Math.abs(frequency - noteFreq);
            if (diff < minDiff) {
                minDiff = diff;
                closestNote = note;
            }
        }
        
        return closestNote;
    }
    
    getCents(frequency, note) {
        // Calculate cents deviation from perfect pitch
        const notes = {
            'E2': 82.41,
            'A2': 110.00,
            'D3': 146.83,
            'G3': 196.00,
            'B3': 246.94,
            'E4': 329.63
        };
        
        const perfect = notes[note];
        return Math.floor(1200 * Math.log2(frequency / perfect));
    }
    
    updateTuningIndicator(cents) {
        const marker = document.querySelector('.tuning-marker');
        if (!marker) return;
        
        // Max deviation we want to show is +/- 50 cents
        const maxDeviation = 50;
        const position = Math.max(-maxDeviation, Math.min(cents, maxDeviation));
        
        // Map position to -100px to 100px range
        const xPos = (position / maxDeviation) * 100;
        marker.style.transform = `translateX(${xPos}px)`;
        
        // Color coding
        if (Math.abs(cents) < 5) {
            marker.style.backgroundColor = '#2ecc71'; // Green for in-tune
        } else if (Math.abs(cents) < 15) {
            marker.style.backgroundColor = '#f39c12'; // Yellow for close
        } else {
            marker.style.backgroundColor = '#e74c3c'; // Red for out of tune
        }
    }
    
    applyRhythmPattern() {
        // Reset accent pattern first
        this.accentPattern = Array(this.beatsPerMeasure).fill(false);
        
        const pattern = this.rhythmPatterns[this.currentRhythmPattern];
        if (!pattern) return;
        
        // Apply the selected rhythm pattern to our accent pattern
        // Adjust for the current time signature
        const patternLength = pattern.length;
        const measureLength = this.beatsPerMeasure * this.subdivision;
        
        // Calculate how many times to repeat the pattern to fill the measure
        const repetitions = Math.ceil(measureLength / patternLength);
        
        for (let i = 0; i < measureLength; i++) {
            const patternIndex = i % patternLength;
            if (pattern[patternIndex] === 1 && i % this.subdivision === 0) {
                const mainBeatIndex = Math.floor(i / this.subdivision);
                if (mainBeatIndex < this.beatsPerMeasure) {
                    this.accentPattern[mainBeatIndex] = true;
                }
            }
        }
        
        this.updateAccentPatternUI();
        this.createBeatVisualizer();
    }
    
    togglePracticeTimer() {
        if (this.practiceTimer) {
            // Stop the timer
            clearInterval(this.practiceTimer);
            this.practiceTimer = null;
            this.timerToggleEl.textContent = 'Start Timer';
            
            // Check if this session was long enough to count for streak
            if (this.practiceTimeElapsed >= this.practiceStreak.minSessionTime) {
                this.updatePracticeStreak();
            }
        } else {
            // Start the timer
            this.practiceTimer = setInterval(() => {
                this.practiceTimeElapsed++;
                this.updateTimerDisplay();
            }, 1000);
            this.timerToggleEl.textContent = 'Stop Timer';
        }
    }
    
    updatePracticeStreak() {
        const today = new Date().toLocaleDateString();
        
        // If this is the first practice
        if (!this.practiceStreak.lastPracticeDate) {
            this.practiceStreak.current = 1;
            this.practiceStreak.lastPracticeDate = today;
            this.practiceStreak.history.push(today);
        } 
        // If already practiced today
        else if (this.practiceStreak.lastPracticeDate === today) {
            // Don't increment streak, but update history
            this.practiceStreak.history[this.practiceStreak.history.length - 1] = today;
        } 
        // If practiced yesterday
        else {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toLocaleDateString();
            
            if (this.practiceStreak.lastPracticeDate === yesterdayStr) {
                // Continue the streak
                this.practiceStreak.current++;
            } else {
                // Streak broken, start over
                this.practiceStreak.current = 1;
            }
            
            this.practiceStreak.lastPracticeDate = today;
            this.practiceStreak.history.push(today);
        }
        
        // Update the UI
        this.updateStreakDisplay();
        
        // Save streak data to localStorage
        this.saveStreakData();
    }
    
    updateStreakDisplay() {
        if (this.streakCounterEl) {
            this.streakCounterEl.textContent = this.practiceStreak.current;
            
            // Add animation for visual feedback
            this.streakCounterEl.classList.add('streak-updated');
            setTimeout(() => {
                this.streakCounterEl.classList.remove('streak-updated');
            }, 1000);
        }
    }
    
    saveStreakData() {
        const streakData = {
            current: this.practiceStreak.current,
            lastPracticeDate: this.practiceStreak.lastPracticeDate,
            history: this.practiceStreak.history
        };
        
        localStorage.setItem('guitarMetronomeStreak', JSON.stringify(streakData));
    }
    
    loadStreakData() {
        const savedStreak = localStorage.getItem('guitarMetronomeStreak');
        if (savedStreak) {
            const streakData = JSON.parse(savedStreak);
            this.practiceStreak.current = streakData.current;
            this.practiceStreak.lastPracticeDate = streakData.lastPracticeDate;
            this.practiceStreak.history = streakData.history;
            this.updateStreakDisplay();
        }
    }
    
    savePreset() {
        const presetName = this.presetNameInput.value.trim();
        if (!presetName) {
            alert("Please enter a name for your preset");
            return;
        }
        
        const preset = {
            name: presetName,
            tempo: this.tempo,
            beatsPerMeasure: this.beatsPerMeasure,
            subdivision: this.subdivision,
            swingFactor: this.swingFactor,
            soundType: this.soundType,
            accentPattern: [...this.accentPattern],
            rhythmPattern: this.currentRhythmPattern
        };
        
        this.presets.push(preset);
        this.presetNameInput.value = '';
        this.savePresetsToStorage();
        this.displayPresets();
    }
    
    savePresetsToStorage() {
        localStorage.setItem('guitarMetronomePresets', JSON.stringify(this.presets));
    }
    
    loadPresetsFromStorage() {
        const savedPresets = localStorage.getItem('guitarMetronomePresets');
        if (savedPresets) {
            this.presets = JSON.parse(savedPresets);
            this.displayPresets();
        }
    }
    
    displayPresets() {
        this.presetsContainer.innerHTML = '';
        
        this.presets.forEach((preset, index) => {
            const presetEl = document.createElement('div');
            presetEl.className = 'preset-item';
            presetEl.innerHTML = `
                <span>${preset.name}</span>
                <div>
                    <button class="load-preset" data-index="${index}">Load</button>
                    <button class="delete-preset" data-index="${index}">×</button>
                </div>
            `;
            
            this.presetsContainer.appendChild(presetEl);
        });
        
        // Add event listeners to buttons
        document.querySelectorAll('.load-preset').forEach(button => {
            button.addEventListener('click', (e) => {
                const index = e.target.getAttribute('data-index');
                this.loadPreset(index);
            });
        });
        
        document.querySelectorAll('.delete-preset').forEach(button => {
            button.addEventListener('click', (e) => {
                const index = e.target.getAttribute('data-index');
                this.deletePreset(index);
            });
        });
    }
    
    loadPreset(index) {
        const preset = this.presets[index];
        
        this.setTempo(preset.tempo);
        this.beatsPerMeasure = preset.beatsPerMeasure;
        this.beatsPerMeasureSelect.value = preset.beatsPerMeasure;
        this.subdivision = preset.subdivision;
        this.subdivisionSelect.value = preset.subdivision;
        this.swingFactor = preset.swingFactor;
        this.swingSlider.value = preset.swingFactor;
        
        // Set sound type
        document.querySelectorAll('input[name="sound"]').forEach(radio => {
            if (radio.value === preset.soundType) {
                radio.checked = true;
                this.soundType = preset.soundType;
            }
        });
        
        // Set accent pattern
        if (preset.accentPattern) {
            this.accentPattern = [...preset.accentPattern];
        }
        
        // Set rhythm pattern
        if (preset.rhythmPattern) {
            this.currentRhythmPattern = preset.rhythmPattern;
            this.rhythmPatternSelect.value = preset.rhythmPattern;
        }
        
        this.updateSwingDisplay();
        this.updateAccentPatternUI();
        this.createBeatVisualizer();
    }
    
    deletePreset(index) {
        if (confirm('Are you sure you want to delete this preset?')) {
            this.presets.splice(index, 1);
            this.savePresetsToStorage();
            this.displayPresets();
        }
    }
}

// Initialize the metronome when the page is loaded
document.addEventListener('DOMContentLoaded', () => {
    const metronome = new GuitarMetronome();
});