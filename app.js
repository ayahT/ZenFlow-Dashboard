/* ==========================================================================
   ZenFlow App Javascript Code
   Aesthetic Productivity State, Web Audio Synthesizer, Dynamic Grid Engines
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================================================
  // 1. App State & LocalStorage Initialisation
  // ==========================================================================
  
  let state = {
    theme: localStorage.getItem('zenflow-theme') || 'dark',
    focusMinutesToday: parseInt(localStorage.getItem('zenflow-focus-mins')) || 0,
    dailyStreak: parseInt(localStorage.getItem('zenflow-streak')) || 1,
    lastActiveDate: localStorage.getItem('zenflow-last-date') || new Date().toDateString(),
    
    // Timer State
    timer: {
      mode: 'pomodoro', // pomodoro, short, long
      duration: 25 * 60, // in seconds
      timeLeft: 25 * 60,
      isRunning: false,
      intervalId: null,
      soundEnabled: localStorage.getItem('zenflow-sound') !== 'false'
    },
    
    // Tasks State
    tasks: JSON.parse(localStorage.getItem('zenflow-tasks')) || [
      { id: '1', name: 'Outline ZenFlow project architecture', category: 'work', completed: true },
      { id: '2', name: 'Design premium glassmorphic UI system', category: 'focus', completed: true },
      { id: '3', name: 'Write synthesiser sound engine in Web Audio API', category: 'focus', completed: false },
      { id: '4', name: 'Create interactive contribution habit matrix', category: 'personal', completed: false },
      { id: '5', name: 'Stretch and hydrate during breaks', category: 'health', completed: false }
    ],
    
    // Category pill selection state for adding task
    selectedCategory: 'focus',
    taskFilter: 'all',
    
    // Habits State
    habits: JSON.parse(localStorage.getItem('zenflow-habits')) || [
      {
        id: 'hab-1',
        name: 'Deep Focus Coding',
        streak: 4,
        // Completed days array (relative index 0-27 for 4 weeks)
        completedDays: [0, 1, 2, 5, 6, 7, 8, 12, 14, 15, 16, 21, 22, 23, 27]
      },
      {
        id: 'hab-2',
        name: 'Read Technical Docs',
        streak: 2,
        completedDays: [2, 3, 9, 10, 16, 17, 24, 25, 26]
      },
      {
        id: 'hab-3',
        name: 'Mindful Morning Stretch',
        streak: 1,
        completedDays: [0, 4, 7, 11, 14, 18, 21, 27]
      }
    ]
  };

  // Check and increment streak based on dates
  const todayStr = new Date().toDateString();
  if (state.lastActiveDate !== todayStr) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    if (state.lastActiveDate === yesterday.toDateString()) {
      state.dailyStreak += 1;
    } else {
      state.dailyStreak = 1; // reset streak if a day was skipped
    }
    state.lastActiveDate = todayStr;
    localStorage.setItem('zenflow-streak', state.dailyStreak);
    localStorage.setItem('zenflow-last-date', state.lastActiveDate);
  }

  // ==========================================================================
  // 2. DOM Elements Selection
  // ==========================================================================
  
  // Theme Toggle
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeToggleText = document.getElementById('theme-toggle-text');
  
  // Live Header Info
  const liveDateDisplay = document.getElementById('live-date-display');
  const statFocusTime = document.getElementById('stat-focus-time');
  const statTasksCount = document.getElementById('stat-tasks-count');
  const statHabitsStreak = document.getElementById('stat-habits-streak');
  const statDailyStreak = document.getElementById('stat-daily-streak');
  
  // Focus Timer Elements
  const timerCountdown = document.getElementById('timer-countdown');
  const timerStatus = document.getElementById('timer-status');
  const btnTimerAction = document.getElementById('btn-timer-action');
  const timerBtnText = document.getElementById('timer-btn-text');
  const btnTimerReset = document.getElementById('btn-timer-reset');
  const btnSoundToggle = document.getElementById('btn-sound-toggle');
  const timerProgressRing = document.getElementById('timer-progress-ring');
  
  const btnModePomodoro = document.getElementById('btn-mode-pomodoro');
  const btnModeShort = document.getElementById('btn-mode-short');
  const btnModeLong = document.getElementById('btn-mode-long');
  
  // Analytics Elements
  const barFocusFill = document.getElementById('bar-focus-fill');
  const barFocusValue = document.getElementById('bar-focus-value');
  const barTasksFill = document.getElementById('bar-tasks-fill');
  const barTasksValue = document.getElementById('bar-tasks-value');
  const barHabitsFill = document.getElementById('bar-habits-fill');
  const barHabitsValue = document.getElementById('bar-habits-value');
  
  const insightText1 = document.getElementById('insight-text-1');
  const insightText2 = document.getElementById('insight-text-2');
  
  // Tasks Elements
  const taskList = document.getElementById('task-list');
  const taskCompletionStats = document.getElementById('task-completion-stats');
  const formAddTask = document.getElementById('form-add-task');
  const inputTaskName = document.getElementById('input-task-name');
  
  const filterAllBtn = document.getElementById('filter-all');
  const filterFocusBtn = document.getElementById('filter-focus');
  const filterWorkBtn = document.getElementById('filter-work');
  const filterPersonalBtn = document.getElementById('filter-personal');
  const filterHealthBtn = document.getElementById('filter-health');
  
  // Habits Elements
  const habitsGridContainer = document.getElementById('habits-grid-container');
  const formAddHabit = document.getElementById('form-add-habit');
  const inputHabitName = document.getElementById('input-habit-name');

  // ==========================================================================
  // 3. Web Audio Synthesis Engine (Premium SFX)
  // ==========================================================================
  
  // Play a gorgeous, crystal clear synthetic sound using the Web Audio API
  function playSound(type) {
    if (!state.timer.soundEnabled) return;
    
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      
      if (type === 'focus-end') {
        // High-end Zen Bell sound (Bell chime with multiple harmonics and long decay)
        const now = ctx.currentTime;
        const rootFreq = 523.25; // C5 note (pure focus frequency)
        const partials = [1, 2, 3, 4.2, 5.4];
        const gains = [0.5, 0.25, 0.15, 0.1, 0.05];
        
        partials.forEach((mult, index) => {
          const osc = ctx.createOscillator();
          const gainNode = ctx.createGain();
          
          osc.type = 'sine';
          osc.frequency.setValueAtTime(rootFreq * mult, now);
          
          gainNode.gain.setValueAtTime(gains[index], now);
          // Exponential decay
          gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 3.0);
          
          osc.connect(gainNode);
          gainNode.connect(ctx.destination);
          
          osc.start(now);
          osc.stop(now + 3.0);
        });
      } else if (type === 'break-end') {
        // Energetic Uplifting Double chime
        const now = ctx.currentTime;
        
        // Note 1 (E5)
        const osc1 = ctx.createOscillator();
        const gain1 = ctx.createGain();
        osc1.frequency.setValueAtTime(659.25, now);
        gain1.gain.setValueAtTime(0.3, now);
        gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
        osc1.connect(gain1);
        gain1.connect(ctx.destination);
        osc1.start(now);
        osc1.stop(now + 0.8);
        
        // Note 2 (A5) played shortly after
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.frequency.setValueAtTime(880.00, now + 0.15);
        gain2.gain.setValueAtTime(0.3, now + 0.15);
        gain2.gain.exponentialRampToValueAtTime(0.0001, now + 1.0);
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.start(now + 0.15);
        osc2.stop(now + 1.0);
      } else if (type === 'tick') {
        // Ultra-subtle wooden analog tick
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(120, now);
        gain.gain.setValueAtTime(0.015, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.05);
      }
    } catch (e) {
      console.warn("AudioContext failed to start. Needs user interaction gesture first.", e);
    }
  }

  // ==========================================================================
  // 4. UI / Display Helper Functions
  // ==========================================================================
  
  // Format seconds to MM:SS
  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  // Live clock and date in header
  function updateLiveDate() {
    const options = { weekday: 'long', month: 'short', day: 'numeric' };
    const dateText = new Date().toLocaleDateString('en-US', options);
    liveDateDisplay.textContent = dateText;
  }
  updateLiveDate();

  // Update SVGRadial Progress Ring
  function updateTimerRing() {
    const totalDuration = state.timer.duration;
    const timeLeft = state.timer.timeLeft;
    const progressPercent = ((totalDuration - timeLeft) / totalDuration) * 100;
    
    // Circle circumference for r=90 is 2 * PI * 90 = 565.48
    const circumference = 565.48;
    const offset = circumference - (progressPercent / 100) * circumference;
    timerProgressRing.style.strokeDashoffset = offset;
  }

  // ==========================================================================
  // 5. Core Business Logic: Focus Analytics Dashboard
  // ==========================================================================
  
  function updateAnalytics() {
    // Top Banner Stats updates
    statFocusTime.textContent = `${state.focusMinutesToday}m`;
    
    const completedTasksCount = state.tasks.filter(t => t.completed).length;
    statTasksCount.textContent = completedTasksCount;
    
    statDailyStreak.textContent = `${state.dailyStreak}d`;
    
    // Habits completion score calculation (today completion percentage)
    const habitCount = state.habits.length;
    let habitsCompletedToday = 0;
    state.habits.forEach(h => {
      // we assume today is the last cell index (index 27)
      if (h.completedDays.includes(27)) {
        habitsCompletedToday++;
      }
    });
    const habitScore = habitCount > 0 ? Math.round((habitsCompletedToday / habitCount) * 100) : 0;
    statHabitsStreak.textContent = `${habitScore}%`;
    
    // Analytics Graph Calculations (visual bars)
    // 1. Focus Time: standard daily goal of 120 minutes focus
    const focusGoalPercent = Math.min(Math.round((state.focusMinutesToday / 120) * 100), 100);
    barFocusFill.style.width = `${focusGoalPercent}%`;
    barFocusValue.textContent = `${focusGoalPercent}%`;
    
    // 2. Tasks Completed Percentage
    const tasksTotal = state.tasks.length;
    const tasksCompletedPercent = tasksTotal > 0 ? Math.min(Math.round((completedTasksCount / tasksTotal) * 100), 100) : 0;
    barTasksFill.style.width = `${tasksCompletedPercent}%`;
    barTasksValue.textContent = `${tasksCompletedPercent}%`;
    
    // 3. Habits Board complete percentage
    barHabitsFill.style.width = `${habitScore}%`;
    barHabitsValue.textContent = `${habitScore}%`;
    
    // Reactive AI Insight generation
    if (state.focusMinutesToday === 0) {
      insightText1.textContent = "Start your focus timer! The ideal productivity chunk is 25 minutes of deep focus.";
    } else if (state.focusMinutesToday < 50) {
      insightText1.textContent = "Nice progress! You are entering a state of high creative baseline. Keep going.";
    } else {
      insightText1.textContent = "Spectacular deep focus day! Your brain waves are primed. Take healthy breaks!";
    }
    
    if (tasksCompletedPercent === 0) {
      insightText2.textContent = "No tasks completed yet. Check off small micro-tasks to jumpstart momentum!";
    } else if (tasksCompletedPercent === 100) {
      insightText2.textContent = "Outstanding! 100% task velocity. Feel free to clear the completed list or add a break.";
    } else {
      insightText2.textContent = `Task velocity is at ${tasksCompletedPercent}%. Keep ticking off focus items.`;
    }
  }

  // ==========================================================================
  // 6. Focus Timer Core Logic
  // ==========================================================================
  
  function updateTimerUI() {
    timerCountdown.textContent = formatTime(state.timer.timeLeft);
    updateTimerRing();
    
    // Button design switches
    if (state.timer.isRunning) {
      btnTimerAction.className = 'timer-btn pause';
      timerBtnText.textContent = 'Pause Session';
      
      // Highlight animated border class
      document.getElementById('focus').style.borderColor = 'hsl(var(--primary) / 0.5)';
    } else {
      btnTimerAction.className = 'timer-btn';
      // Mode button texts
      if (state.timer.mode === 'pomodoro') {
        timerBtnText.textContent = 'Start Focus';
        timerStatus.textContent = 'Stay Focused';
      } else if (state.timer.mode === 'short') {
        timerBtnText.textContent = 'Start Break';
        timerStatus.textContent = 'Recharge Mind';
      } else {
        timerBtnText.textContent = 'Start Break';
        timerStatus.textContent = 'Relax Session';
      }
      document.getElementById('focus').style.borderColor = 'hsl(var(--card-border))';
    }
  }
  
  function switchTimerMode(mode) {
    // stop timer
    clearInterval(state.timer.intervalId);
    state.timer.isRunning = false;
    state.timer.intervalId = null;
    state.timer.mode = mode;
    
    // mode variables setup
    if (mode === 'pomodoro') {
      state.timer.duration = 25 * 60;
      btnModePomodoro.classList.add('active');
      btnModeShort.classList.remove('active');
      btnModeLong.classList.remove('active');
    } else if (mode === 'short') {
      state.timer.duration = 5 * 60;
      btnModePomodoro.classList.remove('active');
      btnModeShort.classList.add('active');
      btnModeLong.classList.remove('active');
    } else if (mode === 'long') {
      state.timer.duration = 15 * 60;
      btnModePomodoro.classList.remove('active');
      btnModeShort.classList.remove('active');
      btnModeLong.classList.add('active');
    }
    
    state.timer.timeLeft = state.timer.duration;
    updateTimerUI();
  }

  function handleTimerCompleted() {
    clearInterval(state.timer.intervalId);
    state.timer.isRunning = false;
    state.timer.intervalId = null;
    
    if (state.timer.mode === 'pomodoro') {
      // Focus Completed
      playSound('focus-end');
      state.focusMinutesToday += Math.round(state.timer.duration / 60);
      localStorage.setItem('zenflow-focus-mins', state.focusMinutesToday);
      
      // Auto toggle a micro-break!
      switchTimerMode('short');
      timerStatus.textContent = 'Focus Done! Break time!';
    } else {
      // Break Completed
      playSound('break-end');
      switchTimerMode('pomodoro');
      timerStatus.textContent = 'Break finished! Back to Focus!';
    }
    
    updateAnalytics();
  }

  function runTimerCountdown() {
    if (state.timer.timeLeft > 0) {
      state.timer.timeLeft--;
      // subtle ticking sound
      if (state.timer.timeLeft <= 5) {
        playSound('tick');
      }
      updateTimerUI();
    } else {
      handleTimerCompleted();
    }
  }

  btnTimerAction.addEventListener('click', () => {
    // Resume audio context for synthesized sounds on click gesture
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
      const testCtx = new AudioContext();
      testCtx.resume();
    }

    if (state.timer.isRunning) {
      // Pause
      clearInterval(state.timer.intervalId);
      state.timer.isRunning = false;
      state.timer.intervalId = null;
    } else {
      // Start/Play
      state.timer.isRunning = true;
      state.timer.intervalId = setInterval(runTimerCountdown, 1000);
      
      if (state.timer.mode === 'pomodoro') {
        timerStatus.textContent = 'Focusing...';
      } else {
        timerStatus.textContent = 'Resting...';
      }
    }
    updateTimerUI();
  });

  btnTimerReset.addEventListener('click', () => {
    switchTimerMode(state.timer.mode);
  });

  btnModePomodoro.addEventListener('click', () => switchTimerMode('pomodoro'));
  btnModeShort.addEventListener('click', () => switchTimerMode('short'));
  btnModeLong.addEventListener('click', () => switchTimerMode('long'));

  btnSoundToggle.addEventListener('click', () => {
    state.timer.soundEnabled = !state.timer.soundEnabled;
    localStorage.setItem('zenflow-sound', state.timer.soundEnabled);
    
    if (state.timer.soundEnabled) {
      btnSoundToggle.title = 'Sound alerts enabled';
      btnSoundToggle.style.color = 'hsl(var(--text-primary))';
      btnSoundToggle.style.background = 'hsl(var(--text-primary) / 0.05)';
      document.getElementById('sound-icon-svg').innerHTML = `
        <path stroke-linecap="round" stroke-linejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z"/>`;
    } else {
      btnSoundToggle.title = 'Sound alerts muted';
      btnSoundToggle.style.color = 'hsl(var(--text-muted))';
      btnSoundToggle.style.background = 'transparent';
      document.getElementById('sound-icon-svg').innerHTML = `
        <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 9.75L19.5 12m0 0l2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-6L4.72 5.03a.75.75 0 00-1.28.53v12.88a.75.75 0 001.28.53L9 14.25m0 0h2.25a2.25 2.25 0 002.25-2.25V9.75A2.25 2.25 0 0011.25 7.5H9z"/>`;
    }
  });

  // ==========================================================================
  // 7. Interactive Tasks List Engine
  // ==========================================================================
  
  function saveTasks() {
    localStorage.setItem('zenflow-tasks', JSON.stringify(state.tasks));
  }

  function renderTasks() {
    // Clear list
    taskList.innerHTML = '';
    
    // Filter tasks
    const filteredTasks = state.tasks.filter(task => {
      if (state.taskFilter === 'all') return true;
      return task.category === state.taskFilter;
    });
    
    const totalCount = state.tasks.length;
    const completedCount = state.tasks.filter(t => t.completed).length;
    taskCompletionStats.textContent = `${completedCount} of ${totalCount} completed`;
    
    if (filteredTasks.length === 0) {
      taskList.innerHTML = `
        <div class="task-empty-state" id="tasks-empty-placeholder">
          <svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          <span>No active tasks in this filter.</span>
        </div>`;
      updateAnalytics();
      return;
    }
    
    filteredTasks.forEach(task => {
      const taskDiv = document.createElement('div');
      taskDiv.className = `task-item ${task.completed ? 'completed' : ''}`;
      taskDiv.id = `task-item-${task.id}`;
      
      taskDiv.innerHTML = `
        <div class="task-left">
          <label class="task-checkbox-container" aria-label="Toggle task state">
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} data-id="${task.id}">
            <span class="task-checkmark"></span>
          </label>
          <span class="task-text task-text-span">${escapeHtml(task.name)}</span>
        </div>
        <div class="task-actions-right">
          <span class="task-category ${task.category}">${task.category}</span>
          <button class="delete-task-btn" data-id="${task.id}" aria-label="Delete Task">
            <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
            </svg>
          </button>
        </div>`;
      
      taskList.appendChild(taskDiv);
    });

    // Checkbox Listeners
    taskList.querySelectorAll('.task-checkbox').forEach(chk => {
      chk.addEventListener('change', (e) => {
        const id = e.target.getAttribute('data-id');
        const task = state.tasks.find(t => t.id === id);
        if (task) {
          task.completed = e.target.checked;
          saveTasks();
          
          // Re-render task item class visually
          const div = document.getElementById(`task-item-${id}`);
          if (task.completed) {
            div.classList.add('completed');
          } else {
            div.classList.remove('completed');
          }
          
          updateAnalytics();
        }
      });
    });

    // Delete Buttons Listeners
    taskList.querySelectorAll('.delete-task-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const btnNode = e.currentTarget;
        const id = btnNode.getAttribute('data-id');
        state.tasks = state.tasks.filter(t => t.id !== id);
        saveTasks();
        renderTasks();
        updateAnalytics();
      });
    });
    
    updateAnalytics();
  }

  // Task Filters Event Listeners
  const filterBtns = [filterAllBtn, filterFocusBtn, filterWorkBtn, filterPersonalBtn, filterHealthBtn];
  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      state.taskFilter = e.target.getAttribute('data-filter');
      renderTasks();
    });
  });

  // Adding Task Category Pill Selector
  const categoryPills = document.querySelectorAll('.category-pill-select .category-pill');
  categoryPills.forEach(pill => {
    pill.addEventListener('click', (e) => {
      categoryPills.forEach(p => {
        p.classList.remove('active');
        p.setAttribute('aria-checked', 'false');
      });
      e.target.classList.add('active');
      e.target.setAttribute('aria-checked', 'true');
      state.selectedCategory = e.target.getAttribute('data-cat');
    });
  });

  // Task form submission
  formAddTask.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = inputTaskName.value.trim();
    if (!name) return;
    
    const newTask = {
      id: Date.now().toString(),
      name: name,
      category: state.selectedCategory,
      completed: false
    };
    
    state.tasks.push(newTask);
    saveTasks();
    
    inputTaskName.value = '';
    renderTasks();
  });

  // Escape HTML helper
  function escapeHtml(text) {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, function(m) { return map[m]; });
  }

  // ==========================================================================
  // 8. Habit Board Contribution Grid (GitHub Contributions Graph engine)
  // ==========================================================================
  
  function saveHabits() {
    localStorage.setItem('zenflow-habits', JSON.stringify(state.habits));
  }

  function renderHabits() {
    habitsGridContainer.innerHTML = '';
    
    state.habits.forEach(habit => {
      const habitRow = document.createElement('div');
      habitRow.className = 'habit-row';
      habitRow.id = `habit-row-${habit.id}`;
      
      // Calculate current streak visually
      let streakString = `${habit.streak}d streak`;
      if (habit.streak === 0) streakString = 'No streak';
      
      habitRow.innerHTML = `
        <div class="habit-details">
          <span class="habit-name">${escapeHtml(habit.name)}</span>
          <span class="habit-streak">
            <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24" style="margin-right:2px;">
              <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
              <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
            ${streakString}
          </span>
        </div>
        <div class="habit-grid" data-habit-id="${habit.id}">
          <!-- Contribution block cells will be appended here -->
        </div>`;
      
      habitsGridContainer.appendChild(habitRow);
      
      const gridElement = habitRow.querySelector('.habit-grid');
      
      // Generate a 4-week grid (28 cells: 0 to 27)
      // Cell 27 represents 'Today'
      for (let i = 0; i < 28; i++) {
        const cell = document.createElement('div');
        cell.className = 'habit-cell';
        cell.setAttribute('data-index', i);
        
        // Label date index
        cell.title = `Day ${i + 1}`;
        
        if (habit.completedDays.includes(i)) {
          cell.classList.add('completed');
        }
        
        if (i === 27) {
          cell.classList.add('today');
          cell.title = "Today";
        }
        
        // Click grid cell to toggle habit completion history
        cell.addEventListener('click', (e) => {
          const index = parseInt(e.target.getAttribute('data-index'));
          const completedIndex = habit.completedDays.indexOf(index);
          
          if (completedIndex > -1) {
            // Remove completion
            habit.completedDays.splice(completedIndex, 1);
            e.target.classList.remove('completed');
          } else {
            // Add completion
            habit.completedDays.push(index);
            e.target.classList.add('completed');
            playSound('tick');
          }
          
          // Re-calculate streaks on completion toggled
          calculateHabitStreak(habit);
          saveHabits();
          
          // Refresh row details text quickly
          const rowStreak = habitRow.querySelector('.habit-streak');
          rowStreak.innerHTML = `
            <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24" style="margin-right:2px;">
              <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
              <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
            ${habit.streak}d streak`;
          
          updateAnalytics();
        });
        
        gridElement.appendChild(cell);
      }
    });
    
    updateAnalytics();
  }

  // Calculate current streak based on daily consecutive completions backwards
  function calculateHabitStreak(habit) {
    let streak = 0;
    // We walk backwards from today (cell 27)
    for (let i = 27; i >= 0; i--) {
      if (habit.completedDays.includes(i)) {
        streak++;
      } else {
        // If we break streak before today, break, but if today is empty check if yesterday keeps streak
        if (i === 27) continue;
        break;
      }
    }
    habit.streak = streak;
  }

  // Habit Form Submit
  formAddHabit.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = inputHabitName.value.trim();
    if (!name) return;
    
    const newHabit = {
      id: 'hab-' + Date.now().toString(),
      name: name,
      streak: 0,
      completedDays: [] // empty grid starts off clean
    };
    
    state.habits.push(newHabit);
    saveHabits();
    
    inputHabitName.value = '';
    renderHabits();
  });

  // ==========================================================================
  // 9. Premium Theme Switching Engine & Glassmorphism Adapters
  // ==========================================================================
  
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    
    if (state.theme === 'light') {
      themeToggleText.textContent = 'Dark Mode';
      themeToggleBtn.querySelector('.sun-icon').innerHTML = `
        <path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />`;
      // dim blob strength slightly in light theme for reading clarity
      document.getElementById('blob-primary').style.opacity = '0.07';
      document.getElementById('blob-accent').style.opacity = '0.07';
    } else {
      themeToggleText.textContent = 'Light Mode';
      themeToggleBtn.querySelector('.sun-icon').innerHTML = `
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m0 13.5V21m8.966-8.966h-2.25m-13.5 0h-2.25m17.364-6.364l-1.591 1.591M6.343 17.657l-1.591 1.591m12.728 0l-1.591-1.591M6.343 6.343L4.752 4.752M12 7.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9z" />`;
      document.getElementById('blob-primary').style.opacity = '0.12';
      document.getElementById('blob-accent').style.opacity = '0.12';
    }
  }

  themeToggleBtn.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('zenflow-theme', state.theme);
    applyTheme();
  });

  // Track Mouse coordinate pointer to slightly skew glass blobs behind - Premium Microinteraction
  window.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    const primaryBlob = document.getElementById('blob-primary');
    const accentBlob = document.getElementById('blob-accent');
    
    primaryBlob.style.transform = `translate(${x * 40}px, ${y * 40}px)`;
    accentBlob.style.transform = `translate(${x * -40}px, ${y * -40}px)`;
  });

  // ==========================================================================
  // 10. Initialise Renders & App Initial states
  // ==========================================================================
  
  applyTheme();
  switchTimerMode('pomodoro');
  renderTasks();
  renderHabits();
  updateAnalytics();

});
