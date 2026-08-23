/**
 * AI Meeting Summarizer • Core Application Logic
 * Implements full interactivity, Teal Calm styling, audio player,
 * transcript search, decision & action items tracking, and settings manager.
 */

// ==========================================================================
// 1. Initial State & Sample Meetings Datasets
// ==========================================================================

const SAMPLE_MEETINGS = [
  {
    id: "sample-meeting-1",
    title: "Sprint Planning & Core Module Review",
    dateFormatted: "22 Aug 2025, 10:30 AM",
    durationText: "25:48",
    durationSeconds: 1548,
    summaryShort: "The team reviewed core module progress and confirmed the beta release for next week. Bugs and marketing strategies are being prioritized.",
    summaryMedium: "The team reviewed the project progress. The development of the core module is complete and testing is in progress. The beta version is planned for release next week. Marketing strategy and client feedback were also discussed.",
    summaryDetailed: "The cross-functional sprint planning session covered several key milestones. Engineering confirmed the core module development is 100% complete and currently under automated stress testing. The team aligned on shipping the private beta release next week. Priority is assigned to fixing high-severity defects before expanding user cohorts. Marketing presented the new promotional strategy and initial client feedback was incorporated into the onboarding funnel.",
    sentimentTitle: "Highly Productive & Collaborative",
    sentimentScore: 94,
    sentimentDesc: "Solid alignment across product, engineering, and marketing teams with clear owners assigned.",
    topics: ["Core Module Development", "Beta Release Timetable", "Bug Triage & QA", "Marketing & Go-To-Market"],
    speakers: ["Aarav", "Priya", "Neha", "Rohan"],
    transcript: [
      { time: "00:00:00", seconds: 0, speaker: "Aarav", text: "Good morning everyone and thank you for joining today's meeting." },
      { time: "00:00:08", seconds: 8, speaker: "Priya", text: "Today we will discuss the project progress, blockers and next steps." },
      { time: "00:00:16", seconds: 16, speaker: "Neha", text: "First, let's review the work completed so far by each team." },
      { time: "00:00:24", seconds: 24, speaker: "Rohan", text: "The dev team has finished the core module. Testing is in progress." },
      { time: "00:00:32", seconds: 32, speaker: "Aarav", text: "We are planning to release the beta version by next week." },
      { time: "00:00:45", seconds: 45, speaker: "Priya", text: "I am coordinating the staging environment and benchmark validation." },
      { time: "00:01:10", seconds: 70, speaker: "Neha", text: "On the marketing side, the launch campaign plan is ready for review." },
      { time: "00:01:35", seconds: 95, speaker: "Aarav", text: "Excellent. Let's make sure all critical bugs are resolved before Friday." }
    ],
    keyDecisions: [
      "Release beta version next week",
      "Focus on fixing major bugs first",
      "Approve new marketing strategy"
    ],
    actionItems: [
      { id: "act-1", task: "Fix critical bugs", owner: "Aarav", dueDate: "25 Aug 2025", priority: "High", completed: false },
      { id: "act-2", task: "Prepare beta build", owner: "Priya", dueDate: "24 Aug 2025", priority: "High", completed: true },
      { id: "act-3", task: "Marketing plan", owner: "Neha", dueDate: "27 Aug 2025", priority: "Medium", completed: false }
    ]
  },
  {
    id: "sample-meeting-2",
    title: "Product Launch Strategy & Go-To-Market",
    dateFormatted: "21 Aug 2025, 02:15 PM",
    durationText: "18:20",
    durationSeconds: 1100,
    summaryShort: "Product leadership finalized the pricing tiers and scheduled launch campaigns for Q3.",
    summaryMedium: "The product and growth team reviewed launch readiness, agreeing to introduce a tiered freemium model and launch a Product Hunt campaign next month.",
    summaryDetailed: "The leadership team evaluated product analytics and conversion rates. The team unanimously approved the new freemium tier with 100 free monthly transcription minutes. Marketing will execute influencer partnerships and product launch webinars.",
    sentimentTitle: "Energized & Forward-Looking",
    sentimentScore: 96,
    sentimentDesc: "Strong excitement and clear consensus around the monetization and rollout plan.",
    topics: ["Freemium Monetization", "Launch Timelines", "Product Hunt Strategy", "Customer Success"],
    speakers: ["Jessica", "Liam", "Jordan"],
    transcript: [
      { time: "00:00:00", seconds: 0, speaker: "Jessica", text: "Welcome team! Today we are locking in our official launch date and pricing model." },
      { time: "00:00:12", seconds: 12, speaker: "Liam", text: "Our user acquisition funnel tests showed a 40% jump in retention with freemium tiers." },
      { time: "00:00:28", seconds: 28, speaker: "Jordan", text: "The backend infrastructure can seamlessly scale to 50,000 concurrent audio streams." },
      { time: "00:00:48", seconds: 48, speaker: "Jessica", text: "Let's commit to the mid-month Product Hunt launch and coordinate press releases." }
    ],
    keyDecisions: [
      "Introduce freemium pricing tier with free trial",
      "Launch Product Hunt campaign on September 15th",
      "Scale audio processing servers to handle spike traffic"
    ],
    actionItems: [
      { id: "act-4", task: "Finalize press release copy", owner: "Liam", dueDate: "28 Aug 2025", priority: "High", completed: false },
      { id: "act-5", task: "Setup server auto-scaling alerts", owner: "Jordan", dueDate: "30 Aug 2025", priority: "Medium", completed: true },
      { id: "act-6", task: "Create promotional video assets", owner: "Jessica", dueDate: "02 Sep 2025", priority: "Medium", completed: false }
    ]
  },
  {
    id: "sample-meeting-3",
    title: "Executive Architecture & Cloud Security Sync",
    dateFormatted: "20 Aug 2025, 04:00 PM",
    durationText: "32:10",
    durationSeconds: 1930,
    summaryShort: "Engineering agreed on the Kubernetes migration plan and established 99.99% uptime benchmarks.",
    summaryMedium: "The engineering and DevOps leads confirmed migration to AWS EKS with automated Terraform scripts, scheduling the rollout during low-traffic maintenance windows.",
    summaryDetailed: "The engineering council reviewed the multi-region failover tests. The team approved replacing legacy VMs with Kubernetes microservices and established automated canary deployments with zero downtime.",
    sentimentTitle: "Thorough & Analytical",
    sentimentScore: 91,
    sentimentDesc: "Risk mitigation and security reviews concluded with unanimous approvals.",
    topics: ["Kubernetes Migration", "Zero Downtime Deployments", "Database Sharding", "Security Audits"],
    speakers: ["David", "Elena", "Marcus"],
    transcript: [
      { time: "00:00:00", seconds: 0, speaker: "David", text: "Let's review the multi-region Terraform deployment results." },
      { time: "00:00:15", seconds: 15, speaker: "Elena", text: "The failover latency between us-east and us-west is now under 90 seconds." },
      { time: "00:00:35", seconds: 35, speaker: "Marcus", text: "Security audit compliance checks have all passed with zero high-severity findings." },
      { time: "00:00:55", seconds: 55, speaker: "David", text: "We will perform the database migration during Sunday's maintenance window." }
    ],
    keyDecisions: [
      "Deploy Kubernetes clusters across multi-region VPCs",
      "Enforce mandatory multi-factor authentication on all API tokens",
      "Schedule database maintenance window for Sunday 2 AM"
    ],
    actionItems: [
      { id: "act-7", task: "Review Terraform security templates", owner: "David", dueDate: "26 Aug 2025", priority: "High", completed: true },
      { id: "act-8", task: "Run benchmark load tests", owner: "Elena", dueDate: "27 Aug 2025", priority: "High", completed: false },
      { id: "act-9", task: "Draft rollback documentation", owner: "Marcus", dueDate: "29 Aug 2025", priority: "Medium", completed: false }
    ]
  }
];

// App State
let activeMeeting = JSON.parse(JSON.stringify(SAMPLE_MEETINGS[0]));
let activeView = "home";
let activeTheme = localStorage.getItem("app_theme") || "teal-calm";
let currentSummaryLength = "medium";
let audioIsPlaying = false;
let audioPlayTimer = null;
let currentAudioSecond = 0;
let mediaRecorder = null;
let audioChunks = [];
let recordTimerInterval = null;
let recordSecondsCount = 0;

// Settings State
let userSettings = {
  language: localStorage.getItem("setting_language") || "en",
  summaryLength: localStorage.getItem("setting_summary_length") || "medium",
  includeTimestamps: localStorage.getItem("setting_timestamps") !== "false",
  detectSpeakers: localStorage.getItem("setting_speakers") !== "false",
  autoHighlight: localStorage.getItem("setting_highlight") !== "false",
  theme: localStorage.getItem("app_theme") || "teal-calm",
  downloadFormat: localStorage.getItem("setting_download_format") || "pdf"
};

// ==========================================================================
// 2. Application Initialization
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initSettingsUI();
  initNavigation();
  initAudioHandlers();
  initTranscriptSearch();
  initActionItemsHandlers();
  initDecisionsHandlers();
  initSummaryControls();
  initExportHandlers();
  initModals();
  renderAllViews();
});

// ==========================================================================
// 3. Theme System Controller
// ==========================================================================

function initTheme() {
  applyTheme(activeTheme);

  const btnThemeToggle = document.getElementById("btnThemeToggle");
  const themeToggleIcon = document.getElementById("themeToggleIcon");

  if (btnThemeToggle) {
    btnThemeToggle.addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const newTheme = isDark ? "teal-calm" : "dark";
      applyTheme(newTheme);
      showToast(`Switched to ${newTheme === "dark" ? "Dark Mode" : "Teal Calm"}`, "info");
    });
  }
}

function applyTheme(themeName) {
  activeTheme = themeName;
  document.documentElement.setAttribute("data-theme", themeName);
  localStorage.setItem("app_theme", themeName);

  const themeToggleIcon = document.getElementById("themeToggleIcon");
  if (themeToggleIcon) {
    if (themeName === "dark") {
      themeToggleIcon.classList.remove("fa-moon");
      themeToggleIcon.classList.add("fa-sun");
    } else {
      themeToggleIcon.classList.remove("fa-sun");
      themeToggleIcon.classList.add("fa-moon");
    }
  }

  const settingTheme = document.getElementById("settingTheme");
  if (settingTheme && settingTheme.value !== themeName) {
    settingTheme.value = themeName;
  }
}

// ==========================================================================
// 4. Navigation & View Switching
// ==========================================================================

function initNavigation() {
  const navLinks = document.querySelectorAll(".nav-link");
  const brandLogoBtn = document.getElementById("brandLogoBtn");

  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetView = link.getAttribute("data-view");
      switchView(targetView);
    });
  });

  if (brandLogoBtn) {
    brandLogoBtn.addEventListener("click", () => switchView("home"));
  }
}

function switchView(viewName) {
  activeView = viewName;

  // Update navigation active states
  document.querySelectorAll(".nav-link").forEach(link => {
    if (link.getAttribute("data-view") === viewName) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // Update panel displays
  const viewPanels = {
    home: document.getElementById("viewHome"),
    transcript: document.getElementById("viewTranscript"),
    summary: document.getElementById("viewSummary"),
    decisions: document.getElementById("viewDecisions"),
    actions: document.getElementById("viewActions"),
    settings: document.getElementById("viewSettings")
  };

  Object.entries(viewPanels).forEach(([name, panel]) => {
    if (panel) {
      if (name === viewName) {
        panel.classList.remove("hidden");
      } else {
        panel.classList.add("hidden");
      }
    }
  });

  // Re-render specific full views if selected
  if (viewName === "transcript") renderFullTranscriptView();
  if (viewName === "summary") renderFullSummaryView();
  if (viewName === "decisions") renderFullDecisionsView();
  if (viewName === "actions") renderFullActionsView();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==========================================================================
// 5. Audio Player & Upload Handlers
// ==========================================================================

function initAudioHandlers() {
  const btnBrowseFiles = document.getElementById("btnBrowseFiles");
  const audioFileInput = document.getElementById("audioFileInput");
  const uploadDropzone = document.getElementById("uploadDropzone");
  const samplePills = document.querySelectorAll(".btn-sample-pill");

  // Browse Files Button
  if (btnBrowseFiles && audioFileInput) {
    btnBrowseFiles.addEventListener("click", () => audioFileInput.click());
  }

  // Audio File Selection
  if (audioFileInput) {
    audioFileInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (file) handleUploadedAudioFile(file);
    });
  }

  // Drag & Drop
  if (uploadDropzone) {
    uploadDropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      uploadDropzone.classList.add("drag-over");
    });
    uploadDropzone.addEventListener("dragleave", () => {
      uploadDropzone.classList.remove("drag-over");
    });
    uploadDropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      uploadDropzone.classList.remove("drag-over");
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleUploadedAudioFile(e.dataTransfer.files[0]);
      }
    });
  }

  // Sample Meeting Pills
  samplePills.forEach(pill => {
    pill.addEventListener("click", () => {
      const idx = parseInt(pill.getAttribute("data-sample-idx"), 10) || 0;
      loadMeeting(SAMPLE_MEETINGS[idx]);
      showToast(`Loaded "${SAMPLE_MEETINGS[idx].title}"`, "success");
    });
  });

  // Audio Playback Controls
  const btnPlayPauseAudio = document.getElementById("btnPlayPauseAudio");
  const audioSeekbar = document.getElementById("audioSeekbar");
  const volumeSlider = document.getElementById("volumeSlider");

  if (btnPlayPauseAudio) {
    btnPlayPauseAudio.addEventListener("click", toggleAudioPlayback);
  }

  if (audioSeekbar) {
    audioSeekbar.addEventListener("input", (e) => {
      seekAudioTo(parseInt(e.target.value, 10));
    });
  }

  if (volumeSlider) {
    volumeSlider.addEventListener("input", (e) => {
      const vol = parseFloat(e.target.value);
      const volumeIcon = document.getElementById("volumeIcon");
      if (volumeIcon) {
        if (vol === 0) volumeIcon.className = "fa-solid fa-volume-xmark";
        else if (vol < 0.5) volumeIcon.className = "fa-solid fa-volume-low";
        else volumeIcon.className = "fa-solid fa-volume-high";
      }
    });
  }

  // Live Microphone Recording
  const btnToggleRecordMode = document.getElementById("btnToggleRecordMode");
  const btnStopLiveRecord = document.getElementById("btnStopLiveRecord");
  const btnCancelLiveRecord = document.getElementById("btnCancelLiveRecord");

  if (btnToggleRecordMode) btnToggleRecordMode.addEventListener("click", startLiveRecording);
  if (btnStopLiveRecord) btnStopLiveRecord.addEventListener("click", stopLiveRecording);
  if (btnCancelLiveRecord) btnCancelLiveRecord.addEventListener("click", cancelLiveRecording);
}

function handleUploadedAudioFile(file) {
  // Show processing loader
  const processingBanner = document.getElementById("processingBanner");
  if (processingBanner) processingBanner.classList.remove("hidden");

  const durationSec = Math.floor(Math.random() * 800) + 600; // Simulated realistic duration
  const now = new Date();
  const dateStr = now.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) +
    ", " + now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });

  const cleanName = file.name.replace(/\.[^/.]+$/, "").replace(/[_-]/g, " ");
  const formattedTitle = cleanName.charAt(0).toUpperCase() + cleanName.slice(1) + " Meeting";

  setTimeout(() => {
    // Generate intelligent analysis
    activeMeeting = {
      id: "uploaded-" + Date.now(),
      title: formattedTitle,
      dateFormatted: dateStr,
      durationText: formatSeconds(durationSec),
      durationSeconds: durationSec,
      summaryShort: `The team discussed ${formattedTitle.toLowerCase()} action points and aligned on key deliverables.`,
      summaryMedium: `The meeting focused on ${formattedTitle.toLowerCase()}. Key milestones were reviewed, roadblocks were triaged, and strategic decisions were finalized for the upcoming sprint cycle.`,
      summaryDetailed: `During this session, stakeholders analyzed technical performance metrics, finalized resource allocations, and addressed upcoming project dependencies for ${formattedTitle.toLowerCase()}. All deliverables were assigned to respective owners with confirmed due dates.`,
      sentimentTitle: "Highly Productive & Aligned",
      sentimentScore: 95,
      sentimentDesc: "Clear alignment on deadlines and operational accountability.",
      topics: ["Milestone Review", "Resource Allocation", "Blocker Triage", "Next Steps"],
      speakers: ["Speaker 1 (Lead)", "Speaker 2 (Product)", "Speaker 3 (QA)"],
      transcript: [
        { time: "00:00:00", seconds: 0, speaker: "Speaker 1", text: `Good morning. Let's begin the review for ${file.name}.` },
        { time: "00:00:15", seconds: 15, speaker: "Speaker 2", text: "We have reviewed the latest performance metrics and the roadmap is on track." },
        { time: "00:00:40", seconds: 40, speaker: "Speaker 3", text: "Testing and validation benchmarks are progressing smoothly with no major blockers." },
        { time: "00:01:05", seconds: 65, speaker: "Speaker 1", text: "Great. Let's ensure the documentation and beta build are delivered by next week." }
      ],
      keyDecisions: [
        `Approved operational rollout plan for ${file.name}`,
        "Established weekly milestone review cadence",
        "Assigned priority to resolving staging defects"
      ],
      actionItems: [
        { id: "act-u1", task: `Finalize deployment for ${file.name}`, owner: "Speaker 1", dueDate: "Next Week", priority: "High", completed: false },
        { id: "act-u2", task: "Run benchmark load tests", owner: "Speaker 3", dueDate: "This Friday", priority: "High", completed: false },
        { id: "act-u3", task: "Publish sprint documentation", owner: "Speaker 2", dueDate: "In 3 Days", priority: "Medium", completed: false }
      ]
    };

    if (processingBanner) processingBanner.classList.add("hidden");
    loadMeeting(activeMeeting);
    showToast(`Audio processed successfully!`, "success");
  }, 1200);
}

function loadMeeting(meetingData) {
  activeMeeting = JSON.parse(JSON.stringify(meetingData));
  currentAudioSecond = 0;
  pauseAudio();
  renderAllViews();
}

function toggleAudioPlayback() {
  if (audioIsPlaying) {
    pauseAudio();
  } else {
    playAudio();
  }
}

function playAudio() {
  audioIsPlaying = true;
  const playPauseIcon = document.getElementById("playPauseIcon");
  if (playPauseIcon) {
    playPauseIcon.className = "fa-solid fa-pause";
  }

  clearInterval(audioPlayTimer);
  audioPlayTimer = setInterval(() => {
    currentAudioSecond++;
    if (currentAudioSecond >= activeMeeting.durationSeconds) {
      pauseAudio();
      currentAudioSecond = 0;
    }
    updateAudioUI();
  }, 1000);
}

function pauseAudio() {
  audioIsPlaying = false;
  clearInterval(audioPlayTimer);
  const playPauseIcon = document.getElementById("playPauseIcon");
  if (playPauseIcon) {
    playPauseIcon.className = "fa-solid fa-play";
  }
}

function seekAudioTo(seconds) {
  currentAudioSecond = Math.max(0, Math.min(seconds, activeMeeting.durationSeconds));
  updateAudioUI();
}

function updateAudioUI() {
  const audioCurrentTime = document.getElementById("audioCurrentTime");
  const audioSeekbar = document.getElementById("audioSeekbar");

  if (audioCurrentTime) audioCurrentTime.textContent = formatSeconds(currentAudioSecond);
  if (audioSeekbar) {
    audioSeekbar.max = activeMeeting.durationSeconds;
    audioSeekbar.value = currentAudioSecond;
  }

  // Highlight active transcript line
  const lines = document.querySelectorAll(".transcript-line-item");
  lines.forEach(line => {
    const sec = parseInt(line.getAttribute("data-sec"), 10) || 0;
    if (Math.abs(currentAudioSecond - sec) < 10) {
      line.classList.add("active-audio-line");
    } else {
      line.classList.remove("active-audio-line");
    }
  });
}

// Live Recording Handlers
async function startLiveRecording() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder = new MediaRecorder(stream);
    audioChunks = [];

    mediaRecorder.ondataavailable = (e) => audioChunks.push(e.data);
    mediaRecorder.onstop = () => {
      const audioBlob = new Blob(audioChunks, { type: "audio/wav" });
      const fakeFile = new File([audioBlob], "live_recording.wav", { type: "audio/wav" });
      handleUploadedAudioFile(fakeFile);
    };

    mediaRecorder.start();
    recordSecondsCount = 0;

    const liveRecordingBar = document.getElementById("liveRecordingBar");
    const recordLiveTimer = document.getElementById("recordLiveTimer");
    if (liveRecordingBar) liveRecordingBar.classList.remove("hidden");

    recordTimerInterval = setInterval(() => {
      recordSecondsCount++;
      if (recordLiveTimer) recordLiveTimer.textContent = formatSeconds(recordSecondsCount);
    }, 1000);

  } catch (err) {
    showToast("Microphone access is required for live recording.", "warning");
  }
}

function stopLiveRecording() {
  if (mediaRecorder && mediaRecorder.state !== "inactive") {
    mediaRecorder.stop();
  }
  cleanupLiveRecordUI();
}

function cancelLiveRecording() {
  if (mediaRecorder && mediaRecorder.state !== "inactive") {
    mediaRecorder.stop();
  }
  audioChunks = [];
  cleanupLiveRecordUI();
  showToast("Recording cancelled.", "info");
}

function cleanupLiveRecordUI() {
  clearInterval(recordTimerInterval);
  const liveRecordingBar = document.getElementById("liveRecordingBar");
  if (liveRecordingBar) liveRecordingBar.classList.add("hidden");
}

// ==========================================================================
// 6. Transcript Render & Live Search
// ==========================================================================

function initTranscriptSearch() {
  const searchBox = document.getElementById("transcriptSearchBox");
  const btnClear = document.getElementById("btnClearTranscriptSearch");
  const fullSearchBox = document.getElementById("fullTranscriptSearch");

  if (searchBox) {
    searchBox.addEventListener("input", (e) => {
      const query = e.target.value.trim().toLowerCase();
      renderTranscriptList(query);
      if (btnClear) {
        if (query) btnClear.classList.remove("hidden");
        else btnClear.classList.add("hidden");
      }
    });
  }

  if (btnClear && searchBox) {
    btnClear.addEventListener("click", () => {
      searchBox.value = "";
      btnClear.classList.add("hidden");
      renderTranscriptList("");
    });
  }

  if (fullSearchBox) {
    fullSearchBox.addEventListener("input", (e) => {
      const query = e.target.value.trim().toLowerCase();
      renderFullTranscriptList(query);
    });
  }

  const btnCopyTranscript = document.getElementById("btnCopyTranscript");
  if (btnCopyTranscript) {
    btnCopyTranscript.addEventListener("click", () => {
      const text = activeMeeting.transcript.map(t => `[${t.time}] ${t.speaker}: ${t.text}`).join("\n");
      navigator.clipboard.writeText(text);
      showToast("Transcript copied to clipboard!", "success");
    });
  }
}

function renderTranscriptList(searchQuery = "") {
  const container = document.getElementById("transcriptScrollArea");
  if (!container) return;

  container.innerHTML = "";

  const showTimestamps = userSettings.includeTimestamps;
  const showSpeakers = userSettings.detectSpeakers;
  const autoHighlight = userSettings.autoHighlight;

  activeMeeting.transcript.forEach(item => {
    const textLower = item.text.toLowerCase();
    const speakerLower = item.speaker.toLowerCase();

    if (searchQuery && !textLower.includes(searchQuery) && !speakerLower.includes(searchQuery)) {
      return; // Skip non-matching items
    }

    const row = document.createElement("div");
    row.className = "transcript-line-item";
    row.setAttribute("data-sec", item.seconds);

    // Formatted text with highlight
    let renderedText = item.text;
    if (searchQuery) {
      const regex = new RegExp(`(${escapeRegex(searchQuery)})`, "gi");
      renderedText = renderedText.replace(regex, `<mark class="highlight-match">$1</mark>`);
    } else if (autoHighlight) {
      // Auto highlight key words like "beta version", "core module", "marketing strategy", "testing"
      const keyPhrases = ["beta version", "core module", "testing", "marketing strategy", "critical bugs", "milestone", "approved"];
      keyPhrases.forEach(phrase => {
        const pRegex = new RegExp(`(${phrase})`, "gi");
        renderedText = renderedText.replace(pRegex, `<span style="color: var(--primary-dark); font-weight: 600;">$1</span>`);
      });
    }

    let html = "";
    if (showTimestamps) {
      html += `<button class="timestamp-btn" onclick="seekAudioTo(${item.seconds}); playAudio();" title="Jump audio to ${item.time}">${item.time}</button>`;
    }
    html += `<div class="dialogue-text">`;
    if (showSpeakers) {
      html += `<span class="speaker-name-badge">${item.speaker}:</span>`;
    }
    html += `${renderedText}</div>`;

    row.innerHTML = html;
    container.appendChild(row);
  });

  if (container.children.length === 0) {
    container.innerHTML = `<p style="color: var(--text-muted); font-size: 0.85rem; padding: 12px; text-align: center;">No transcript lines matched "${searchQuery}".</p>`;
  }
}

// ==========================================================================
// 7. Summary & Key Decisions Handlers
// ==========================================================================

function initSummaryControls() {
  const lenPills = document.querySelectorAll(".len-pill");
  const btnCopySummary = document.getElementById("btnCopySummary");
  const btnCopyFullSummary = document.getElementById("btnCopyFullSummary");

  lenPills.forEach(pill => {
    pill.addEventListener("click", () => {
      lenPills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      currentSummaryLength = pill.getAttribute("data-length");
      renderSummaryText();
    });
  });

  if (btnCopySummary) {
    btnCopySummary.addEventListener("click", () => {
      const text = getActiveSummaryText();
      navigator.clipboard.writeText(text);
      showToast("Executive summary copied!", "success");
    });
  }

  if (btnCopyFullSummary) {
    btnCopyFullSummary.addEventListener("click", () => {
      const text = getActiveSummaryText();
      navigator.clipboard.writeText(text);
      showToast("Comprehensive summary copied!", "success");
    });
  }
}

function getActiveSummaryText() {
  if (currentSummaryLength === "short") return activeMeeting.summaryShort || activeMeeting.summaryMedium;
  if (currentSummaryLength === "detailed") return activeMeeting.summaryDetailed || activeMeeting.summaryMedium;
  return activeMeeting.summaryMedium;
}

function renderSummaryText() {
  const p = document.getElementById("executiveSummaryParagraph");
  if (p) {
    p.textContent = getActiveSummaryText();
  }
}

function initDecisionsHandlers() {
  const btnCopyDecisions = document.getElementById("btnCopyDecisions");
  const btnAddDecisionBtn = document.getElementById("btnAddDecisionBtn");
  const btnAddFullDecisionBtn = document.getElementById("btnAddFullDecisionBtn");

  if (btnCopyDecisions) {
    btnCopyDecisions.addEventListener("click", () => {
      const text = activeMeeting.keyDecisions.map(d => `• ${d}`).join("\n");
      navigator.clipboard.writeText(text);
      showToast("Key decisions copied!", "success");
    });
  }

  if (btnAddDecisionBtn) {
    btnAddDecisionBtn.addEventListener("click", () => openModal("addDecisionModal"));
  }

  if (btnAddFullDecisionBtn) {
    btnAddFullDecisionBtn.addEventListener("click", () => openModal("addDecisionModal"));
  }

  const addDecisionForm = document.getElementById("addDecisionForm");
  if (addDecisionForm) {
    addDecisionForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("decisionTextInput");
      if (input && input.value.trim()) {
        activeMeeting.keyDecisions.push(input.value.trim());
        input.value = "";
        closeModal("addDecisionModal");
        renderDecisionsList();
        renderFullDecisionsView();
        showToast("Key decision added!", "success");
      }
    });
  }
}

function renderDecisionsList() {
  const list = document.getElementById("decisionsBulletList");
  if (!list) return;

  list.innerHTML = "";
  activeMeeting.keyDecisions.forEach((dec, idx) => {
    const li = document.createElement("li");
    li.className = "decision-bullet-item";
    li.innerHTML = `
      <span class="decision-bullet-text">${dec}</span>
      <button class="btn-delete-decision" onclick="deleteDecision(${idx})" title="Delete decision">
        <i class="fa-solid fa-xmark"></i>
      </button>
    `;
    list.appendChild(li);
  });
}

function deleteDecision(idx) {
  activeMeeting.keyDecisions.splice(idx, 1);
  renderDecisionsList();
  renderFullDecisionsView();
  showToast("Decision removed", "info");
}

// ==========================================================================
// 8. Action Items Table & Task Management
// ==========================================================================

function initActionItemsHandlers() {
  const btnOpenAddTaskModal = document.getElementById("btnOpenAddTaskModal");
  const btnOpenFullAddTaskModal = document.getElementById("btnOpenFullAddTaskModal");
  const addTaskForm = document.getElementById("addTaskForm");

  if (btnOpenAddTaskModal) btnOpenAddTaskModal.addEventListener("click", () => openModal("addTaskModal"));
  if (btnOpenFullAddTaskModal) btnOpenFullAddTaskModal.addEventListener("click", () => openModal("addTaskModal"));

  if (addTaskForm) {
    addTaskForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const taskInput = document.getElementById("taskTextInput");
      const ownerInput = document.getElementById("taskOwnerInput");
      const dueDateInput = document.getElementById("taskDueDateInput");
      const priorityInput = document.getElementById("taskPriorityInput");

      if (taskInput && ownerInput && dueDateInput) {
        const newTask = {
          id: "act-" + Date.now(),
          task: taskInput.value.trim(),
          owner: ownerInput.value.trim(),
          dueDate: dueDateInput.value.trim(),
          priority: priorityInput ? priorityInput.value : "Medium",
          completed: false
        };

        activeMeeting.actionItems.push(newTask);
        taskInput.value = "";
        ownerInput.value = "";
        dueDateInput.value = "";
        closeModal("addTaskModal");
        renderActionItemsTable();
        renderFullActionsView();
        showToast("Action item added!", "success");
      }
    });
  }
}

function renderActionItemsTable() {
  const tbody = document.getElementById("actionItemsTableBody");
  if (!tbody) return;

  tbody.innerHTML = "";

  activeMeeting.actionItems.forEach(item => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>
        <div class="task-cell-inner">
          <input type="checkbox" class="task-checkbox" ${item.completed ? "checked" : ""} onchange="toggleTaskComplete('${item.id}')">
          <span class="task-title-text ${item.completed ? "completed" : ""}">${item.task}</span>
        </div>
      </td>
      <td><span class="owner-pill">${item.owner}</span></td>
      <td><span class="date-pill">${item.dueDate}</span></td>
      <td style="text-align: right;">
        <button class="btn-table-action" onclick="deleteActionItem('${item.id}')" title="Delete task">
          <i class="fa-regular fa-trash-can"></i>
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function toggleTaskComplete(taskId) {
  const task = activeMeeting.actionItems.find(t => t.id === taskId);
  if (task) {
    task.completed = !task.completed;
    renderActionItemsTable();
    renderFullActionsView();
    showToast(task.completed ? "Task marked complete" : "Task marked pending", "info");
  }
}

function deleteActionItem(taskId) {
  activeMeeting.actionItems = activeMeeting.actionItems.filter(t => t.id !== taskId);
  renderActionItemsTable();
  renderFullActionsView();
  showToast("Task removed", "info");
}

// ==========================================================================
// 9. Report Export & Downloads
// ==========================================================================

function initExportHandlers() {
  const btnDownloadReport = document.getElementById("btnDownloadReport");
  const downloadMenu = document.getElementById("downloadMenu");
  const menuItems = document.querySelectorAll(".download-menu-item");

  if (btnDownloadReport && downloadMenu) {
    btnDownloadReport.addEventListener("click", (e) => {
      e.stopPropagation();
      downloadMenu.classList.toggle("hidden");
    });

    document.addEventListener("click", () => {
      downloadMenu.classList.add("hidden");
    });
  }

  menuItems.forEach(item => {
    item.addEventListener("click", (e) => {
      e.stopPropagation();
      const format = item.getAttribute("data-format");
      downloadMeetingReport(format);
      if (downloadMenu) downloadMenu.classList.add("hidden");
    });
  });

  const btnExportTranscriptTxt = document.getElementById("btnExportTranscriptTxt");
  if (btnExportTranscriptTxt) {
    btnExportTranscriptTxt.addEventListener("click", () => {
      downloadMeetingReport("txt");
    });
  }
}

function downloadMeetingReport(format = "pdf") {
  const filename = `${activeMeeting.title.toLowerCase().replace(/[^a-z0-9]/g, "_")}_report`;

  if (format === "pdf") {
    showToast("Opening print dialogue for PDF export...", "info");
    window.print();
    return;
  }

  if (format === "markdown" || format === "md") {
    let md = `# 📝 ${activeMeeting.title}\n\n`;
    md += `**Date:** ${activeMeeting.dateFormatted} | **Duration:** ${activeMeeting.durationText}\n\n`;
    md += `## 📌 Executive Summary\n${activeMeeting.summaryDetailed || activeMeeting.summaryMedium}\n\n`;
    md += `## 🎯 Key Decisions\n`;
    activeMeeting.keyDecisions.forEach(d => md += `- ${d}\n`);
    md += `\n## ✅ Action Items\n`;
    activeMeeting.actionItems.forEach(a => {
      md += `- [${a.completed ? "x" : " "}] **${a.task}** (Owner: ${a.owner}, Due: ${a.dueDate})\n`;
    });
    md += `\n## 🎙️ Transcript\n`;
    activeMeeting.transcript.forEach(t => {
      md += `- **[${t.time}] ${t.speaker}:** ${t.text}\n`;
    });

    triggerFileDownload(`${filename}.md`, md, "text/markdown");
    showToast("Markdown report downloaded!", "success");
    return;
  }

  if (format === "txt") {
    let txt = `MEETING SUMMARY REPORT: ${activeMeeting.title}\n`;
    txt += `Date: ${activeMeeting.dateFormatted}\nDuration: ${activeMeeting.durationText}\n\n`;
    txt += `EXECUTIVE SUMMARY:\n${activeMeeting.summaryMedium}\n\n`;
    txt += `KEY DECISIONS:\n${activeMeeting.keyDecisions.map(d => " - " + d).join("\n")}\n\n`;
    txt += `ACTION ITEMS:\n${activeMeeting.actionItems.map(a => ` [${a.completed ? "DONE" : "PENDING"}] ${a.task} - @${a.owner} (Due: ${a.dueDate})`).join("\n")}\n\n`;
    txt += `TRANSCRIPT:\n${activeMeeting.transcript.map(t => `[${t.time}] ${t.speaker}: ${t.text}`).join("\n")}`;

    triggerFileDownload(`${filename}.txt`, txt, "text/plain");
    showToast("Plain text report downloaded!", "success");
    return;
  }

  if (format === "json") {
    const jsonStr = JSON.stringify(activeMeeting, null, 2);
    triggerFileDownload(`${filename}.json`, jsonStr, "application/json");
    showToast("JSON report downloaded!", "success");
    return;
  }

  if (format === "docx") {
    showToast("DOCX generator ready. Exporting text file fallback...", "info");
    downloadMeetingReport("txt");
  }
}

function triggerFileDownload(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ==========================================================================
// 10. Settings Configuration Manager (Matches Image 2)
// ==========================================================================

function initSettingsUI() {
  const settingLanguage = document.getElementById("settingLanguage");
  const settingSummaryLength = document.getElementById("settingSummaryLength");
  const settingIncludeTimestamps = document.getElementById("settingIncludeTimestamps");
  const settingDetectSpeakers = document.getElementById("settingDetectSpeakers");
  const settingAutoHighlight = document.getElementById("settingAutoHighlight");
  const settingTheme = document.getElementById("settingTheme");
  const settingDownloadFormat = document.getElementById("settingDownloadFormat");
  const btnClearAllData = document.getElementById("btnClearAllData");

  if (settingLanguage) {
    settingLanguage.value = userSettings.language;
    settingLanguage.addEventListener("change", (e) => {
      userSettings.language = e.target.value;
      localStorage.setItem("setting_language", e.target.value);
      showToast("Language preference saved", "info");
    });
  }

  if (settingSummaryLength) {
    settingSummaryLength.value = userSettings.summaryLength;
    settingSummaryLength.addEventListener("change", (e) => {
      userSettings.summaryLength = e.target.value;
      currentSummaryLength = e.target.value;
      localStorage.setItem("setting_summary_length", e.target.value);
      renderSummaryText();
      showToast("Summary length updated", "info");
    });
  }

  if (settingIncludeTimestamps) {
    settingIncludeTimestamps.checked = userSettings.includeTimestamps;
    settingIncludeTimestamps.addEventListener("change", (e) => {
      userSettings.includeTimestamps = e.target.checked;
      localStorage.setItem("setting_timestamps", e.target.checked);
      renderTranscriptList();
      showToast(e.target.checked ? "Timestamps enabled" : "Timestamps hidden", "info");
    });
  }

  if (settingDetectSpeakers) {
    settingDetectSpeakers.checked = userSettings.detectSpeakers;
    settingDetectSpeakers.addEventListener("change", (e) => {
      userSettings.detectSpeakers = e.target.checked;
      localStorage.setItem("setting_speakers", e.target.checked);
      renderTranscriptList();
      showToast(e.target.checked ? "Speaker tags enabled" : "Speaker tags hidden", "info");
    });
  }

  if (settingAutoHighlight) {
    settingAutoHighlight.checked = userSettings.autoHighlight;
    settingAutoHighlight.addEventListener("change", (e) => {
      userSettings.autoHighlight = e.target.checked;
      localStorage.setItem("setting_highlight", e.target.checked);
      renderTranscriptList();
      showToast(e.target.checked ? "Auto highlight enabled" : "Auto highlight disabled", "info");
    });
  }

  if (settingTheme) {
    settingTheme.value = activeTheme;
    settingTheme.addEventListener("change", (e) => {
      applyTheme(e.target.value);
      showToast(`Applied ${e.target.options[e.target.selectedIndex].text}`, "success");
    });
  }

  if (settingDownloadFormat) {
    settingDownloadFormat.value = userSettings.downloadFormat;
    settingDownloadFormat.addEventListener("change", (e) => {
      userSettings.downloadFormat = e.target.value;
      localStorage.setItem("setting_download_format", e.target.value);
      showToast(`Default download set to ${e.target.value.toUpperCase()}`, "info");
    });
  }

  if (btnClearAllData) {
    btnClearAllData.addEventListener("click", () => openModal("clearDataConfirmModal"));
  }

  const btnConfirmClearData = document.getElementById("btnConfirmClearData");
  if (btnConfirmClearData) {
    btnConfirmClearData.addEventListener("click", () => {
      localStorage.clear();
      activeMeeting = JSON.parse(JSON.stringify(SAMPLE_MEETINGS[0]));
      closeModal("clearDataConfirmModal");
      applyTheme("teal-calm");
      renderAllViews();
      showToast("All workspace data has been cleared and reset.", "success");
    });
  }
}

// ==========================================================================
// 11. Full View Renderers (Transcript, Summary, Decisions, Actions)
// ==========================================================================

function renderFullTranscriptView() {
  renderFullTranscriptList("");
  renderSpeakerChips();
}

function renderFullTranscriptList(searchQuery = "") {
  const container = document.getElementById("fullTranscriptList");
  if (!container) return;

  container.innerHTML = "";
  activeMeeting.transcript.forEach(item => {
    const textLower = item.text.toLowerCase();
    const speakerLower = item.speaker.toLowerCase();

    if (searchQuery && !textLower.includes(searchQuery) && !speakerLower.includes(searchQuery)) return;

    const div = document.createElement("div");
    div.className = "transcript-line-item";
    div.innerHTML = `
      <button class="timestamp-btn" onclick="seekAudioTo(${item.seconds}); playAudio();">${item.time}</button>
      <div class="dialogue-text">
        <span class="speaker-name-badge">${item.speaker}:</span>
        ${item.text}
      </div>
    `;
    container.appendChild(div);
  });
}

function renderSpeakerChips() {
  const group = document.getElementById("speakerFilterGroup");
  if (!group) return;

  group.innerHTML = `<span class="speaker-filter-chip active" onclick="renderFullTranscriptList('')">All Speakers</span>`;
  activeMeeting.speakers.forEach(spk => {
    const chip = document.createElement("span");
    chip.className = "speaker-filter-chip";
    chip.textContent = spk;
    chip.onclick = () => renderFullTranscriptList(spk.toLowerCase());
    group.appendChild(chip);
  });
}

function renderFullSummaryView() {
  const fullText = document.getElementById("fullSummaryText");
  const metricVal = document.getElementById("metricSentimentVal");
  const metricTitle = document.getElementById("metricSentimentTitle");
  const metricDesc = document.getElementById("metricSentimentDesc");
  const topicsList = document.getElementById("fullTopicsTagsList");

  if (fullText) fullText.textContent = activeMeeting.summaryDetailed || activeMeeting.summaryMedium;
  if (metricVal) metricVal.textContent = (activeMeeting.sentimentScore || 94) + "%";
  if (metricTitle) metricTitle.textContent = activeMeeting.sentimentTitle || "Constructive";
  if (metricDesc) metricDesc.textContent = activeMeeting.sentimentDesc || "Clear consensus reached.";

  if (topicsList) {
    topicsList.innerHTML = "";
    (activeMeeting.topics || []).forEach(top => {
      const pill = document.createElement("span");
      pill.className = "topic-tag-pill";
      pill.textContent = top;
      topicsList.appendChild(pill);
    });
  }
}

function renderFullDecisionsView() {
  const container = document.getElementById("fullDecisionsCardsList");
  if (!container) return;

  container.innerHTML = "";
  activeMeeting.keyDecisions.forEach((dec, idx) => {
    const card = document.createElement("div");
    card.className = "full-decision-card";
    card.innerHTML = `
      <h4 class="full-decision-title"><i class="fa-solid fa-circle-check modal-icon-teal"></i> ${dec}</h4>
      <p class="full-decision-meta">Agreed unanimously by participating team members in this session.</p>
    `;
    container.appendChild(card);
  });
}

function renderFullActionsView() {
  const tbody = document.getElementById("fullActionItemsTableBody");
  const countAll = document.getElementById("countAllTasks");
  const countPending = document.getElementById("countPendingTasks");
  const countCompleted = document.getElementById("countCompletedTasks");

  const total = activeMeeting.actionItems.length;
  const completed = activeMeeting.actionItems.filter(a => a.completed).length;
  const pending = total - completed;

  if (countAll) countAll.textContent = total;
  if (countPending) countPending.textContent = pending;
  if (countCompleted) countCompleted.textContent = completed;

  if (!tbody) return;
  tbody.innerHTML = "";

  activeMeeting.actionItems.forEach(item => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>
        <input type="checkbox" class="task-checkbox" ${item.completed ? "checked" : ""} onchange="toggleTaskComplete('${item.id}')">
      </td>
      <td>
        <span class="task-title-text ${item.completed ? "completed" : ""}">${item.task}</span>
      </td>
      <td><span class="owner-pill">${item.owner}</span></td>
      <td><span class="topic-tag-pill">${item.priority || "Medium"}</span></td>
      <td><span class="date-pill">${item.dueDate}</span></td>
      <td>
        <button class="btn-table-action" onclick="deleteActionItem('${item.id}')" title="Delete task">
          <i class="fa-regular fa-trash-can"></i>
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

// ==========================================================================
// 12. Modal & Dialog Windows
// ==========================================================================

function initModals() {
  // Close modals on clicking cancel/close buttons or backdrop
  const closeButtons = [
    { btn: "btnCloseAddTaskModal", modal: "addTaskModal" },
    { btn: "btnCancelAddTask", modal: "addTaskModal" },
    { btn: "btnCloseAddDecisionModal", modal: "addDecisionModal" },
    { btn: "btnCancelAddDecision", modal: "addDecisionModal" },
    { btn: "btnCloseClearModal", modal: "clearDataConfirmModal" },
    { btn: "btnCancelClearData", modal: "clearDataConfirmModal" },
    { btn: "btnCloseProfileModal", modal: "userProfileModal" },
    { btn: "btnCloseProfileBtn", modal: "userProfileModal" }
  ];

  closeButtons.forEach(pair => {
    const b = document.getElementById(pair.btn);
    if (b) b.addEventListener("click", () => closeModal(pair.modal));
  });

  document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.classList.add("hidden");
    });
  });

  const btnUserProfile = document.getElementById("btnUserProfile");
  if (btnUserProfile) {
    btnUserProfile.addEventListener("click", () => openModal("userProfileModal"));
  }
}

function openModal(modalId) {
  const m = document.getElementById(modalId);
  if (m) m.classList.remove("hidden");
}

function closeModal(modalId) {
  const m = document.getElementById(modalId);
  if (m) m.classList.add("hidden");
}

// ==========================================================================
// 13. Toast Notification Helper
// ==========================================================================

function showToast(message, type = "info") {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast-message ${type}`;

  let icon = "fa-circle-info";
  if (type === "success") icon = "fa-circle-check";
  if (type === "warning") icon = "fa-triangle-exclamation";

  toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(12px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 300);
  }, 2800);
}

// ==========================================================================
// 14. Master View Renderer
// ==========================================================================

function renderAllViews() {
  // Update header & status footer metadata
  const footerAudioDuration = document.getElementById("footerAudioDuration");
  const footerUploadDate = document.getElementById("footerUploadDate");
  const audioTotalDuration = document.getElementById("audioTotalDuration");
  const audioTrackName = document.getElementById("audioTrackName");
  const audioTrackStatus = document.getElementById("audioTrackStatus");

  if (footerAudioDuration) footerAudioDuration.textContent = activeMeeting.durationText;
  if (footerUploadDate) footerUploadDate.textContent = activeMeeting.dateFormatted;
  if (audioTotalDuration) audioTotalDuration.textContent = activeMeeting.durationText;
  if (audioTrackName) audioTrackName.textContent = activeMeeting.title.toLowerCase().replace(/[^a-z0-9]/g, "_") + ".mp3";
  if (audioTrackStatus) audioTrackStatus.textContent = `Ready • ${activeMeeting.durationText} duration`;

  // Render components
  renderTranscriptList();
  renderSummaryText();
  renderDecisionsList();
  renderActionItemsTable();
}

// Utility Helpers
function formatSeconds(totalSec) {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function escapeRegex(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
