/**
 * SynapseAI Audio Visualizer & Voice Recorder Engine
 */

class AudioVisualizer {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.canvasCtx = this.canvas ? this.canvas.getContext('2d') : null;
    this.audioCtx = null;
    this.analyser = null;
    this.mediaStream = null;
    this.mediaRecorder = null;
    this.audioChunks = [];
    this.animId = null;
    this.isRecording = false;
    this.timerInterval = null;
    this.secondsElapsed = 0;
    
    // Draw initial idle wave
    this.drawIdleWave();
  }

  drawIdleWave() {
    if (!this.canvasCtx) return;
    const width = this.canvas.width;
    const height = this.canvas.height;
    
    this.canvasCtx.clearRect(0, 0, width, height);
    this.canvasCtx.fillStyle = '#0F172A';
    this.canvasCtx.fillRect(0, 0, width, height);

    // Draw baseline center line with subtle glow
    this.canvasCtx.beginPath();
    this.canvasCtx.moveTo(0, height / 2);
    for (let x = 0; x < width; x += 10) {
      const y = (height / 2) + Math.sin(x * 0.05) * 4;
      this.canvasCtx.lineTo(x, y);
    }
    this.canvasCtx.strokeStyle = 'rgba(255, 94, 98, 0.4)';
    this.canvasCtx.lineWidth = 2;
    this.canvasCtx.stroke();
  }

  async startRecording(onTimerUpdate) {
    try {
      this.audioChunks = [];
      this.mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioContextClass();
      this.analyser = this.audioCtx.createAnalyser();
      this.analyser.fftSize = 128;
      
      const source = this.audioCtx.createMediaStreamSource(this.mediaStream);
      source.connect(this.analyser);

      this.mediaRecorder = new MediaRecorder(this.mediaStream);
      this.mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          this.audioChunks.push(e.data);
        }
      };

      this.mediaRecorder.start(100);
      this.isRecording = true;
      this.secondsElapsed = 0;

      // Start timer
      if (this.timerInterval) clearInterval(this.timerInterval);
      this.timerInterval = setInterval(() => {
        this.secondsElapsed++;
        const mins = String(Math.floor(this.secondsElapsed / 60)).padStart(2, '0');
        const secs = String(this.secondsElapsed % 60).padStart(2, '0');
        if (onTimerUpdate) onTimerUpdate(`${mins}:${secs}`);
      }, 1000);

      // Start animation loop
      this.visualize();
      return true;
    } catch (err) {
      console.warn("Microphone access unavailable or denied:", err);
      // Fallback simulated recording mode
      this.startSimulatedRecording(onTimerUpdate);
      return true;
    }
  }

  startSimulatedRecording(onTimerUpdate) {
    this.isRecording = true;
    this.secondsElapsed = 0;
    if (this.timerInterval) clearInterval(this.timerInterval);
    this.timerInterval = setInterval(() => {
      this.secondsElapsed++;
      const mins = String(Math.floor(this.secondsElapsed / 60)).padStart(2, '0');
      const secs = String(this.secondsElapsed % 60).padStart(2, '0');
      if (onTimerUpdate) onTimerUpdate(`${mins}:${secs}`);
    }, 1000);

    // Simulated wave
    const renderSim = () => {
      if (!this.isRecording) return;
      const width = this.canvas.width;
      const height = this.canvas.height;
      this.canvasCtx.fillStyle = '#0F172A';
      this.canvasCtx.fillRect(0, 0, width, height);

      const bufferLength = 32;
      const barWidth = (width / bufferLength) * 0.8;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        const barHeight = (Math.sin(Date.now() * 0.008 + i * 0.4) * 0.5 + 0.5) * 70 + 10;
        const grad = this.canvasCtx.createLinearGradient(0, height, 0, 0);
        grad.addColorStop(0, '#FF5E62');
        grad.addColorStop(0.5, '#FFA07A');
        grad.addColorStop(1, '#8B5CF6');

        this.canvasCtx.fillStyle = grad;
        this.canvasCtx.fillRect(x, height / 2 - barHeight / 2, barWidth, barHeight);
        x += barWidth + 4;
      }
      this.animId = requestAnimationFrame(renderSim);
    };
    renderSim();
  }

  visualize() {
    if (!this.analyser || !this.canvasCtx) return;
    const bufferLength = this.analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    const width = this.canvas.width;
    const height = this.canvas.height;

    const draw = () => {
      if (!this.isRecording) return;
      this.animId = requestAnimationFrame(draw);
      this.analyser.getByteFrequencyData(dataArray);

      this.canvasCtx.fillStyle = '#0F172A';
      this.canvasCtx.fillRect(0, 0, width, height);

      const barWidth = (width / bufferLength) * 1.5;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        const barHeight = (dataArray[i] / 255) * (height * 0.85);
        const grad = this.canvasCtx.createLinearGradient(0, height, 0, 0);
        grad.addColorStop(0, '#FF5E62');
        grad.addColorStop(0.5, '#FFA07A');
        grad.addColorStop(1, '#8B5CF6');

        this.canvasCtx.fillStyle = grad;
        this.canvasCtx.fillRect(x, (height / 2) - (barHeight / 2), barWidth, barHeight || 4);
        x += barWidth + 3;
      }
    };
    draw();
  }

  stopRecording() {
    return new Promise((resolve) => {
      this.isRecording = false;
      if (this.timerInterval) {
        clearInterval(this.timerInterval);
        this.timerInterval = null;
      }
      if (this.animId) {
        cancelAnimationFrame(this.animId);
      }

      if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
        this.mediaRecorder.onstop = () => {
          const audioBlob = new Blob(this.audioChunks, { type: 'audio/webm' });
          if (this.mediaStream) {
            this.mediaStream.getTracks().forEach(track => track.stop());
          }
          if (this.audioCtx) {
            this.audioCtx.close();
          }
          this.drawIdleWave();
          resolve(audioBlob);
        };
        this.mediaRecorder.stop();
      } else {
        // Fallback mock audio blob
        const mockBlob = new Blob(["mock_live_recorded_audio"], { type: 'audio/webm' });
        this.drawIdleWave();
        resolve(mockBlob);
      }
    });
  }

  cancelRecording() {
    this.isRecording = false;
    if (this.timerInterval) clearInterval(this.timerInterval);
    if (this.animId) cancelAnimationFrame(this.animId);
    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach(track => track.stop());
    }
    if (this.audioCtx) this.audioCtx.close();
    this.drawIdleWave();
  }
}

window.AudioVisualizer = AudioVisualizer;
