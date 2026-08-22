/**
 * SynapseAI - Client Application Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  // App State
  const state = {
    activeInputTab: 'uploadTab',
    selectedFile: null,
    selectedSampleId: null,
    recordedBlob: null,
    activeProvider: localStorage.getItem('synapse_provider') || 'groq',
    groqApiKey: localStorage.getItem('synapse_groq_key') || '',
    geminiApiKey: localStorage.getItem('synapse_gemini_key') || '',
    currentMeeting: null,
    history: [],
    samples: []
  };

  // DOM Elements
  const dropZone = document.getElementById('dropZone');
  const audioFileInput = document.getElementById('audioFileInput');
  const selectedFileInfo = document.getElementById('selectedFileInfo');
  const selectedFileName = document.getElementById('selectedFileName');
  const selectedFileSize = document.getElementById('selectedFileSize');
  const btnRemoveFile = document.getElementById('btnRemoveFile');

  const btnStartRecord = document.getElementById('btnStartRecord');
  const btnStopRecord = document.getElementById('btnStopRecord');
  const btnCancelRecord = document.getElementById('btnCancelRecord');
  const recordBtnLabel = document.getElementById('recordBtnLabel');
  const recordTimer = document.getElementById('recordTimer');
  const recordStatus = document.getElementById('recordStatus');

  const transcriptTextInput = document.getElementById('transcriptTextInput');
  const transcriptWordCount = document.getElementById('transcriptWordCount');
  const btnClearText = document.getElementById('btnClearText');
  const samplesContainer = document.getElementById('samplesContainer');

  const btnProcessMeeting = document.getElementById('btnProcessMeeting');
  const processingCard = document.getElementById('processingCard');
  const processingStepText = document.getElementById('processingStepText');
  const resultsSection = document.getElementById('resultsSection');

  // Nav & Modals
  const providerBadge = document.getElementById('providerBadge');
  const currentProviderLabel = document.getElementById('currentProviderLabel');
  const footerEngineName = document.getElementById('footerEngineName');
  const btnToggleHistory = document.getElementById('btnToggleHistory');
  const historyCountBadge = document.getElementById('historyCountBadge');
  const historyDrawer = document.getElementById('historyDrawer');
  const historyBackdrop = document.getElementById('historyBackdrop');
  const btnCloseHistory = document.getElementById('btnCloseHistory');
  const historyListContainer = document.getElementById('historyListContainer');
  const historySearchInput = document.getElementById('historySearchInput');

  const btnSettingsModal = document.getElementById('btnSettingsModal');
  const settingsModal = document.getElementById('settingsModal');
  const btnSaveSettings = document.getElementById('btnSaveSettings');
  const groqApiKeyInput = document.getElementById('groqApiKeyInput');
  const geminiApiKeyInput = document.getElementById('geminiApiKeyInput');

  const btnFreeAiGuide = document.getElementById('btnFreeAiGuide');
  const freeAiModal = document.getElementById('freeAiModal');

  // Copilot Elements
  const copilotForm = document.getElementById('copilotForm');
  const copilotInput = document.getElementById('copilotInput');
  const copilotMessages = document.getElementById('copilotMessages');
  const btnClearChat = document.getElementById('btnClearChat');

  // Action item Modal
  const addTaskModal = document.getElementById('addTaskModal');
  const addTaskForm = document.getElementById('addTaskForm');
  const btnOpenAddTaskModal = document.getElementById('btnOpenAddTaskModal');

  // Visualizer Instance
  let visualizer = null;
  if (document.getElementById('visualizerCanvas')) {
    visualizer = new window.AudioVisualizer('visualizerCanvas');
  }

  // Toast Notification
  function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    const icon = type === 'success' ? 'fa-circle-check' : type === 'error' ? 'fa-triangle-exclamation' : 'fa-circle-info';
    toast.innerHTML = `<i class="fa-solid ${icon}" style="color: ${type === 'success' ? 'var(--accent-mint)' : type === 'error' ? 'var(--accent-rose)' : 'var(--primary-coral)'}"></i> <span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = '0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  // Initialize UI & Settings
  async function initSettings() {
    groqApiKeyInput.value = state.groqApiKey;
    geminiApiKeyInput.value = state.geminiApiKey;

    try {
      const res = await fetch('/api/config');
      if (res.ok) {
        const config = await res.json();
        if (config.groq_configured && !state.groqApiKey) {
          state.groqConfiguredOnServer = true;
          if (!localStorage.getItem('synapse_provider')) {
            state.activeProvider = 'groq';
          }
        }
      }
    } catch (e) {
      console.warn("Could not fetch server config:", e);
    }
    
    // Set active radio
    const radio = document.querySelector(`input[name="aiProvider"][value="${state.activeProvider}"]`);
    if (radio) radio.checked = true;

    updateProviderDisplay();
  }

  function updateProviderDisplay() {
    let name = 'Groq Whisper + LLM (Free & Ultra-Fast)';
    if (state.activeProvider === 'gemini') {
      name = 'Google Gemini 2.0 Flash (Free Tier)';
    } else if (state.activeProvider === 'demo') {
      name = 'Built-in Smart Offline Engine';
    }
    currentProviderLabel.textContent = `AI: ${state.activeProvider.toUpperCase()}`;
    footerEngineName.textContent = name;

    document.querySelectorAll('.provider-option-card').forEach(card => {
      card.classList.toggle('active', card.dataset.provider === state.activeProvider);
    });
  }

  // Input Tab Switching
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const tabId = btn.dataset.tab;
      const pane = document.getElementById(tabId);
      if (pane) pane.classList.add('active');
      state.activeInputTab = tabId;
    });
  });

  // Dashboard Tab Switching
  document.querySelectorAll('.dash-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.dash-tab').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.dash-pane').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const dashId = btn.dataset.dash;
      const pane = document.getElementById(dashId);
      if (pane) pane.classList.add('active');
    });
  });

  // Drag & Drop File Upload
  ['dragenter', 'dragover'].forEach(name => {
    dropZone.addEventListener(name, (e) => {
      e.preventDefault();
      dropZone.classList.add('drag-over');
    });
  });

  ['dragleave', 'drop'].forEach(name => {
    dropZone.addEventListener(name, (e) => {
      e.preventDefault();
      dropZone.classList.remove('drag-over');
    });
  });

  dropZone.addEventListener('drop', (e) => {
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelected(e.dataTransfer.files[0]);
    }
  });

  audioFileInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelected(e.target.files[0]);
    }
  });

  function handleFileSelected(file) {
    state.selectedFile = file;
    state.selectedSampleId = null;
    selectedFileName.textContent = file.name;
    const mb = (file.size / (1024 * 1024)).toFixed(2);
    selectedFileSize.textContent = `${mb} MB • Audio File Ready`;
    selectedFileInfo.classList.remove('hidden');
    showToast(`Loaded "${file.name}"`, 'success');
  }

  btnRemoveFile.addEventListener('click', () => {
    state.selectedFile = null;
    audioFileInput.value = '';
    selectedFileInfo.classList.add('hidden');
  });

  // Live Microphone Recording
  btnStartRecord.addEventListener('click', async () => {
    if (!visualizer) return;
    if (!visualizer.isRecording) {
      const ok = await visualizer.startRecording((timeStr) => {
        recordTimer.textContent = timeStr;
      });
      if (ok) {
        btnStartRecord.classList.add('recording');
        recordBtnLabel.textContent = 'Recording in progress...';
        recordStatus.textContent = 'Listening to your microphone... Speak clearly';
        btnStopRecord.classList.remove('hidden');
        btnCancelRecord.classList.remove('hidden');
      }
    }
  });

  btnStopRecord.addEventListener('click', async () => {
    if (!visualizer) return;
    const audioBlob = await visualizer.stopRecording();
    state.recordedBlob = audioBlob;
    btnStartRecord.classList.remove('recording');
    recordBtnLabel.textContent = 'Start New Recording';
    recordStatus.textContent = 'Recording captured successfully! Ready to summarize.';
    btnStopRecord.classList.add('hidden');
    btnCancelRecord.classList.add('hidden');
    showToast('Recorded speech captured! Click Summarize Meeting.', 'success');
  });

  btnCancelRecord.addEventListener('click', () => {
    if (!visualizer) return;
    visualizer.cancelRecording();
    state.recordedBlob = null;
    btnStartRecord.classList.remove('recording');
    recordBtnLabel.textContent = 'Start Recording';
    recordTimer.textContent = '00:00';
    recordStatus.textContent = 'Recording cancelled.';
    btnStopRecord.classList.add('hidden');
    btnCancelRecord.classList.add('hidden');
  });

  // Paste Text word counter
  transcriptTextInput.addEventListener('input', () => {
    const text = transcriptTextInput.value.trim();
    const words = text ? text.split(/\s+/).length : 0;
    transcriptWordCount.textContent = `${words} words`;
  });

  btnClearText.addEventListener('click', () => {
    transcriptTextInput.value = '';
    transcriptWordCount.textContent = '0 words';
  });

  // Load Samples from API
  async function fetchSamples() {
    try {
      const res = await fetch('/api/sample-meetings');
      if (res.ok) {
        state.samples = await res.json();
        renderSampleCards(state.samples);
      }
    } catch (err) {
      console.warn("Failed to load sample meetings:", err);
    }
  }

  function renderSampleCards(samples) {
    samplesContainer.innerHTML = '';
    samples.forEach(sample => {
      const card = document.createElement('div');
      card.className = `sample-card ${state.selectedSampleId === sample.id ? 'selected' : ''}`;
      card.innerHTML = `
        <div class="sample-card-header">
          <h4 class="sample-title">${sample.title}</h4>
          <span class="sample-duration"><i class="fa-regular fa-clock"></i> ${sample.duration}</span>
        </div>
        <p class="sample-desc">${sample.executiveSummary}</p>
        <div class="sample-card-footer">
          <span><i class="fa-solid fa-users"></i> ${sample.speakers ? sample.speakers.length : 3} Speakers</span>
          <span class="sample-select-badge">Select Preset <i class="fa-solid fa-arrow-right"></i></span>
        </div>
      `;
      card.addEventListener('click', () => {
        document.querySelectorAll('.sample-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        state.selectedSampleId = sample.id;
        state.selectedFile = null;
        selectedFileInfo.classList.add('hidden');
        showToast(`Selected "${sample.title}" preset`, 'info');
      });
      samplesContainer.appendChild(card);
    });
  }

  // Meeting History
  async function fetchHistory() {
    try {
      const res = await fetch('/api/history');
      if (res.ok) {
        state.history = await res.json();
        historyCountBadge.textContent = state.history.length;
        renderHistoryList(state.history);
      }
    } catch (err) {
      console.warn("Failed to load history:", err);
    }
  }

  function renderHistoryList(history) {
    historyListContainer.innerHTML = '';
    if (!history || history.length === 0) {
      historyListContainer.innerHTML = '<p style="text-align:center; color:var(--text-muted); padding:30px;">No meeting records found.</p>';
      return;
    }
    history.forEach(item => {
      const card = document.createElement('div');
      card.className = 'history-item-card';
      card.innerHTML = `
        <div class="history-item-top">
          <h4 class="history-item-title">${item.title}</h4>
        </div>
        <div class="history-item-meta">
          <span><i class="fa-regular fa-calendar"></i> ${item.date} • ${item.duration}</span>
          <span style="color:var(--accent-mint); font-weight:700;"><i class="fa-solid fa-square-check"></i> ${item.actionItems ? item.actionItems.filter(a => a.completed).length : 0}/${item.actionItems ? item.actionItems.length : 0}</span>
        </div>
      `;
      card.addEventListener('click', () => {
        state.currentMeeting = item;
        renderMeetingDashboard(item);
        closeHistoryDrawer();
        showToast(`Loaded "${item.title}"`, 'info');
      });
      historyListContainer.appendChild(card);
    });
  }

  // History Drawer Toggles
  btnToggleHistory.addEventListener('click', () => {
    historyDrawer.classList.add('open');
    historyBackdrop.classList.add('open');
  });

  function closeHistoryDrawer() {
    historyDrawer.classList.remove('open');
    historyBackdrop.classList.remove('open');
  }

  btnCloseHistory.addEventListener('click', closeHistoryDrawer);
  historyBackdrop.addEventListener('click', closeHistoryDrawer);

  historySearchInput.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    const filtered = state.history.filter(m => 
      m.title.toLowerCase().includes(q) || 
      (m.executiveSummary && m.executiveSummary.toLowerCase().includes(q))
    );
    renderHistoryList(filtered);
  });

  // Settings Modal Handlers
  providerBadge.addEventListener('click', () => settingsModal.classList.remove('hidden'));
  btnSettingsModal.addEventListener('click', () => settingsModal.classList.remove('hidden'));

  document.querySelectorAll('input[name="aiProvider"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      state.activeProvider = e.target.value;
      updateProviderDisplay();
    });
  });

  btnSaveSettings.addEventListener('click', () => {
    state.groqApiKey = groqApiKeyInput.value.trim();
    state.geminiApiKey = geminiApiKeyInput.value.trim();
    
    localStorage.setItem('synapse_provider', state.activeProvider);
    localStorage.setItem('synapse_groq_key', state.groqApiKey);
    localStorage.setItem('synapse_gemini_key', state.geminiApiKey);

    updateProviderDisplay();
    settingsModal.classList.add('hidden');
    showToast('AI Settings saved successfully!', 'success');
  });

  // Free AI Guide Modal
  btnFreeAiGuide.addEventListener('click', () => freeAiModal.classList.remove('hidden'));

  // Main Meeting Processing Pipeline
  btnProcessMeeting.addEventListener('click', async () => {
    let payload = {
      provider: state.activeProvider,
      api_key: state.activeProvider === 'groq' ? state.groqApiKey : state.activeProvider === 'gemini' ? state.geminiApiKey : null
    };

    // Step 1: Check inputs
    if (state.activeInputTab === 'uploadTab' && state.selectedFile) {
      // First upload audio file
      startProcessingUI();
      try {
        updateStep(1, 'Uploading audio recording...');
        const formData = new FormData();
        formData.append('file', state.selectedFile);
        const uploadRes = await fetch('/api/upload', { method: 'POST', body: formData });
        if (!uploadRes.ok) {
          const err = await uploadRes.json();
          throw new Error(err.detail || 'Audio upload failed');
        }
        const uploadData = await uploadRes.json();
        payload.audio_filename = uploadData.filename;
      } catch (err) {
        hideProcessingUI();
        showToast(err.message, 'error');
        return;
      }
    } else if (state.activeInputTab === 'recordTab' && state.recordedBlob) {
      startProcessingUI();
      try {
        updateStep(1, 'Saving voice recording...');
        const formData = new FormData();
        formData.append('file', state.recordedBlob, 'live_recording.webm');
        const uploadRes = await fetch('/api/upload', { method: 'POST', body: formData });
        if (!uploadRes.ok) throw new Error('Failed to upload recorded audio');
        const uploadData = await uploadRes.json();
        payload.audio_filename = uploadData.filename;
      } catch (err) {
        hideProcessingUI();
        showToast(err.message, 'error');
        return;
      }
    } else if (state.activeInputTab === 'pasteTab') {
      const text = transcriptTextInput.value.trim();
      if (!text) {
        showToast('Please paste meeting notes or transcript dialogue.', 'error');
        return;
      }
      startProcessingUI();
      payload.transcript_text = text;
    } else if (state.activeInputTab === 'samplesTab' || state.selectedSampleId) {
      if (!state.selectedSampleId && state.samples.length > 0) {
        state.selectedSampleId = state.samples[0].id;
      }
      startProcessingUI();
      payload.sample_id = state.selectedSampleId;
    } else {
      // Default: If nothing provided, use the first sample preset gracefully!
      if (state.samples.length > 0) {
        startProcessingUI();
        payload.sample_id = state.samples[0].id;
      } else {
        showToast('Please upload an audio file or select a sample meeting.', 'error');
        return;
      }
    }

    // Step 2 & 3: Run processing API
    try {
      updateStep(2, 'Transcribing speech with Whisper ASR...');
      await new Promise(r => setTimeout(r, 600));

      updateStep(3, 'Extracting decisions & action items with AI...');
      const processRes = await fetch('/api/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!processRes.ok) {
        const err = await processRes.json();
        throw new Error(err.detail || 'Meeting processing failed');
      }

      const meetingData = await processRes.json();
      updateStep(4, 'Meeting Intelligence Ready!');
      await new Promise(r => setTimeout(r, 400));

      state.currentMeeting = meetingData;
      renderMeetingDashboard(meetingData);
      fetchHistory(); // refresh history list
      hideProcessingUI();
      showToast('Meeting intelligence generated successfully!', 'success');

      // Scroll smoothly to results
      resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

    } catch (err) {
      hideProcessingUI();
      showToast(err.message, 'error');
    }
  });

  function startProcessingUI() {
    processingCard.classList.remove('hidden');
    resultsSection.classList.add('hidden');
    btnProcessMeeting.disabled = true;
    btnProcessMeeting.style.opacity = '0.6';
    updateStep(1, 'Ingesting Audio & Analyzing Waveforms...');
  }

  function hideProcessingUI() {
    processingCard.classList.add('hidden');
    btnProcessMeeting.disabled = false;
    btnProcessMeeting.style.opacity = '1';
  }

  function updateStep(stepNum, text) {
    processingStepText.textContent = text;
    for (let i = 1; i <= 4; i++) {
      const step = document.getElementById(`step${i}`);
      const line = document.getElementById(`line${i}`);
      if (i < stepNum) {
        step.className = 'step-item completed';
        if (line) line.className = 'step-line active';
      } else if (i === stepNum) {
        step.className = 'step-item active';
        if (line) line.className = 'step-line';
      } else {
        step.className = 'step-item';
        if (line) line.className = 'step-line';
      }
    }
  }

  // Render Full Dashboard
  function renderMeetingDashboard(meeting) {
    resultsSection.classList.remove('hidden');

    // Header metadata
    document.getElementById('meetingTitle').textContent = meeting.title || '🎯 Team Sync';
    document.getElementById('metaDate').textContent = meeting.date || '2026-08-22';
    document.getElementById('metaDuration').textContent = meeting.duration || '15m';
    document.getElementById('metaWords').textContent = `${meeting.wordCount || 1200} words`;

    const sentimentBadge = document.getElementById('metaSentimentBadge');
    sentimentBadge.innerHTML = `<i class="fa-solid fa-smile-beam"></i> ${meeting.sentiment || 'Productive'} (${meeting.sentimentScore || 90}%)`;

    // Speakers list
    const speakersContainer = document.getElementById('speakersContainer');
    speakersContainer.innerHTML = '';
    (meeting.speakers || ['Speaker 1', 'Speaker 2']).forEach(speaker => {
      const chip = document.createElement('div');
      chip.className = 'speaker-chip';
      const initials = speaker.split(' ').map(n => n[0]).slice(0, 2).join('');
      chip.innerHTML = `
        <span class="speaker-chip-avatar">${initials}</span>
        <span>${speaker}</span>
      `;
      speakersContainer.appendChild(chip);
    });

    // Executive Summary
    document.getElementById('executiveSummaryText').textContent = meeting.executiveSummary || 'No summary available.';

    // Topics Timeline
    const topicsContainer = document.getElementById('topicsTimelineContainer');
    topicsContainer.innerHTML = '';
    (meeting.topics || []).forEach(topic => {
      const row = document.createElement('div');
      row.className = 'topic-row';
      row.innerHTML = `
        <span class="topic-name"><i class="fa-solid fa-circle-notch"></i> ${topic.name}</span>
        <span class="topic-time-badge">${topic.time}</span>
      `;
      topicsContainer.appendChild(row);
    });

    // Key Decisions
    const decisionsContainer = document.getElementById('decisionsListContainer');
    decisionsContainer.innerHTML = '';
    const decisions = meeting.keyDecisions || [];
    document.getElementById('decisionsCountBadge').textContent = decisions.length;
    
    decisions.forEach(kd => {
      const card = document.createElement('div');
      card.className = 'decision-item-card';
      const impactClass = kd.impact === 'Critical' ? 'impact-critical' : kd.impact === 'High Impact' ? 'impact-high' : 'impact-medium';
      card.innerHTML = `
        <div class="decision-card-top">
          <h4 class="decision-title">${kd.decision}</h4>
          <span class="impact-badge ${impactClass}">${kd.impact}</span>
        </div>
        <p class="decision-rationale"><strong>Rationale:</strong> ${kd.rationale}</p>
      `;
      decisionsContainer.appendChild(card);
    });

    // Action Items Tracker
    renderActionItemsList(meeting.actionItems || []);

    // Transcript Dialogue
    renderTranscriptList(meeting.transcript || []);

    // Reset Copilot Messages
    copilotMessages.innerHTML = `
      <div class="copilot-msg bot">
        <div class="msg-bubble">
          👋 Hi! I'm your Meeting Copilot for <strong>"${meeting.title}"</strong>. Ask me anything about deadlines, decisions, or speaker dialogue!
        </div>
      </div>
    `;
  }

  function renderActionItemsList(items) {
    const actionsContainer = document.getElementById('actionItemsListContainer');
    actionsContainer.innerHTML = '';
    document.getElementById('actionsCountBadge').textContent = items.length;

    items.forEach(item => {
      const card = document.createElement('div');
      card.className = `action-item-card ${item.completed ? 'completed' : ''}`;
      const priorityClass = item.priority === 'High' ? 'priority-high' : item.priority === 'Medium' ? 'priority-medium' : 'priority-low';
      
      card.innerHTML = `
        <input type="checkbox" class="action-checkbox" ${item.completed ? 'checked' : ''} data-id="${item.id}">
        <div class="action-details">
          <p class="action-task-text">${item.task}</p>
          <div class="action-meta-row">
            <span class="assignee-badge"><i class="fa-solid fa-user-circle"></i> ${item.assignee}</span>
            <span class="priority-pill ${priorityClass}">${item.priority} Priority</span>
            <span class="due-date-tag"><i class="fa-regular fa-calendar-check"></i> Due: ${item.dueDate}</span>
          </div>
        </div>
      `;

      const checkbox = card.querySelector('.action-checkbox');
      checkbox.addEventListener('change', async (e) => {
        const isChecked = e.target.checked;
        item.completed = isChecked;
        card.classList.toggle('completed', isChecked);

        // Update on backend
        if (state.currentMeeting && state.currentMeeting.id) {
          try {
            await fetch(`/api/history/${state.currentMeeting.id}/action-items`, {
              method: 'PATCH',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ item_id: item.id, completed: isChecked })
            });
            showToast(isChecked ? 'Task marked complete! 🎉' : 'Task reopened', 'success');
          } catch (err) {
            console.warn("Failed to persist action item status:", err);
          }
        }
      });

      actionsContainer.appendChild(card);
    });
  }

  function renderTranscriptList(dialogue) {
    const transcriptContainer = document.getElementById('transcriptDialogueContainer');
    transcriptContainer.innerHTML = '';
    if (!dialogue || dialogue.length === 0) {
      transcriptContainer.innerHTML = '<p style="color:var(--text-muted); padding:20px;">No transcript lines available.</p>';
      return;
    }

    dialogue.forEach(line => {
      const row = document.createElement('div');
      row.className = 'transcript-row';
      row.innerHTML = `
        <span class="transcript-time">${line.time || '00:00'}</span>
        <div class="transcript-body">
          <h5 class="transcript-speaker">${line.speaker}</h5>
          <p class="transcript-text">${line.text}</p>
        </div>
      `;
      transcriptContainer.appendChild(row);
    });
  }

  // Transcript Search Filter
  document.getElementById('transcriptSearchInput').addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    const rows = document.querySelectorAll('.transcript-row');
    rows.forEach(row => {
      const text = row.textContent.toLowerCase();
      row.style.display = text.includes(q) ? 'flex' : 'none';
    });
  });

  // Add Custom Action Item
  btnOpenAddTaskModal.addEventListener('click', () => {
    addTaskModal.classList.remove('hidden');
  });

  addTaskForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const task = document.getElementById('newTaskText').value.trim();
    const assignee = document.getElementById('newTaskAssignee').value.trim();
    const priority = document.getElementById('newTaskPriority').value;
    const dueDate = document.getElementById('newTaskDueDate').value.trim() || 'TBD';

    if (!task || !assignee) return;

    if (state.currentMeeting && state.currentMeeting.id) {
      try {
        const res = await fetch(`/api/history/${state.currentMeeting.id}/action-items`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ task, assignee, priority, dueDate })
        });
        if (res.ok) {
          const data = await res.json();
          state.currentMeeting.actionItems = data.actionItems;
          renderActionItemsList(data.actionItems);
          addTaskModal.classList.add('hidden');
          addTaskForm.reset();
          showToast('Added new action item!', 'success');
        }
      } catch (err) {
        showToast('Failed to add action item', 'error');
      }
    }
  });

  // Copilot Form & Questions
  copilotForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const q = copilotInput.value.trim();
    if (!q) return;
    handleCopilotQuery(q);
    copilotInput.value = '';
  });

  document.querySelectorAll('.chip-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const query = btn.dataset.query;
      handleCopilotQuery(query);
    });
  });

  async function handleCopilotQuery(question) {
    // Append User message
    appendCopilotMsg(question, 'user');

    // Loading indicator
    const loadId = appendCopilotMsg('<i class="fa-solid fa-circle-notch fa-spin"></i> Analyzing meeting context...', 'bot');

    try {
      const res = await fetch('/api/copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          meeting_id: state.currentMeeting ? state.currentMeeting.id : null,
          question: question,
          provider: state.activeProvider,
          api_key: state.activeProvider === 'groq' ? state.groqApiKey : state.activeProvider === 'gemini' ? state.geminiApiKey : null
        })
      });

      const data = await res.json();
      const loadElem = document.getElementById(loadId);
      if (loadElem) {
        loadElem.querySelector('.msg-bubble').innerHTML = data.answer.replace(/\n/g, '<br>');
      }
    } catch (err) {
      const loadElem = document.getElementById(loadId);
      if (loadElem) {
        loadElem.querySelector('.msg-bubble').textContent = 'Sorry, I could not process your query at this time.';
      }
    }
  }

  function appendCopilotMsg(text, sender) {
    const msgId = `msg-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    const msgDiv = document.createElement('div');
    msgDiv.id = msgId;
    msgDiv.className = `copilot-msg ${sender}`;
    msgDiv.innerHTML = `<div class="msg-bubble">${text}</div>`;
    copilotMessages.appendChild(msgDiv);
    copilotMessages.scrollTop = copilotMessages.scrollHeight;
    return msgId;
  }

  btnClearChat.addEventListener('click', () => {
    copilotMessages.innerHTML = `
      <div class="copilot-msg bot">
        <div class="msg-bubble">Chat cleared. Ask anything about the meeting!</div>
      </div>
    `;
  });

  // Export Buttons
  document.getElementById('btnCopySlack').addEventListener('click', () => {
    if (!state.currentMeeting) return;
    const m = state.currentMeeting;
    let slackText = `*${m.title}* (${m.date})\n\n`;
    slackText += `*Executive Summary:*\n${m.executiveSummary}\n\n`;
    slackText += `*Key Decisions:*\n` + (m.keyDecisions || []).map(d => `• *${d.decision}* (${d.impact})`).join('\n') + `\n\n`;
    slackText += `*Action Items:*\n` + (m.actionItems || []).map(a => `${a.completed ? '✅' : '⬜'} *${a.task}* — @${a.assignee} (Due: ${a.dueDate})`).join('\n');
    
    navigator.clipboard.writeText(slackText);
    showToast('Copied Slack formatted summary to clipboard!', 'success');
  });

  document.getElementById('btnCopySummary').addEventListener('click', () => {
    if (!state.currentMeeting) return;
    navigator.clipboard.writeText(state.currentMeeting.executiveSummary || '');
    showToast('Summary copied to clipboard!', 'success');
  });

  document.getElementById('btnExportMarkdown').addEventListener('click', () => {
    if (!state.currentMeeting) return;
    window.location.href = `/api/export/${state.currentMeeting.id}/markdown`;
    showToast('Downloading Markdown export...', 'info');
  });

  document.getElementById('btnExportJson').addEventListener('click', () => {
    if (!state.currentMeeting) return;
    window.location.href = `/api/export/${state.currentMeeting.id}/json`;
    showToast('Downloading JSON file...', 'info');
  });

  document.getElementById('btnPrintReport').addEventListener('click', () => {
    window.print();
  });

  // Initial Boot
  initSettings();
  fetchSamples();
  fetchHistory();
});
