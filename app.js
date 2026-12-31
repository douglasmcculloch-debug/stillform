/* ==========================================================
   StillForm — Application Controller
   Meditation · Stretching · Floor Pilates · Floor Exercises
   Basic Barbell Lifting · Riding the Bike
   ========================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'stillform_studio_state_v3';

  const MODALITIES = {
    meditation: { label: 'Meditation', short: 'Meditation', colorVar: 'var(--mod-meditation)', css: 'mod-meditation' },
    stretching: { label: 'Stretching', short: 'Stretching', colorVar: 'var(--mod-stretching)', css: 'mod-stretching' },
    pilates:    { label: 'Floor Pilates', short: 'Pilates', colorVar: 'var(--mod-pilates)', css: 'mod-pilates' },
    floor:      { label: 'Floor Exercises', short: 'Floor', colorVar: 'var(--mod-floor)', css: 'mod-floor' },
    barbell:    { label: 'Barbell Lifting', short: 'Barbell', colorVar: 'var(--mod-barbell)', css: 'mod-barbell' },
    bike:       { label: 'Bowflex Bike', short: 'Bowflex Bike', colorVar: 'var(--mod-bike)', css: 'mod-bike' }
  };

  const VELOCORE_PRESETS = [
    {
      id: 'vc_zone2',
      title: 'Morning Zone-2 Flush',
      program: 'Adaptive Workout',
      frame: 'Stationary Mode',
      duration: 20,
      resistance: 28,
      cadence: 80,
      burnRate: 7.5,
      desc: 'Steady nasal-breathing spin (Res 22–32 · 75–85 RPM). Warms up legs before Floor Pilates or stretching.'
    },
    {
      id: 'vc_lean_explore',
      title: 'Explore the World: Lean Core Ride',
      program: 'Explore the World (Scenic)',
      frame: 'Lean Mode',
      duration: 25,
      resistance: 38,
      cadence: 76,
      burnRate: 9.2,
      desc: 'Unlock Lean Mode and flow smoothly into scenic corners to engage obliques, shoulders, and lower back.'
    },
    {
      id: 'vc_adaptive_int',
      title: 'Adaptive Burn Intervals',
      program: 'Adaptive Workout',
      frame: 'Mixed (Stationary + Lean)',
      duration: 25,
      resistance: 48,
      cadence: 86,
      burnRate: 11.0,
      desc: 'Follow your personalized burn-rate gauge (Res 35–65), then unlock Lean Mode for the final 5-minute climb.'
    },
    {
      id: 'vc_recovery',
      title: 'Low-Impact Recovery Spin',
      program: 'Streaming Ride (TV / YouTube)',
      frame: 'Stationary Mode',
      duration: 15,
      resistance: 20,
      cadence: 74,
      burnRate: 6.0,
      desc: 'Light flush (Res 15–25) while watching YouTube or a show. Pair directly with Stretching for Men afterward.'
    }
  ];

  const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const DAY_FULL = { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday', Sun: 'Sunday' };

  const STUDIO_PHOTOS = [
    { src: 'assets/studio-leg-circle.jpg', alt: 'Sunlit studio single leg circle practice overlooking warm hills' },
    { src: 'assets/studio-extension.jpg', alt: 'Sunlit studio prone extension stretch overlooking warm valley' }
  ];

  const DAILY_QUOTES = [
    { theme: 'Gratitude', text: "If the only prayer you said in your whole life was, 'thank you,' that would suffice.", author: 'Meister Eckhart' },
    { theme: 'Grace', text: 'I do not at all understand the mystery of grace—only that it meets us where we are but does not leave us where it found us.', author: 'Anne Lamott' },
    { theme: 'Motivation', text: 'Start where you are. Use what you have. Do what you can.', author: 'Arthur Ashe' },
    { theme: 'Inspiration', text: 'Dwell on the beauty of life. Watch the stars, and see yourself running with them.', author: 'Marcus Aurelius' },

    { theme: 'Gratitude', text: 'Gratitude is not only the greatest of virtues, but the parent of all others.', author: 'Marcus Tullius Cicero' },
    { theme: 'Grace', text: 'Let your life lightly dance on the edges of Time like dew on the tip of a leaf.', author: 'Rabindranath Tagore' },
    { theme: 'Motivation', text: 'A journey of a thousand miles begins with a single step.', author: 'Lao Tzu' },
    { theme: 'Inspiration', text: 'Keep your face always toward the sunshine—and shadows will fall behind you.', author: 'Walt Whitman' },

    { theme: 'Gratitude', text: 'Reflect upon your present blessings, of which every man has plenty; not on your past misfortunes, of which all men have some.', author: 'Charles Dickens' },
    { theme: 'Grace', text: "Grace isn't a little prayer you chant before receiving a meal. It's a way to live.", author: 'Jacqueline Winspear' },
    { theme: 'Motivation', text: 'We are what we repeatedly do. Excellence, then, is not an act, but a habit.', author: 'Will Durant' },
    { theme: 'Inspiration', text: 'Write it on your heart that every day is the best day in the year.', author: 'Ralph Waldo Emerson' },

    { theme: 'Gratitude', text: 'Piglet noticed that even though he had a Very Small Heart, it could hold a rather large amount of Gratitude.', author: 'A. A. Milne' },
    { theme: 'Grace', text: 'Grace is the beauty of form under the influence of freedom.', author: 'Friedrich Schiller' },
    { theme: 'Motivation', text: 'Well begun is half done.', author: 'Aristotle' },
    { theme: 'Inspiration', text: 'Look deep into nature, and then you will understand everything better.', author: 'Albert Einstein' },

    { theme: 'Gratitude', text: 'It is not joy that makes us grateful; it is gratitude that makes us joyful.', author: 'David Steindl-Rast' },
    { theme: 'Grace', text: 'Be gentle with yourself. You are a child of the universe, no less than the trees and the stars.', author: 'Max Ehrmann' },
    { theme: 'Motivation', text: "Believe you can and you're halfway there.", author: 'Theodore Roosevelt' },
    { theme: 'Inspiration', text: 'Tell me, what is it you plan to do with your one wild and precious life?', author: 'Mary Oliver' },

    { theme: 'Gratitude', text: 'As we express our gratitude, we must never forget that the highest appreciation is not to utter words, but to live by them.', author: 'John F. Kennedy' },
    { theme: 'Grace', text: 'In the midst of winter, I found there was, within me, an invincible summer.', author: 'Albert Camus' },
    { theme: 'Motivation', text: 'Small deeds done are better than great deeds planned.', author: 'Peter Marshall' },
    { theme: 'Inspiration', text: "Try to be a rainbow in someone else's cloud.", author: 'Maya Angelou' },

    { theme: 'Gratitude', text: 'Wear gratitude like a cloak and it will feed every corner of your life.', author: 'Rumi' },
    { theme: 'Grace', text: 'Nothing is softer or more flexible than water, yet nothing can resist it.', author: 'Lao Tzu' },
    { theme: 'Motivation', text: 'The secret of getting ahead is getting started.', author: 'Mark Twain' },
    { theme: 'Inspiration', text: 'The best and most beautiful things in the world cannot be seen or even touched—they must be felt with the heart.', author: 'Helen Keller' },

    { theme: 'Gratitude', text: 'Gratitude unlocks the fullness of life. It turns what we have into enough, and more.', author: 'Melody Beattie' },
    { theme: 'Grace', text: 'Have patience with everything that remains unsolved in your heart.', author: 'Rainer Maria Rilke' },
    { theme: 'Motivation', text: 'It does not matter how slowly you go as long as you do not stop.', author: 'Confucius' },
    { theme: 'Inspiration', text: 'Happiness is not something ready made. It comes from your own actions.', author: 'Dalai Lama' },

    { theme: 'Gratitude', text: 'Feeling gratitude and not expressing it is like wrapping a present and not giving it.', author: 'William Arthur Ward' },
    { theme: 'Grace', text: 'Breathe in deeply to bring your mind home to your body.', author: 'Thich Nhat Hanh' },
    { theme: 'Motivation', text: "You don't have to see the whole staircase, just take the first step.", author: 'Martin Luther King Jr.' },
    { theme: 'Inspiration', text: 'Go confidently in the direction of your dreams. Live the life you have imagined.', author: 'Henry David Thoreau' },

    { theme: 'Gratitude', text: 'When I started counting my blessings, my whole life turned around.', author: 'Willie Nelson' },
    { theme: 'Grace', text: 'Finish each day and be done with it. Tomorrow is a new day; begin it well and serenely.', author: 'Ralph Waldo Emerson' },
    { theme: 'Motivation', text: 'What you do today can improve all your tomorrows.', author: 'Ralph Marston' },
    { theme: 'Inspiration', text: 'With the new day comes new strength and new thoughts.', author: 'Eleanor Roosevelt' },

    { theme: 'Gratitude', text: 'Acknowledging the good that you already have in your life is the foundation for all abundance.', author: 'Eckhart Tolle' },
    { theme: 'Grace', text: 'Talk to yourself like you would to someone you love.', author: 'Brené Brown' },
    { theme: 'Motivation', text: 'Little by little, a little becomes a lot.', author: 'Tanzanian Proverb' },
    { theme: 'Inspiration', text: 'In every walk with nature one receives far more than he seeks.', author: 'John Muir' },

    { theme: 'Gratitude', text: 'Enjoy the little things, for one day you may look back and realize they were the big things.', author: 'Robert Brault' },
    { theme: 'Grace', text: "Courage doesn't always roar. Sometimes courage is the quiet voice at the end of the day saying, 'I will try again tomorrow.'", author: 'Mary Anne Radmacher' },
    { theme: 'Motivation', text: 'Energy and persistence conquer all things.', author: 'Benjamin Franklin' },
    { theme: 'Inspiration', text: 'Light tomorrow with today.', author: 'Elizabeth Barrett Browning' },

    { theme: 'Gratitude', text: 'He is a wise man who does not grieve for the things which he has not, but rejoices for those which he has.', author: 'Epictetus' },
    { theme: 'Grace', text: "There is a crack in everything; that's how the light gets in.", author: 'Leonard Cohen' },
    { theme: 'Motivation', text: 'Act as if what you do makes a difference. It does.', author: 'William James' },
    { theme: 'Inspiration', text: 'When we are no longer able to change a situation, we are challenged to change ourselves.', author: 'Viktor E. Frankl' },

    { theme: 'Gratitude', text: 'No duty is more urgent than that of returning thanks.', author: 'James Allen' },
    { theme: 'Grace', text: 'Let yourself be silently drawn by the strange pull of what you really love. It will not lead you astray.', author: 'Rumi' },
    { theme: 'Motivation', text: 'How we spend our days is, of course, how we spend our lives.', author: 'Annie Dillard' },
    { theme: 'Inspiration', text: 'Begin at once to live, and count each separate day as a separate life.', author: 'Seneca' },

    { theme: 'Gratitude', text: 'Cultivate the habit of being grateful for every good thing that comes to you, and to give thanks continuously.', author: 'Ralph Waldo Emerson' },
    { theme: 'Grace', text: "Forgive yourself for not knowing what you didn't know before you learned it.", author: 'Maya Angelou' },
    { theme: 'Motivation', text: 'Success is the sum of small efforts, repeated day in and day out.', author: 'Robert Collier' },
    { theme: 'Inspiration', text: 'The sun is new each day.', author: 'Heraclitus' }
  ];

  function getDailyQuote(date = new Date()) {
    const dayNumber = Math.floor(
      Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000
    );
    const idx = ((dayNumber % DAILY_QUOTES.length) + DAILY_QUOTES.length) % DAILY_QUOTES.length;
    return DAILY_QUOTES[idx];
  }

  const ROUTINE_TEMPLATES = [
    {
      id: 'sunlit_balance',
      name: 'Sunlit Daily Balance',
      subtitle: 'Meditation + Floor Pilates + 2 Barbell days + Bike & Men\'s Stretching',
      schedule: {
        Mon: [
          { id: 'rb1', type: 'meditation', title: '5-Min Calming Meditation', duration: 5, link: 'studio:queue' },
          { id: 'rb2', type: 'pilates', title: 'Basic Floor Pilates Poster', duration: 18, link: 'poster:pilates' }
        ],
        Tue: [
          { id: 'rb3', type: 'barbell', title: 'Basic Barbell & Small Weights A', duration: 25, link: 'poster:weights' },
          { id: 'rb4', type: 'stretching', title: 'Stretching for Men Cool-Down', duration: 12, link: 'poster:stretching' }
        ],
        Wed: [
          { id: 'rb5', type: 'meditation', title: 'Morning Mini Meditation', duration: 10, link: 'studio:queue' },
          { id: 'rb6', type: 'bike', title: 'Bowflex Bike — Explore the World (Lean)', duration: 25, link: 'trainer:velocore' }
        ],
        Thu: [
          { id: 'rb7', type: 'pilates', title: 'Core & Full-Body Pilates Video', duration: 20, link: 'studio:queue' },
          { id: 'rb8', type: 'stretching', title: 'Hips, Hamstrings & Spine Stretch', duration: 10, link: 'poster:stretching' }
        ],
        Fri: [
          { id: 'rb9', type: 'barbell', title: 'Basic Barbell & Small Weights B', duration: 25, link: 'poster:weights' },
          { id: 'rb10', type: 'meditation', title: 'Post-Lift Breathing Reset', duration: 5, link: '' }
        ],
        Sat: [
          { id: 'rb11', type: 'bike', title: 'Bowflex Bike Adaptive Ride', duration: 30, link: 'trainer:velocore' },
          { id: 'rb12', type: 'stretching', title: 'Full Stretching for Men Poster', duration: 15, link: 'poster:stretching' }
        ],
        Sun: [
          { id: 'rb13', type: 'meditation', title: 'Quiet Sunday Meditation', duration: 10, link: 'studio:queue' },
          { id: 'rb14', type: 'floor', title: 'Gentle Floor Mobility & Rest', duration: 12, link: 'poster:pilates' }
        ]
      }
    },
    {
      id: 'strength_supple',
      name: 'Strength & Supple 3-Day',
      subtitle: '3 focused Basic Barbell sessions paired with Men\'s Stretching & Pilates recovery',
      schedule: {
        Mon: [
          { id: 'ss1', type: 'barbell', title: 'Barbell Squat, Row & Floor Press', duration: 30, link: 'poster:weights' },
          { id: 'ss2', type: 'stretching', title: 'Post-Lift Men\'s Stretch', duration: 10, link: 'poster:stretching' }
        ],
        Tue: [
          { id: 'ss3', type: 'meditation', title: 'Morning Calm Meditation', duration: 10, link: 'studio:queue' },
          { id: 'ss4', type: 'pilates', title: 'Beginner Pilates Mat for Men', duration: 15, link: 'studio:queue' }
        ],
        Wed: [
          { id: 'ss5', type: 'barbell', title: 'Romanian Deadlift, OHP & Split Squat', duration: 30, link: 'poster:weights' },
          { id: 'ss6', type: 'stretching', title: 'Hip Flexor & Hamstring Release', duration: 10, link: 'poster:stretching' }
        ],
        Thu: [
          { id: 'ss7', type: 'bike', title: 'Recovery Spin Ride', duration: 20, link: 'studio:queue' },
          { id: 'ss8', type: 'floor', title: 'Floor Core & Spine Decompression', duration: 12, link: 'poster:pilates' }
        ],
        Fri: [
          { id: 'ss9', type: 'barbell', title: 'Full Small Weights & Barbell Circuit', duration: 28, link: 'poster:weights' },
          { id: 'ss10', type: 'meditation', title: '5-Min Unwind Breath', duration: 5, link: '' }
        ],
        Sat: [
          { id: 'ss11', type: 'stretching', title: 'Full Stretching for Men Sheet', duration: 15, link: 'poster:stretching' }
        ],
        Sun: [
          { id: 'ss12', type: 'meditation', title: 'Morning Mini Meditation', duration: 10, link: 'studio:queue' }
        ]
      }
    },
    {
      id: 'gentle_morning',
      name: 'Gentle Morning Flow',
      subtitle: 'Light 20–25 min daily ritual: Meditation → Stretching/Pilates → Optional Bike',
      schedule: {
        Mon: [
          { id: 'gm1', type: 'meditation', title: '5-Min Calming Meditation', duration: 5, link: 'studio:queue' },
          { id: 'gm2', type: 'stretching', title: 'Stretching for Men Poster', duration: 15, link: 'poster:stretching' }
        ],
        Tue: [
          { id: 'gm3', type: 'meditation', title: '5-Min Calming Meditation', duration: 5, link: 'studio:queue' },
          { id: 'gm4', type: 'pilates', title: 'Basic Floor Pilates Poster', duration: 18, link: 'poster:pilates' }
        ],
        Wed: [
          { id: 'gm5', type: 'bike', title: 'Morning Bike Ride', duration: 20, link: 'studio:queue' },
          { id: 'gm6', type: 'stretching', title: 'Calves & Hips Cool-Down', duration: 8, link: 'poster:stretching' }
        ],
        Thu: [
          { id: 'gm7', type: 'meditation', title: 'Morning Mini Meditation', duration: 10, link: 'studio:queue' },
          { id: 'gm8', type: 'barbell', title: 'Light Dumbbells & Basic Barbell', duration: 20, link: 'poster:weights' }
        ],
        Fri: [
          { id: 'gm9', type: 'pilates', title: 'Beginner Pilates Mat for Men', duration: 15, link: 'studio:queue' },
          { id: 'gm10', type: 'stretching', title: 'Spine & Shoulder Openers', duration: 10, link: 'poster:stretching' }
        ],
        Sat: [
          { id: 'gm11', type: 'bike', title: 'Leisure Bike Ride', duration: 25, link: '' }
        ],
        Sun: [
          { id: 'gm12', type: 'meditation', title: 'Morning Mini Meditation', duration: 10, link: 'studio:queue' },
          { id: 'gm13', type: 'floor', title: 'Slow Floor Stretch & Child\'s Pose', duration: 10, link: 'poster:pilates' }
        ]
      }
    }
  ];

  /* ==================== DEFAULT SEED STATE ==================== */

  function isoDateOffset(daysAgo) {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function createDefaultState() {
    return {
      profile: {
        name: '',
        weeklyGoalMinutes: 180,
        level: 'Steady Intermediate',
        focus: 'Calm, Mobility & Joint Strength',
        tightAreas: 'Hips, hamstrings, lower back, and shoulders'
      },
      heroPhotoIndex: 0,
      activePlaylistId: 'pl_morning',
      activeVideoId: 'v_honest_5',
      playlists: [
        {
          id: 'pl_morning',
          name: 'Morning Calm & Pilates',
          videos: [
            {
              id: 'v_honest_5',
              ytId: 'i50ZAs7v9es',
              title: '5 MINUTE Calming Meditation (With Guiding Voice)',
              channel: 'The Honest Guys',
              type: 'meditation',
              duration: 5
            },
            {
              id: 'v_lehmann_10',
              ytId: 'wm4_M8LBkd4',
              title: 'Morning mini meditation (10 mn)',
              channel: 'Jonathan & Jeanne Lehmann',
              type: 'meditation',
              duration: 10
            },
            {
              id: 'v_pilates_men_1',
              ytId: '9arbwt1XwH8',
              title: 'Beginner Pilates Mat for Men 1',
              channel: 'Pilates & Fitness TV',
              type: 'pilates',
              duration: 11
            },
            {
              id: 'v_tabbi_20',
              ytId: '0B3zul8XT1w',
              title: '20MIN core & full-body pilates workout (Male Instructor)',
              channel: 'HOUSE OF TABBI',
              type: 'pilates',
              duration: 22
            },
            {
              id: 'v_strengthside_15',
              ytId: 'jNzhD3skhRA',
              title: 'Full Body Stretching Routine — 15 Min Follow Along',
              channel: 'Strength Side',
              type: 'stretching',
              duration: 15
            }
          ]
        },
        {
          id: 'pl_strength_bike',
          name: 'Barbell, Stretch & Bike',
          videos: [
            {
              id: 'v_barbell_1',
              ytId: 'JjhAfIPfQOg',
              title: 'Beginner Full Body Barbell Workout',
              channel: 'Barbell Strength Basics',
              type: 'barbell',
              duration: 18
            },
            {
              id: 'v_strengthside_15b',
              ytId: 'jNzhD3skhRA',
              title: 'Full Body Stretching Routine — 15 Min Follow Along',
              channel: 'Strength Side',
              type: 'stretching',
              duration: 15
            },
            {
              id: 'v_gcn_bike',
              ytId: '7dq6UWX9c6A',
              title: '20 Minute Indoor Cycling Workout',
              channel: 'Global Cycling Network (GCN)',
              type: 'bike',
              duration: 20
            },
            {
              id: 'v_honest_5b',
              ytId: 'i50ZAs7v9es',
              title: '5 MINUTE Calming Meditation (With Guiding Voice)',
              channel: 'The Honest Guys',
              type: 'meditation',
              duration: 5
            }
          ]
        }
      ],
      weeklyRoutine: JSON.parse(JSON.stringify(ROUTINE_TEMPLATES[0].schedule)),
      completedRoutineToday: {}, // { 'YYYY-MM-DD': { blockId: true } }
      posterChecks: { pilates: {}, stretching: {}, weights: {}, medball: {}, backstretch: {} },
      logs: [],
      barbellLifts: [
        { name: 'Barbell Back Squat', weight: 0, setsReps: '—', sessionsAtWeight: 0 },
        { name: 'Romanian Deadlift', weight: 0, setsReps: '—', sessionsAtWeight: 0 },
        { name: 'Barbell Bench / Floor Press', weight: 0, setsReps: '—', sessionsAtWeight: 0 },
        { name: 'Overhead Press', weight: 0, setsReps: '—', sessionsAtWeight: 0 },
        { name: 'Bent-Over Barbell Row', weight: 0, setsReps: '—', sessionsAtWeight: 0 },
        { name: 'Dumbbell Goblet Squat', weight: 0, setsReps: '—', sessionsAtWeight: 0 }
      ]
    };
  }

  let state = loadState();
  let currentView = 'today';
  let currentPosterId = 'pilates';
  let posterArtMode = false;
  let activeTrainerTab = 'routine';
  let logFilter = 'all';
  let logSearch = '';

  // Video session stopwatch
  let studioSeconds = 0;
  let studioTimerHandle = null;

  // Breathing / practice timer
  let breatheTotalSec = 300;
  let breatheRemainingSec = 300;
  let breatheHandle = null;
  let breatheCycleSec = 0;

  // Exercise modal timer
  let exTimerHandle = null;
  let exTimerRemaining = 0;

  // Guided poster circuit runner
  let circuitPosterId = null;
  let circuitIndex = 0;
  let circuitTimerHandle = null;
  let circuitRemaining = 0;
  let circuitRunning = false;

  // Drag & drop tracking for YouTube queue
  let dragVideoIndex = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const def = createDefaultState();
      const merged = {
        ...def,
        ...parsed,
        profile: { ...def.profile, ...(parsed.profile || {}) },
        posterChecks: { ...def.posterChecks, ...(parsed.posterChecks || {}) }
      };
      // Clean up any legacy VeloCore / JRNY text in stored logs or weekly routine
      (merged.logs || []).forEach((l) => {
        if (l.title) {
          l.title = l.title
            .replace(/Bowflex VeloCore\s*(?:—|-)?\s*JRNY\s*/gi, 'Bowflex Bike — ')
            .replace(/VeloCore\s+JRNY\s*(?:—|-)?\s*/gi, 'Bowflex Bike — ')
            .replace(/Bowflex VeloCore\s*\(JRNY Ride\)/gi, 'Bowflex Bike Ride')
            .replace(/\bVeloCore\b/gi, 'Bowflex Bike')
            .replace(/\bJRNY\s*/gi, '');
        }
        if (l.bikeProgram) {
          l.bikeProgram = l.bikeProgram.replace(/\bJRNY\s*/gi, '').trim();
        }
        if (l.notes) {
          l.notes = l.notes.replace(/Bowflex VeloCore/gi, 'Bowflex Bike').replace(/\bVeloCore\b/gi, 'Bowflex Bike').replace(/\bJRNY\s*/gi, '');
        }
      });
      Object.values(merged.weeklyRoutine || {}).forEach((blocks) => {
        (blocks || []).forEach((b) => {
          if (b.title) {
            b.title = b.title
              .replace(/VeloCore\s+JRNY\s*(?:—|-)?\s*/gi, 'Bowflex Bike — ')
              .replace(/\bVeloCore\b/gi, 'Bowflex Bike')
              .replace(/\bJRNY\s*/gi, '');
          }
        });
      });
      return merged;
    } catch (e) {
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  /* ==================== HELPERS ==================== */

  function uid(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  }

  function todayIso() {
    return isoDateOffset(0);
  }

  function todayDayKey() {
    const jsDay = new Date().getDay(); // 0=Sun..6=Sat
    return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][jsDay];
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatClock(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function formatDateNice(iso) {
    if (!iso) return '';
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString(undefined, { month: 'short', day: 'numeric', weekday: 'short' });
  }

  function modTagHtml(type, compact = false) {
    const m = MODALITIES[type] || MODALITIES.floor;
    return `<span class="mod-tag ${m.css}" style="${compact ? 'font-size:0.67rem;padding:2px 7px;' : ''}"><span class="mod-dot"></span>${escapeHtml(compact ? m.short : m.label)}</span>`;
  }

  let toastTimeout = null;
  function showToast(msg) {
    const box = document.getElementById('toastBox');
    if (!box) return;
    box.textContent = msg;
    box.classList.remove('hidden');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => box.classList.add('hidden'), 3200);
  }

  function extractYouTubeId(input) {
    if (!input) return null;
    const trimmed = input.trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
    const patterns = [
      /[?&]v=([a-zA-Z0-9_-]{11})/,
      /youtu\.be\/([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/live\/([a-zA-Z0-9_-]{11})/
    ];
    for (const rx of patterns) {
      const m = trimmed.match(rx);
      if (m && m[1]) return m[1];
    }
    return null;
  }

  function getActivePlaylist() {
    let pl = state.playlists.find((p) => p.id === state.activePlaylistId);
    if (!pl && state.playlists.length) {
      pl = state.playlists[0];
      state.activePlaylistId = pl.id;
    }
    return pl;
  }

  function getWeekLogs(daysBack = 7) {
    const cutoff = isoDateOffset(daysBack - 1);
    return state.logs.filter((l) => l.date >= cutoff);
  }

  function computeStreak() {
    const dates = new Set(state.logs.map((l) => l.date));
    let streak = 0;
    let d = 0;
    // Allow today or yesterday as active streak start (gentle grace)
    if (!dates.has(isoDateOffset(0)) && dates.has(isoDateOffset(1))) {
      d = 1;
    }
    while (dates.has(isoDateOffset(d))) {
      streak++;
      d++;
    }
    return streak;
  }

  function estimate1RM(weight, setsReps) {
    const w = parseFloat(weight);
    if (!w || w <= 0) return null;
    let reps = 8;
    const match = String(setsReps || '').match(/[x×]\s*(\d+)/i);
    if (match) reps = parseInt(match[1], 10);
    if (reps <= 1) return Math.round(w);
    return Math.round(w * (1 + reps / 30));
  }

  /* ==================== NAVIGATION ==================== */

  function switchView(viewName) {
    currentView = viewName;
    document.querySelectorAll('.view-panel').forEach((sec) => {
      sec.classList.toggle('hidden', sec.id !== `view-${viewName}`);
    });
    document.querySelectorAll('.nav-item, .tablet-nav-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });
    closeMobileSidebar();
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar')?.classList.remove('open');
    document.getElementById('sidebarScrim')?.classList.add('hidden');
  }

  /* ==================== RENDER: SIDEBAR & COUNTS ==================== */

  function renderSidebarMeta() {
    const pl = getActivePlaylist();
    const qCount = pl ? pl.videos.length : 0;
    const navQ = document.getElementById('navCountQueue');
    if (navQ) navQ.textContent = qCount;
    const navL = document.getElementById('navCountLog');
    if (navL) navL.textContent = state.logs.length;

    const navH = document.getElementById('navHealthStatus');
    if (navH && window.StillFormHealth) {
      const hs = window.StillFormHealth.getState();
      if (hs.googleApi.connected) {
        navH.textContent = 'Synced';
      } else if (hs.dailyMetrics.length) {
        navH.textContent = `${hs.dailyMetrics.length}d`;
      } else {
        navH.textContent = 'Ready';
      }
    }

    const weekMins = getWeekLogs(7).reduce((sum, l) => sum + (Number(l.duration) || 0), 0);
    const goal = Math.max(30, Number(state.profile.weeklyGoalMinutes) || 180);
    const pct = Math.min(100, Math.round((weekMins / goal) * 100));

    document.getElementById('sidebarGoalPct').textContent = `${pct}%`;
    document.getElementById('sidebarGoalFill').style.width = `${pct}%`;
    document.getElementById('sidebarGoalSub').textContent = `${weekMins} of ${goal} min this week`;
  }

  /* ==================== RENDER: VIEW 1 — TODAY ==================== */

  function renderToday() {
    const now = new Date();
    const hr = now.getHours();
    const timeGreet = hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening';
    const namePart = state.profile.name ? `, ${state.profile.name}` : '';
    document.getElementById('todayDateLabel').textContent = now.toLocaleDateString(undefined, {
      weekday: 'long',
      month: 'long',
      day: 'numeric'
    });
    document.getElementById('todayGreeting').textContent = `${timeGreet}${namePart}.`;

    const dailyQuote = getDailyQuote(now);
    const quoteTextEl = document.getElementById('todayQuoteText');
    const quoteThemeEl = document.getElementById('todayQuoteTheme');
    const quoteAuthorEl = document.getElementById('todayQuoteAuthor');
    if (quoteTextEl) quoteTextEl.textContent = `“${dailyQuote.text}”`;
    if (quoteThemeEl) quoteThemeEl.textContent = dailyQuote.theme;
    if (quoteAuthorEl) quoteAuthorEl.textContent = `— ${dailyQuote.author}`;

    const photo = STUDIO_PHOTOS[state.heroPhotoIndex % STUDIO_PHOTOS.length];
    const heroImg = document.getElementById('heroStudioImg');
    if (heroImg) {
      heroImg.src = photo.src;
      heroImg.alt = photo.alt;
    }

    // KPIs
    const weekLogs = getWeekLogs(7);
    const weekMins = weekLogs.reduce((s, l) => s + (Number(l.duration) || 0), 0);
    const weekModalities = new Set(weekLogs.map((l) => l.type)).size;
    const goal = Number(state.profile.weeklyGoalMinutes) || 180;
    const streak = computeStreak();
    const pl = getActivePlaylist();
    const qMins = pl ? pl.videos.reduce((s, v) => s + (Number(v.duration) || 0), 0) : 0;

    document.getElementById('kpiWeekMins').textContent = `${weekMins} min`;
    document.getElementById('kpiWeekGoalSub').textContent = `Goal: ${goal} min / week (${Math.min(100, Math.round((weekMins / goal) * 100))}%)`;
    document.getElementById('kpiStreak').textContent = `${streak} ${streak === 1 ? 'day' : 'days'}`;
    document.getElementById('kpiStreakSub').textContent = streak >= 3 ? 'Steady rhythm building' : 'Clean slate · start anytime';
    document.getElementById('kpiQueueCount').textContent = `${pl ? pl.videos.length : 0} videos`;
    document.getElementById('kpiQueueMins').textContent = `${qMins} min · ${pl ? pl.name : 'Queue'}`;

    // Today's Scheduled Routine
    const dayKey = todayDayKey();
    document.getElementById('todayDayKicker').textContent = `${DAY_FULL[dayKey]}'s Scheduled Plan`;
    const blocks = state.weeklyRoutine[dayKey] || [];
    const doneMap = state.completedRoutineToday[todayIso()] || {};
    const listEl = document.getElementById('todayRoutineList');

    if (!blocks.length) {
      listEl.innerHTML = `<div class="card-subtle" style="text-align:center;color:var(--ed-ink-secondary);">Rest &amp; recovery day. Add a block anytime in Personal Trainer or take a 5-minute breathing pause.</div>`;
    } else {
      listEl.innerHTML = blocks
        .map((b) => {
          const isDone = Boolean(doneMap[b.id]);
          const linkBtn = b.link
            ? b.link.startsWith('poster:')
              ? `<button type="button" class="btn-secondary btn-xs" data-open-poster="${b.link.split(':')[1]}">Open Poster</button>`
              : b.link === 'trainer:velocore'
              ? `<button type="button" class="btn-secondary btn-xs" data-open-velocore="1">Bowflex Bike</button>`
              : `<button type="button" class="btn-secondary btn-xs" data-goto="studio">Open Queue</button>`
            : '';
          return `
            <div class="routine-block ${isDone ? 'done' : ''}">
              <div class="routine-block-left">
                <button type="button" class="routine-check" data-toggle-routine="${b.id}" title="${isDone ? 'Mark incomplete' : 'Complete & log'}">${isDone ? '&#10003;' : ''}</button>
                <div>
                  <div class="routine-block-title">${escapeHtml(b.title)}</div>
                  <div class="routine-block-meta">
                    ${modTagHtml(b.type)}
                    <span>${b.duration} min target</span>
                  </div>
                </div>
              </div>
              <div class="routine-block-actions">
                ${linkBtn}
                ${!isDone ? `<button type="button" class="btn-primary btn-xs" data-quick-complete-routine="${b.id}">Done &amp; Log</button>` : '<span style="font-size:0.75rem;color:var(--ed-ok);font-weight:600;">Logged</span>'}
              </div>
            </div>
          `;
        })
        .join('');
    }

    // Wall Poster Mini Cards on Dashboard
    const posterCardsEl = document.getElementById('todayPosterCards');
    const posters = Object.values(window.STILLFORM_POSTERS);
    posterCardsEl.innerHTML = posters
      .map(
        (p) => `
        <button type="button" class="poster-cell" data-open-poster="${p.id}">
          <div class="poster-art-crop" style="background-image:url('${p.artImage}');background-size:cover;background-position:center;"></div>
          <div class="poster-cell-body">
            <div class="poster-cell-name">${escapeHtml(p.title)}</div>
            <div class="poster-cell-focus" style="padding-top:2px;">
              <span>${p.exercises.length} moves at a glance</span>
              <span>~${p.totalDuration}m</span>
            </div>
          </div>
        </button>
      `
      )
      .join('');

    // 1-Tap Quick Log Presets
    const quickPresets = [
      { type: 'meditation', duration: 5, btn: '+ Meditation 5m', title: '5-Min Calming Meditation', sub: 'Meditation · 5m' },
      { type: 'meditation', duration: 10, btn: '+ Morning Calm 10m', title: 'Morning Mini Meditation', sub: 'Meditation · 10m' },
      { type: 'stretching', duration: 15, btn: '+ Stretching 15m', title: 'Stretching for Men', sub: 'Stretching · 15m' },
      { type: 'pilates', duration: 20, btn: '+ Floor Pilates 20m', title: 'Floor Pilates Mat Flow', sub: 'Pilates · 20m' },
      { type: 'barbell', duration: 25, btn: '+ Barbell 25m', title: 'Basic Barbell Lifting', sub: 'Barbell · 25m' },
      { type: 'bike', duration: 25, btn: '+ Bowflex Bike 25m', title: 'Bowflex Bike Ride', sub: 'Bowflex Bike · Lean · 25m', bikeProgram: 'Adaptive Workout', bikeFrame: 'Lean Mode' }
    ];
    document.getElementById('quickLogGrid').innerHTML = quickPresets
      .map(
        (q, i) => `
        <button type="button" class="quick-log-tile" data-quick-preset="${i}">
          <strong>${escapeHtml(q.btn)}</strong>
          <span>${escapeHtml(q.sub)}</span>
        </button>
      `
      )
      .join('');

    document.querySelectorAll('[data-quick-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = quickPresets[Number(btn.dataset.quickPreset)];
        addLogEntry({
          date: todayIso(),
          type: p.type,
          title: p.title,
          duration: p.duration,
          feeling: 'Calm & Centered',
          notes: 'Logged via Quick Log',
          bikeProgram: p.bikeProgram || '',
          bikeFrame: p.bikeFrame || ''
        });
        showToast(`Logged ${p.duration} min · ${p.title}`);
      });
    });

    // Coach Pulse (1 adaptive insight on dashboard)
    const insights = computeCoachInsights();
    const topInsight = insights[0];
    document.getElementById('dashCoachPulse').innerHTML = `
      <div class="insight-card" style="margin-bottom:0;">
        <strong>${escapeHtml(topInsight.title)}</strong>
        <p>${escapeHtml(topInsight.body)}</p>
      </div>
    `;

    // Quiet Fitbit & Google Health Strip inside Coach Pulse
    const hsStrip = document.getElementById('dashHealthStrip');
    if (hsStrip && window.StillFormHealth) {
      const latest = window.StillFormHealth.getLatestMetric();
      if (latest) {
        hsStrip.innerHTML = `
          <div class="health-mini-metrics">
            <span style="color:var(--ed-ink-secondary);">
              <strong style="color:var(--ed-ink);">Fitbit / Health</strong> (${formatDateNice(latest.date)}):
              ${latest.steps ? `${latest.steps.toLocaleString()} steps` : ''}
              ${latest.restingHr ? ` · ${latest.restingHr} bpm RHR` : ''}
              ${latest.sleepHrs ? ` · ${latest.sleepHrs}h sleep` : ''}
            </span>
            <button type="button" class="btn-ghost btn-xs" data-goto="health">Open Health &rarr;</button>
          </div>
        `;
      } else {
        hsStrip.innerHTML = `
          <div class="health-mini-metrics">
            <span style="color:var(--ed-ink-muted);">Google Fitbit &amp; Google Health integration ready when your band arrives.</span>
            <button type="button" class="btn-ghost btn-xs" data-goto="health">Set Up &rarr;</button>
          </div>
        `;
      }
    }

    // Recent Sessions
    const recent = [...state.logs].sort((a, b) => (b.date > a.date ? 1 : -1)).slice(0, 4);
    document.getElementById('dashRecentLogs').innerHTML = recent.length
      ? recent
          .map(
            (l) => `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 0;border-bottom:1px solid var(--ed-line);">
            <div style="min-width:0;">
              <div style="font-weight:600;font-size:0.86rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(l.title)}</div>
              <div style="font-size:0.74rem;color:var(--ed-ink-muted);display:flex;align-items:center;gap:7px;margin-top:2px;">
                ${modTagHtml(l.type)}
                <span>${formatDateNice(l.date)}</span>
              </div>
            </div>
            <strong style="font-size:0.84rem;white-space:nowrap;">${l.duration} min</strong>
          </div>
        `
          )
          .join('')
      : `<div style="font-size:0.84rem;color:var(--ed-ink-muted);">No sessions logged yet. Start with a 5-minute breath or quick log above.</div>`;
  }

  /* ==================== RENDER: VIEW 2 — YOUTUBE QUEUE ==================== */

  function renderStudio() {
    const pl = getActivePlaylist();
    if (!pl) return;

    document.getElementById('activePlaylistHeading').textContent = pl.name;
    const totalMins = pl.videos.reduce((s, v) => s + (Number(v.duration) || 0), 0);
    document.getElementById('queueTotalDuration').textContent = `${totalMins} min total`;

    // Playlist switcher pills
    const tabsEl = document.getElementById('playlistTabs');
    tabsEl.innerHTML = state.playlists
      .map(
        (p) => `
        <button type="button" class="filter-pill ${p.id === pl.id ? 'active' : ''}" data-select-playlist="${p.id}">
          ${escapeHtml(p.name)} (${p.videos.length})
        </button>
      `
      )
      .join('');

    // Ensure active video exists in playlist
    let activeVideo = pl.videos.find((v) => v.id === state.activeVideoId);
    if (!activeVideo && pl.videos.length) {
      activeVideo = pl.videos[0];
      state.activeVideoId = activeVideo.id;
    }

    renderVideoPlayer(activeVideo);

    // Queue list with drag & drop + up/down arrows
    const qEl = document.getElementById('videoQueueList');
    if (!pl.videos.length) {
      qEl.innerHTML = `<div style="padding:26px;text-align:center;color:var(--ed-ink-muted);font-size:0.85rem;">This sequence is empty. Paste any YouTube link below to add your first video.</div>`;
      return;
    }

    qEl.innerHTML = pl.videos
      .map((v, idx) => {
        const isPlaying = activeVideo && v.id === activeVideo.id;
        const thumb = `https://i.ytimg.com/vi/${encodeURIComponent(v.ytId)}/mqdefault.jpg`;
        return `
          <div class="queue-item ${isPlaying ? 'playing' : ''}" draggable="true" data-q-idx="${idx}" data-video-id="${v.id}">
            <div class="queue-index" title="Drag to reorder">${isPlaying ? '&#9654;' : idx + 1}</div>
            <div class="queue-thumb-wrap" data-play-video="${v.id}">
              <img src="${thumb}" alt="${escapeHtml(v.title)}" loading="lazy" />
              <span class="queue-dur-badge">${v.duration}m</span>
            </div>
            <div class="queue-info" data-play-video="${v.id}">
              <div class="queue-title" title="${escapeHtml(v.title)}">${escapeHtml(v.title)}</div>
              <div class="queue-sub">
                ${modTagHtml(v.type)}
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(v.channel || 'YouTube')}</span>
              </div>
            </div>
            <div class="queue-controls">
              <button type="button" class="btn-icon" data-move-up="${idx}" title="Move up in order" ${idx === 0 ? 'disabled style="opacity:0.35;"' : ''}>&uarr;</button>
              <button type="button" class="btn-icon" data-move-down="${idx}" title="Move down in order" ${idx === pl.videos.length - 1 ? 'disabled style="opacity:0.35;"' : ''}>&darr;</button>
              <button type="button" class="btn-icon" data-del-video="${v.id}" title="Remove from queue">&times;</button>
            </div>
          </div>
        `;
      })
      .join('');

    // Wire drag & drop reordering
    qEl.querySelectorAll('.queue-item').forEach((row) => {
      row.addEventListener('dragstart', (e) => {
        dragVideoIndex = Number(row.dataset.qIdx);
        row.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
      });
      row.addEventListener('dragend', () => {
        row.classList.remove('dragging');
        qEl.querySelectorAll('.queue-item').forEach((r) => r.classList.remove('drag-over'));
      });
      row.addEventListener('dragover', (e) => {
        e.preventDefault();
        row.classList.add('drag-over');
      });
      row.addEventListener('dragleave', () => {
        row.classList.remove('drag-over');
      });
      row.addEventListener('drop', (e) => {
        e.preventDefault();
        row.classList.remove('drag-over');
        const targetIdx = Number(row.dataset.qIdx);
        if (dragVideoIndex !== null && dragVideoIndex !== targetIdx) {
          reorderQueue(dragVideoIndex, targetIdx);
        }
        dragVideoIndex = null;
      });
    });
  }

  let lastRenderedYtId = null;
  function renderVideoPlayer(video) {
    const aspect = document.getElementById('videoAspectBox');
    const titleEl = document.getElementById('nowPlayingTitle');
    const metaEl = document.getElementById('nowPlayingMeta');
    const badgeEl = document.getElementById('nowPlayingBadge');
    const extBtn = document.getElementById('openYoutubeExternalBtn');

    if (!video) {
      lastRenderedYtId = null;
      aspect.innerHTML = `<div class="video-empty"><div style="font-family:var(--font-display);font-size:1.15rem;">Select or add a YouTube video to start.</div></div>`;
      titleEl.textContent = 'No video selected';
      metaEl.textContent = 'Add a YouTube link below to build your sequence.';
      badgeEl.innerHTML = '';
      extBtn.classList.add('hidden');
      return;
    }

    badgeEl.innerHTML = modTagHtml(video.type);
    titleEl.textContent = video.title;
    metaEl.innerHTML = `<span>${escapeHtml(video.channel || 'YouTube')}</span> · <span>Target: ${video.duration} min</span>`;
    extBtn.href = `https://www.youtube.com/watch?v=${encodeURIComponent(video.ytId)}`;
    extBtn.classList.remove('hidden');

    if (lastRenderedYtId !== video.ytId) {
      lastRenderedYtId = video.ytId;
      const originParam = window.location.protocol.startsWith('http')
        ? `&origin=${encodeURIComponent(window.location.origin)}`
        : '';
      aspect.innerHTML = `
        <iframe
          src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.ytId)}?rel=0&modestbranding=1${originParam}"
          title="${escapeHtml(video.title)}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
        ></iframe>
      `;
    }
  }

  function reorderQueue(fromIdx, toIdx) {
    const pl = getActivePlaylist();
    if (!pl) return;
    if (toIdx < 0 || toIdx >= pl.videos.length) return;
    const [moved] = pl.videos.splice(fromIdx, 1);
    pl.videos.splice(toIdx, 0, moved);
    saveState();
    renderStudio();
    showToast('Viewing order updated');
  }

  function playNextInQueue() {
    const pl = getActivePlaylist();
    if (!pl || !pl.videos.length) return;
    const idx = pl.videos.findIndex((v) => v.id === state.activeVideoId);
    const nextIdx = idx < 0 || idx >= pl.videos.length - 1 ? 0 : idx + 1;
    state.activeVideoId = pl.videos[nextIdx].id;
    saveState();
    renderStudio();
  }

  async function handleAddYouTubeVideo(e) {
    e.preventDefault();
    const urlVal = document.getElementById('ytUrlInput').value.trim();
    const ytId = extractYouTubeId(urlVal);
    if (!ytId) {
      showToast('Please paste a valid YouTube URL or 11-character video ID.');
      return;
    }

    const submitBtn = document.getElementById('ytAddSubmitBtn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Adding...';

    let title = document.getElementById('ytTitleInput').value.trim();
    let channel = 'YouTube';
    const type = document.getElementById('ytCategoryInput').value;
    const duration = Math.max(1, parseInt(document.getElementById('ytDurationInput').value, 10) || 15);

    if (!title) {
      try {
        const res = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${ytId}`)}&format=json`);
        if (res.ok) {
          const data = await res.json();
          if (data.title) title = data.title;
          if (data.author_name) channel = data.author_name;
        }
      } catch (err) {
        // Graceful fallback if offline
      }
    }
    if (!title) title = `YouTube ${MODALITIES[type].label} (${ytId})`;

    const pl = getActivePlaylist();
    const newVid = { id: uid('vid'), ytId, title, channel, type, duration };
    pl.videos.push(newVid);
    state.activeVideoId = newVid.id;
    saveState();

    document.getElementById('ytUrlInput').value = '';
    document.getElementById('ytTitleInput').value = '';
    submitBtn.disabled = false;
    submitBtn.textContent = '+ Add to Queue';

    renderAll();
    showToast(`Added "${title}" to ${pl.name}`);
  }

  /* ==================== RENDER: VIEW 3 — WALL POSTERS ==================== */

  function renderPosters() {
    const poster = window.STILLFORM_POSTERS[currentPosterId] || window.STILLFORM_POSTERS.pilates;
    document.querySelectorAll('#posterSwitchBar .filter-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.poster === poster.id);
    });

    const toggleBtn = document.getElementById('togglePosterViewModeBtn');
    if (toggleBtn) {
      toggleBtn.textContent = posterArtMode ? 'Interactive Grid View' : 'Art Print View';
    }

    const checks = state.posterChecks[poster.id] || {};
    const doneCount = Object.values(checks).filter(Boolean).length;
    const totalEx = poster.exercises.length;
    const frame = document.getElementById('posterSheetFrame');

    const headerHtml = `
      <div class="poster-sheet-header">
        <div>
          <div class="poster-sheet-kicker">${escapeHtml(poster.kicker)}</div>
          <h2 class="poster-sheet-title">${escapeHtml(poster.title)}</h2>
          <p class="poster-sheet-sub">${escapeHtml(poster.subtitle)}</p>
        </div>
        <div class="poster-sheet-badges">
          <span class="poster-meta-chip">${totalEx} Exercises · Quick Glance</span>
          <span class="poster-meta-chip">~${poster.totalDuration} min</span>
          <span class="poster-meta-chip">${doneCount} / ${totalEx} checked</span>
        </div>
      </div>
    `;

    const footerHtml = `
      <div class="poster-sheet-footer">
        <span><strong>Cadence:</strong> ${escapeHtml(poster.cadence)}</span>
        <span>${escapeHtml(poster.footerNote)}</span>
      </div>
    `;

    if (posterArtMode) {
      frame.innerHTML = `
        ${headerHtml}
        <div class="poster-full-art-wrap">
          <img src="${poster.artImage}" alt="${escapeHtml(poster.title)} full studio poster artwork" />
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:14px;">
          ${poster.exercises
            .map(
              (ex) => `
              <div style="padding:8px 10px;border:1px solid var(--ed-line);background:var(--ed-surface);font-size:0.78rem;">
                <strong>${ex.num}. ${escapeHtml(ex.name)}</strong>
                <div style="color:var(--ed-warm);font-weight:600;font-size:0.72rem;">${escapeHtml(ex.dose)}</div>
              </div>
            `
            )
            .join('')}
        </div>
        ${footerHtml}
      `;
      return;
    }

    frame.innerHTML = `
      ${headerHtml}
      <div class="poster-grid-9">
        ${poster.exercises
          .map((ex) => {
            const isDone = Boolean(checks[ex.num]);
            return `
              <button type="button" class="poster-cell ${isDone ? 'completed' : ''}" data-open-exercise="${poster.id}:${ex.num}">
                <div class="poster-art-crop" style="background-image:url('${ex.img}');background-size:cover;background-position:center;">
                  <span class="poster-num-badge">${ex.num}</span>
                  ${isDone ? '<span class="poster-done-pill">&#10003; Done</span>' : ''}
                </div>
                <div class="poster-cell-body">
                  <div class="poster-cell-top">
                    <span class="poster-cell-name">${escapeHtml(ex.name)}</span>
                    <span class="poster-cell-dose">${escapeHtml(ex.dose)}</span>
                  </div>
                  <div class="poster-cell-cue">${escapeHtml(ex.cue)}</div>
                  <div class="poster-cell-focus">
                    <span>${escapeHtml(ex.focus)}</span>
                    <span style="text-decoration:underline;">Cues &amp; Timer</span>
                  </div>
                </div>
              </button>
            `;
          })
          .join('')}
      </div>
      ${footerHtml}
    `;
  }

  function openExerciseDetail(posterId, exNum) {
    const poster = window.STILLFORM_POSTERS[posterId];
    if (!poster) return;
    const ex = poster.exercises.find((item) => item.num === Number(exNum));
    if (!ex) return;
    const totalEx = poster.exercises.length;

    clearInterval(exTimerHandle);
    exTimerRemaining = ex.seconds || 60;

    const isDone = Boolean((state.posterChecks[posterId] || {})[ex.num]);
    document.getElementById('exModalPosterName').textContent = `${poster.title} · Exercise ${ex.num} of ${totalEx}`;
    document.getElementById('exModalTitle').textContent = ex.name;

    const body = document.getElementById('exModalBody');
    body.innerHTML = `
      <div style="border:1px solid var(--ed-line);background:#f6f2ea;overflow:hidden;">
        <img src="${ex.img}" alt="${escapeHtml(ex.name)}" style="width:100%;height:auto;display:block;" />
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:12px 14px;background:var(--ed-surface-subtle);border:1px solid var(--ed-line);">
        <div>
          <div style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--ed-ink-muted);font-weight:600;">Target &amp; Focus</div>
          <div style="font-weight:700;font-size:0.9rem;">${escapeHtml(ex.dose)} · ${escapeHtml(ex.focus)}</div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <span class="session-clock" id="exCountdownClock">${formatClock(exTimerRemaining)}</span>
          <button type="button" class="btn-primary btn-xs" id="exCountdownToggle">Start Timer</button>
        </div>
      </div>
      <div>
        <div class="card-kicker">Breath Cue</div>
        <div style="font-size:0.86rem;color:var(--ed-ink);">${escapeHtml(ex.breath)}</div>
      </div>
      <div>
        <div class="card-kicker">Clean Form Checklist</div>
        <ul style="margin:6px 0 0;padding-left:18px;font-size:0.85rem;color:var(--ed-ink-secondary);display:flex;flex-direction:column;gap:5px;">
          ${ex.formTips.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}
        </ul>
      </div>
      <div class="modal-foot" style="margin-top:4px;">
        <button type="button" class="btn-secondary" id="exToggleCheckBtn">${isDone ? 'Unmark Exercise' : 'Mark Exercise Done'}</button>
        ${ex.num < totalEx ? `<button type="button" class="btn-primary" id="exNextBtn">Next Pose (${ex.num + 1}/${totalEx}) &rarr;</button>` : `<button type="button" class="btn-primary" id="exFinishPosterBtn">Finish &amp; Log Poster</button>`}
      </div>
    `;

    openModal('exerciseModal');

    let running = false;
    const toggleBtn = document.getElementById('exCountdownToggle');
    const clockEl = document.getElementById('exCountdownClock');
    toggleBtn.addEventListener('click', () => {
      if (running) {
        clearInterval(exTimerHandle);
        running = false;
        toggleBtn.textContent = 'Resume';
      } else {
        running = true;
        toggleBtn.textContent = 'Pause';
        exTimerHandle = setInterval(() => {
          exTimerRemaining--;
          clockEl.textContent = formatClock(exTimerRemaining);
          if (exTimerRemaining <= 0) {
            clearInterval(exTimerHandle);
            running = false;
            toggleBtn.textContent = 'Done';
            if (!state.posterChecks[posterId]) state.posterChecks[posterId] = {};
            state.posterChecks[posterId][ex.num] = true;
            saveState();
            renderPosters();
            showToast(`Completed ${ex.name}`);
          }
        }, 1000);
      }
    });

    document.getElementById('exToggleCheckBtn').addEventListener('click', () => {
      if (!state.posterChecks[posterId]) state.posterChecks[posterId] = {};
      state.posterChecks[posterId][ex.num] = !state.posterChecks[posterId][ex.num];
      saveState();
      renderPosters();
      closeModal('exerciseModal');
    });

    const nextBtn = document.getElementById('exNextBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (!state.posterChecks[posterId]) state.posterChecks[posterId] = {};
        state.posterChecks[posterId][ex.num] = true;
        saveState();
        renderPosters();
        openExerciseDetail(posterId, ex.num + 1);
      });
    }

    const finBtn = document.getElementById('exFinishPosterBtn');
    if (finBtn) {
      finBtn.addEventListener('click', () => {
        if (!state.posterChecks[posterId]) state.posterChecks[posterId] = {};
        state.posterChecks[posterId][ex.num] = true;
        saveState();
        closeModal('exerciseModal');
        logCompletedPoster(posterId);
      });
    }
  }

  function startGuidedCircuit(posterId) {
    circuitPosterId = posterId;
    circuitIndex = 0;
    const poster = window.STILLFORM_POSTERS[posterId];
    if (!poster) return;
    openExerciseDetail(posterId, 1);
  }

  function logCompletedPoster(posterId) {
    const poster = window.STILLFORM_POSTERS[posterId];
    if (!poster) return;
    addLogEntry({
      date: todayIso(),
      type: poster.modality,
      title: `${poster.title} (Wall Poster — ${poster.exercises.length} Exercises)`,
      duration: poster.totalDuration,
      feeling: poster.modality === 'barbell' || poster.modality === 'floor' ? 'Strong & Steady' : 'Loose & Mobile',
      notes: 'Completed full multi-exercise studio wall poster.'
    });
    showToast(`Logged ${poster.totalDuration} min · ${poster.title}`);
  }

  /* ==================== RENDER: VIEW 4 — PERSONAL TRAINER ==================== */

  function renderTrainer() {
    document.querySelectorAll('#trainerSubTabs .filter-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.trainerTab === activeTrainerTab);
    });
    ['routine', 'barbell', 'velocore', 'progress'].forEach((tab) => {
      document.getElementById(`trainerTab-${tab}`)?.classList.toggle('hidden', tab !== activeTrainerTab);
    });

    // 1. Routine Templates
    const tplGrid = document.getElementById('routineTemplateGrid');
    tplGrid.innerHTML = ROUTINE_TEMPLATES.map(
      (t) => `
      <div class="card-subtle" style="display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
        <div>
          <div style="font-family:var(--font-display);font-weight:700;font-size:1rem;margin-bottom:4px;">${escapeHtml(t.name)}</div>
          <div style="font-size:0.8rem;color:var(--ed-ink-secondary);">${escapeHtml(t.subtitle)}</div>
        </div>
        <button type="button" class="btn-secondary btn-sm" data-apply-template="${t.id}">Apply This Weekly Plan</button>
      </div>
    `
    ).join('');

    // 2. Weekly Mon–Sun Grid
    const todayKey = todayDayKey();
    const weekGrid = document.getElementById('weeklyScheduleGrid');
    weekGrid.innerHTML = DAYS.map((day) => {
      const blocks = state.weeklyRoutine[day] || [];
      const dayMins = blocks.reduce((s, b) => s + (Number(b.duration) || 0), 0);
      return `
        <div class="day-col ${day === todayKey ? 'today' : ''}">
          <div class="day-col-head">
            <span class="day-col-name">${day}${day === todayKey ? ' · Today' : ''}</span>
            <span class="day-col-mins">${dayMins}m</span>
          </div>
          ${blocks.length
            ? blocks
                .map(
                  (b) => `
                <div class="day-block-chip">
                  <div class="day-block-chip-top">
                    <strong style="font-size:0.78rem;line-height:1.3;">${escapeHtml(b.title)}</strong>
                    <button type="button" class="day-block-del" data-del-routine="${day}:${b.id}" title="Remove block">&times;</button>
                  </div>
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;margin-top:2px;">
                    ${modTagHtml(b.type, true)}
                    <span style="font-size:0.7rem;color:var(--ed-ink-muted);white-space:nowrap;">${b.duration}m</span>
                  </div>
                </div>
              `
                )
                .join('')
            : `<div style="font-size:0.76rem;color:var(--ed-ink-muted);margin:auto 0;text-align:center;">Rest / Recovery</div>`}
        </div>
      `;
    }).join('');

    // 3. Basic Barbell Tracker Table
    const bbBody = document.getElementById('barbellTableBody');
    bbBody.innerHTML = state.barbellLifts
      .map((lift) => {
        const hasWeight = Number(lift.weight) > 0;
        const e1rm = hasWeight ? estimate1RM(lift.weight, lift.setsReps) : null;
        const readyToBump = hasWeight && lift.sessionsAtWeight >= 2;
        const guidance = !hasWeight
          ? `<span style="color:var(--ed-ink-muted);">Ready for your first session</span>`
          : readyToBump
          ? `<span style="color:var(--ed-ok);font-weight:600;">Ready for +5 lb (${lift.weight + 5} lb)</span>`
          : `<span style="color:var(--ed-ink-secondary);">Repeat cleanly 1 more session</span>`;
        return `
          <tr>
            <td><strong>${escapeHtml(lift.name)}</strong></td>
            <td><strong>${hasWeight ? `${lift.weight} lb` : '—'}</strong></td>
            <td>${hasWeight ? escapeHtml(lift.setsReps) : '—'}</td>
            <td>${e1rm ? `${e1rm} lb` : '—'}</td>
            <td>${guidance}</td>
          </tr>
        `;
      })
      .join('');

    // Recent Barbell Logs
    const bbLogs = state.logs.filter((l) => l.type === 'barbell').sort((a, b) => (b.date > a.date ? 1 : -1)).slice(0, 5);
    document.getElementById('recentBarbellLogs').innerHTML = bbLogs.length
      ? bbLogs
          .map(
            (l) => `
          <div style="padding:9px 0;border-bottom:1px solid var(--ed-line);display:flex;justify-content:space-between;gap:10px;font-size:0.83rem;">
            <div>
              <strong>${escapeHtml(l.liftName || l.title)}</strong>
              <div style="font-size:0.74rem;color:var(--ed-ink-muted);">${formatDateNice(l.date)}${l.liftWeight ? ` · ${l.liftWeight} lb (${escapeHtml(l.liftSetsReps || '3x8')})` : ''}</div>
            </div>
            <span>${l.duration} min</span>
          </div>
        `
          )
          .join('')
      : `<div style="font-size:0.83rem;color:var(--ed-ink-muted);">Log your first barbell or small-weights session to track progression automatically.</div>`;

    // 3b. Bowflex VeloCore & JRNY Bike Dashboard
    renderVelocoreSubtab();

    // 4. Progress & Motivation (30-Day Modality Balance + Heatmap + Insights + Milestones)
    const logs30 = getWeekLogs(30);
    const total30 = logs30.reduce((s, l) => s + (Number(l.duration) || 0), 0);
    document.getElementById('progressTotal30Mins').textContent = `${total30} min total`;

    const minsByMod = {};
    Object.keys(MODALITIES).forEach((k) => (minsByMod[k] = 0));
    logs30.forEach((l) => {
      if (minsByMod[l.type] !== undefined) minsByMod[l.type] += Number(l.duration) || 0;
    });
    const maxMod = Math.max(10, ...Object.values(minsByMod));

    document.getElementById('modalityBalanceBars').innerHTML = Object.entries(MODALITIES)
      .map(([k, meta]) => {
        const val = minsByMod[k] || 0;
        const pct = Math.round((val / maxMod) * 100);
        return `
          <div class="bar-row">
            <span style="font-weight:600;color:var(--ed-ink);">${escapeHtml(meta.label)}</span>
            <div class="bar-track">
              <div class="bar-fill" style="width:${pct}%;background:${meta.colorVar};"></div>
            </div>
            <span style="text-align:right;color:var(--ed-ink-secondary);font-weight:600;">${val} min</span>
          </div>
        `;
      })
      .join('');

    // Adaptive Insights
    const insights = computeCoachInsights();
    document.getElementById('coachInsightsList').innerHTML = insights
      .map(
        (ins) => `
        <div class="insight-card">
          <strong>${escapeHtml(ins.title)}</strong>
          <p>${escapeHtml(ins.body)}</p>
        </div>
      `
      )
      .join('');

    // 28-Day Studio Consistency Heatmap
    const minsByDay = {};
    state.logs.forEach((l) => {
      minsByDay[l.date] = (minsByDay[l.date] || 0) + (Number(l.duration) || 0);
    });
    const cells = [];
    for (let i = 27; i >= 0; i--) {
      const iso = isoDateOffset(i);
      const mins = minsByDay[iso] || 0;
      const lvl = mins >= 35 ? 'lvl-3' : mins >= 15 ? 'lvl-2' : mins > 0 ? 'lvl-1' : '';
      const dayNum = Number(iso.split('-')[2]);
      cells.push(`<div class="heatmap-cell ${lvl}" title="${formatDateNice(iso)}: ${mins} min">${dayNum}</div>`);
    }
    document.getElementById('consistencyHeatmap').innerHTML = cells.join('');

    // Milestones
    const totalAllMins = state.logs.reduce((s, l) => s + (Number(l.duration) || 0), 0);
    const totalMedMins = state.logs.filter((l) => l.type === 'meditation').reduce((s, l) => s + (Number(l.duration) || 0), 0);
    const usedModalities = new Set(state.logs.map((l) => l.type)).size;
    const hasBarbell = state.logs.some((l) => l.type === 'barbell');
    const hasBike = state.logs.some((l) => l.type === 'bike');
    const streak = computeStreak();

    const badges = [
      { name: 'First Quiet Step', desc: 'Logged your first session in StillForm', earned: state.logs.length >= 1 },
      { name: '3-Day Rhythm', desc: 'Practiced 3 days in a row', earned: streak >= 3 },
      { name: 'Mind & Iron', desc: 'Logged both Meditation and Barbell Lifting', earned: totalMedMins > 0 && hasBarbell },
      { name: 'Well-Rounded Studio', desc: 'Practiced 4+ different activity types', earned: usedModalities >= 4 },
      { name: 'Open Road & Cadence', desc: 'Logged a bike ride session', earned: hasBike },
      { name: '100 Studio Minutes', desc: 'Accumulated 100+ total logged minutes', earned: totalAllMins >= 100 }
    ];

    document.getElementById('milestonesGrid').innerHTML = badges
      .map(
        (b) => `
        <div class="badge-tile ${b.earned ? 'earned' : 'locked'}">
          <div class="badge-name">${b.earned ? '&#10003; ' : ''}${escapeHtml(b.name)}</div>
          <div class="badge-desc">${escapeHtml(b.desc)}</div>
        </div>
      `
      )
      .join('');
  }

  function renderVelocoreSubtab() {
    const bikeLogs = state.logs.filter((l) => l.type === 'bike').sort((a, b) => (b.date > a.date ? 1 : -1));
    const totalMiles = bikeLogs.reduce((s, l) => s + (parseFloat(l.bikeDistance) || 0), 0);
    const withBurn = bikeLogs.filter((l) => parseFloat(l.bikeBurnRate) > 0);
    const avgBurn = withBurn.length
      ? (withBurn.reduce((s, l) => s + parseFloat(l.bikeBurnRate), 0) / withBurn.length).toFixed(1)
      : null;
    const peakBurn = withBurn.length ? Math.max(...withBurn.map((l) => parseFloat(l.bikeBurnRate))).toFixed(1) : null;
    const leanRides = bikeLogs.filter((l) => /lean/i.test(l.bikeFrame || '')).length;
    const leanPct = bikeLogs.length ? Math.round((leanRides / bikeLogs.length) * 100) : 0;
    const withRes = bikeLogs.filter((l) => parseFloat(l.bikeResistance) > 0);
    const avgRes = withRes.length ? Math.round(withRes.reduce((s, l) => s + parseFloat(l.bikeResistance), 0) / withRes.length) : null;
    const withRpm = bikeLogs.filter((l) => parseFloat(l.bikeCadence) > 0);
    const avgRpm = withRpm.length ? Math.round(withRpm.reduce((s, l) => s + parseFloat(l.bikeCadence), 0) / withRpm.length) : null;

    document.getElementById('vcKpiRides').textContent = String(bikeLogs.length);
    document.getElementById('vcKpiMiles').textContent = `${totalMiles.toFixed(1)} total miles logged`;
    document.getElementById('vcKpiBurn').textContent = avgBurn ? `${avgBurn}` : '—';
    document.getElementById('vcKpiBurnSub').textContent = peakBurn ? `cal/min avg · best ${peakBurn}` : 'cal / min across logged rides';
    document.getElementById('vcKpiLean').textContent = `${leanPct}%`;
    document.getElementById('vcKpiLeanSub').textContent = `${leanRides} of ${bikeLogs.length} rides used Lean Mode`;
    document.getElementById('vcKpiResRpm').textContent =
      avgRes || avgRpm ? `${avgRes ? 'R' + avgRes : '—'} / ${avgRpm ? avgRpm + ' RPM' : '—'}` : '—';

    // Presets
    const presetsEl = document.getElementById('velocorePresetsGrid');
    if (presetsEl) {
      presetsEl.innerHTML = VELOCORE_PRESETS.map(
        (p) => `
        <div class="vc-preset-card">
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:6px;">
              <span class="velocore-frame-pill ${/lean/i.test(p.frame) ? 'lean' : ''}">${escapeHtml(p.frame)}</span>
              <span style="font-size:0.74rem;font-weight:700;color:var(--ed-warm);">${p.duration} min</span>
            </div>
            <div style="font-family:var(--font-display);font-weight:700;font-size:0.96rem;margin-bottom:4px;">${escapeHtml(p.title)}</div>
            <div style="font-size:0.78rem;color:var(--ed-ink-secondary);line-height:1.45;">${escapeHtml(p.desc)}</div>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--ed-line);">
            <span style="font-size:0.72rem;color:var(--ed-ink-muted);">Res ${p.resistance} · ${p.cadence} RPM · ${p.burnRate} cal/m</span>
            <button type="button" class="btn-secondary btn-xs" data-log-vc-preset="${p.id}">Log Ride</button>
          </div>
        </div>
      `
      ).join('');
    }

    // History table
    const tbody = document.getElementById('velocoreHistoryBody');
    if (tbody) {
      if (!bikeLogs.length) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:24px;color:var(--ed-ink-muted);">No Bowflex Bike rides logged yet. Use the Quick Log Bowflex Bike form on the right after your next ride.</td></tr>`;
      } else {
        tbody.innerHTML = bikeLogs
          .slice(0, 12)
          .map((l) => {
            const frame = l.bikeFrame || 'Stationary Mode';
            const isLean = /lean/i.test(frame);
            const resRpm = [
              l.bikeResistance ? `Res ${l.bikeResistance}` : '',
              l.bikeCadence ? `${l.bikeCadence} RPM` : ''
            ]
              .filter(Boolean)
              .join(' · ') || '—';
            const burnStr = l.bikeBurnRate ? `${l.bikeBurnRate} cal/m` : l.bikeHr ? `${l.bikeHr} bpm` : '—';
            return `
              <tr>
                <td style="white-space:nowrap;">${formatDateNice(l.date)}</td>
                <td>
                  <strong>${escapeHtml(l.title)}</strong>
                  <div style="font-size:0.73rem;color:var(--ed-ink-muted);">${escapeHtml(l.bikeProgram || 'Bowflex Bike')}${l.bikeDumbbells ? ' · +Cradle Weights' : ''}</div>
                </td>
                <td><span class="velocore-frame-pill ${isLean ? 'lean' : ''}">${escapeHtml(frame.replace(' Mode', ''))}</span></td>
                <td style="white-space:nowrap;"><strong>${l.duration}m</strong>${l.bikeDistance ? ` · ${l.bikeDistance} mi` : ''}</td>
                <td style="white-space:nowrap;">${resRpm}</td>
                <td style="white-space:nowrap;">${burnStr}</td>
              </tr>
            `;
          })
          .join('');
      }
    }
  }

  function computeCoachInsights() {
    const weekLogs = getWeekLogs(7);
    const weekMins = weekLogs.reduce((s, l) => s + (Number(l.duration) || 0), 0);
    const goal = Number(state.profile.weeklyGoalMinutes) || 180;
    const counts = {};
    Object.keys(MODALITIES).forEach((k) => (counts[k] = 0));
    weekLogs.forEach((l) => {
      if (counts[l.type] !== undefined) counts[l.type] += Number(l.duration) || 0;
    });

    const out = [];

    // Band-driven Recovery Signal first if Fitbit / Google Health metrics exist
    if (window.StillFormHealth) {
      const rec = window.StillFormHealth.getRecoveryGuidance();
      if (rec) {
        out.push({ title: rec.title, body: rec.body });
      }
    }

    if (weekMins >= goal) {
      out.push({
        title: 'Weekly Movement Goal Reached',
        body: `You've logged ${weekMins} minutes this week (target ${goal} min). Enjoy light recovery stretching or a quiet meditation to celebrate.`
      });
    } else {
      const rem = goal - weekMins;
      out.push({
        title: `${rem} Minutes Left Toward Your Calm Weekly Target`,
        body: `You're at ${weekMins} of ${goal} minutes this week. One 20-minute Pilates flow or bike ride moves you noticeably forward without overtraining.`
      });
    }

    if (counts.stretching === 0 && (counts.barbell > 0 || counts.bike > 0)) {
      out.push({
        title: 'Balance Strength & Cycling With Stretching',
        body: `You've done strength or bike work this week without logging stretching yet. Try 10–15 minutes on the Stretching for Men poster to keep hips and hamstrings loose.`
      });
    }

    if (counts.meditation < 15) {
      out.push({
        title: 'Add a 5-Minute Stillness Anchor',
        body: `Starting a workout with your 5-Minute Calming Meditation in the YouTube Queue drops shoulder tension and improves focus during Pilates and barbell lifts.`
      });
    }

    if (counts.barbell === 0) {
      out.push({
        title: 'Keep Basic Strength Warm',
        body: `Two light 20-minute sessions from the Small Weights & Basic Barbell poster each week preserve bone density, posture, and everyday resilience.`
      });
    }

    if (state.profile.tightAreas) {
      out.push({
        title: `Focus Note: ${state.profile.tightAreas}`,
        body: `Spend an extra 20 seconds breathing into poses 2, 3, and 4 on the Stretching for Men wall poster whenever these areas feel stiff.`
      });
    }

    return out.slice(0, 3);
  }

  /* ==================== RENDER: VIEW 5 — ACTIVITY LOG ==================== */

  function renderActivityLog() {
    document.querySelectorAll('#logFilterPills .filter-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.logFilter === logFilter);
    });

    const q = logSearch.trim().toLowerCase();
    const filtered = state.logs
      .filter((l) => (logFilter === 'all' ? true : l.type === logFilter))
      .filter((l) => {
        if (!q) return true;
        return (
          (l.title || '').toLowerCase().includes(q) ||
          (l.notes || '').toLowerCase().includes(q) ||
          (l.liftName || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => (b.date > a.date ? 1 : b.date < a.date ? -1 : 0));

    const tbody = document.getElementById('activityLogTableBody');
    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:30px;color:var(--ed-ink-muted);">No sessions match this filter yet. Click <strong>+ Log Session</strong> to record an activity.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered
      .map((l) => {
        const extras = [];
        if (l.type === 'barbell' && l.liftName) {
          extras.push(`${l.liftName}${l.liftWeight ? ` · ${l.liftWeight} lb` : ''}${l.liftSetsReps ? ` (${l.liftSetsReps})` : ''}`);
        }
        if (l.type === 'bike') {
          const bikeParts = [
            l.bikeProgram || '',
            l.bikeFrame || '',
            l.bikeDistance ? `${l.bikeDistance} mi` : '',
            l.bikeResistance ? `Res ${l.bikeResistance}` : '',
            l.bikeCadence ? `${l.bikeCadence} RPM` : '',
            l.bikeBurnRate ? `${l.bikeBurnRate} cal/m` : '',
            l.bikeHr ? `${l.bikeHr} bpm` : '',
            l.bikeDumbbells ? '+Bike Dumbbells' : '',
            l.bikePace || ''
          ].filter(Boolean);
          if (bikeParts.length) extras.push(bikeParts.join(' · '));
        }
        if (l.notes) extras.push(l.notes);

        return `
          <tr>
            <td style="white-space:nowrap;">${formatDateNice(l.date)}</td>
            <td style="white-space:nowrap;">${modTagHtml(l.type)}</td>
            <td>
              <strong>${escapeHtml(l.title)}</strong>${l.source ? `<span class="source-pill">${escapeHtml(l.source)}</span>` : ''}
              ${extras.length ? `<div style="font-size:0.76rem;color:var(--ed-ink-muted);margin-top:2px;">${escapeHtml(extras.join(' — '))}</div>` : ''}
            </td>
            <td style="white-space:nowrap;"><strong>${l.duration} min</strong></td>
            <td style="font-size:0.8rem;color:var(--ed-ink-secondary);">${escapeHtml(l.feeling || 'Calm & Centered')}</td>
            <td style="text-align:right;white-space:nowrap;">
              <button type="button" class="btn-ghost btn-xs" data-edit-log="${l.id}">Edit</button>
              <button type="button" class="btn-danger-ghost btn-xs" data-del-log="${l.id}">Delete</button>
            </td>
          </tr>
        `;
      })
      .join('');
  }

  /* ==================== LOG MUTATIONS ==================== */

  function addLogEntry(entry) {
    const clean = {
      id: entry.id || uid('log'),
      date: entry.date || todayIso(),
      type: entry.type || 'stretching',
      title: entry.title || MODALITIES[entry.type || 'stretching'].label,
      duration: Math.max(1, Number(entry.duration) || 10),
      feeling: entry.feeling || 'Calm & Centered',
      notes: entry.notes || '',
      bikeProgram: entry.bikeProgram || '',
      bikeFrame: entry.bikeFrame || '',
      bikeDistance: entry.bikeDistance || '',
      bikeResistance: entry.bikeResistance || '',
      bikeCadence: entry.bikeCadence || '',
      bikeBurnRate: entry.bikeBurnRate || '',
      bikeHr: entry.bikeHr || '',
      bikeDumbbells: Boolean(entry.bikeDumbbells),
      bikePace: entry.bikePace || '',
      liftName: entry.liftName || '',
      liftWeight: entry.liftWeight || '',
      liftSetsReps: entry.liftSetsReps || '',
      source: entry.source || ''
    };

    const existingIdx = state.logs.findIndex((l) => l.id === clean.id);
    if (existingIdx >= 0) {
      state.logs[existingIdx] = clean;
    } else {
      state.logs.unshift(clean);
    }

    // Auto-update Barbell Progression tracker when logging a barbell lift with weight
    if (clean.type === 'barbell' && clean.liftName && Number(clean.liftWeight) > 0) {
      const w = Number(clean.liftWeight);
      const existingLift = state.barbellLifts.find((b) => b.name === clean.liftName);
      if (existingLift) {
        if (existingLift.weight === w) {
          existingLift.sessionsAtWeight = (existingLift.sessionsAtWeight || 1) + 1;
        } else {
          existingLift.weight = w;
          existingLift.sessionsAtWeight = 1;
        }
        if (clean.liftSetsReps) existingLift.setsReps = clean.liftSetsReps;
      } else {
        state.barbellLifts.push({
          name: clean.liftName,
          weight: w,
          setsReps: clean.liftSetsReps || '3x8',
          sessionsAtWeight: 1
        });
      }
    }

    saveState();
    renderAll();
  }

  /* ==================== MODALS ==================== */

  function openModal(id) {
    document.getElementById(id)?.classList.remove('hidden');
  }

  function closeModal(id) {
    document.getElementById(id)?.classList.add('hidden');
    if (id === 'exerciseModal') clearInterval(exTimerHandle);
  }

  function openLogModal(prefill = {}) {
    document.getElementById('logEditId').value = prefill.id || '';
    document.getElementById('logModalTitle').textContent = prefill.id ? 'Edit Activity Log' : 'Log Studio Session';
    document.getElementById('logType').value = prefill.type || 'stretching';
    document.getElementById('logDuration').value = prefill.duration || 15;
    document.getElementById('logDate').value = prefill.date || todayIso();
    document.getElementById('logFeeling').value = prefill.feeling || 'Calm & Centered';
    document.getElementById('logTitle').value = prefill.title || '';
    document.getElementById('logNotes').value = prefill.notes || '';
    document.getElementById('logBikeProgram').value = prefill.bikeProgram || 'Adaptive Workout';
    document.getElementById('logBikeFrame').value = prefill.bikeFrame || 'Lean Mode';
    document.getElementById('logBikeDistance').value = prefill.bikeDistance || '';
    document.getElementById('logBikeResistance').value = prefill.bikeResistance || '';
    document.getElementById('logBikeCadence').value = prefill.bikeCadence || '';
    document.getElementById('logBikeBurnRate').value = prefill.bikeBurnRate || '';
    document.getElementById('logBikeHr').value = prefill.bikeHr || '';
    document.getElementById('logBikePace').value = prefill.bikePace || '';
    document.getElementById('logLiftName').value = prefill.liftName || 'Barbell Back Squat';
    document.getElementById('logLiftWeight').value = prefill.liftWeight || '';
    document.getElementById('logLiftSetsReps').value = prefill.liftSetsReps || '3x8';
    syncLogModalExtras();
    openModal('logModal');
  }

  function syncLogModalExtras() {
    const t = document.getElementById('logType').value;
    document.getElementById('logBikeExtras').classList.toggle('hidden', t !== 'bike');
    document.getElementById('logBarbellExtras').classList.toggle('hidden', t !== 'barbell');
  }

  /* ==================== GUIDED BREATHE & SESSION TIMER ==================== */

  function updateBreatheDisplay() {
    document.getElementById('breatheClock').textContent = formatClock(breatheRemainingSec);
  }

  function stopBreatheTimer() {
    clearInterval(breatheHandle);
    breatheHandle = null;
    const btn = document.getElementById('breatheStartPauseBtn');
    if (btn) btn.textContent = breatheRemainingSec < breatheTotalSec && breatheRemainingSec > 0 ? 'Resume' : 'Begin';
    const orb = document.getElementById('breatheOrb');
    if (orb) orb.className = 'breathe-orb';
  }

  function startBreatheTimer() {
    if (breatheHandle) {
      stopBreatheTimer();
      return;
    }
    if (breatheRemainingSec <= 0) breatheRemainingSec = breatheTotalSec;
    document.getElementById('breatheStartPauseBtn').textContent = 'Pause';
    const orb = document.getElementById('breatheOrb');

    function tickOrb() {
      const phase = breatheCycleSec % 12; // 4s inhale, 2s hold, 6s exhale
      if (phase < 4) {
        orb.textContent = 'Inhale';
        orb.className = 'breathe-orb inhale';
      } else if (phase < 6) {
        orb.textContent = 'Hold';
        orb.className = 'breathe-orb hold';
      } else {
        orb.textContent = 'Exhale';
        orb.className = 'breathe-orb exhale';
      }
    }
    tickOrb();

    breatheHandle = setInterval(() => {
      breatheRemainingSec--;
      breatheCycleSec++;
      updateBreatheDisplay();
      tickOrb();
      if (breatheRemainingSec <= 0) {
        stopBreatheTimer();
        orb.textContent = 'Complete';
        showToast('Calm session complete — ready to log!');
      }
    }, 1000);
  }

  /* ==================== EXPORT / BACKUP ==================== */

  function exportCsv() {
    const header = ['Date', 'Type', 'Title', 'Duration_Min', 'Feeling', 'Details', 'Notes'];
    const rows = state.logs.map((l) => {
      const det =
        l.type === 'barbell'
          ? `${l.liftName || ''} ${l.liftWeight ? l.liftWeight + 'lb' : ''} ${l.liftSetsReps || ''}`.trim()
          : l.type === 'bike'
          ? [l.bikeProgram, l.bikeFrame, l.bikeDistance ? l.bikeDistance + 'mi' : '', l.bikeResistance ? 'Res ' + l.bikeResistance : '', l.bikeCadence ? l.bikeCadence + 'RPM' : '', l.bikeBurnRate ? l.bikeBurnRate + 'cal/m' : '', l.bikePace].filter(Boolean).join(' / ')
          : '';
      return [l.date, MODALITIES[l.type]?.label || l.type, l.title, l.duration, l.feeling || '', det, l.notes || '']
        .map((c) => `"${String(c).replace(/"/g, '""')}"`)
        .join(',');
    });
    const csv = [header.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `stillform-activity-log-${todayIso()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Activity log exported to CSV');
  }

  function downloadJsonBackup() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `stillform-backup-${todayIso()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Studio backup downloaded');
  }

  /* ==================== EVENT WIRING ==================== */

  function wireEvents() {
    // Sidebar & tablet bar navigation
    document.querySelectorAll('.nav-item, .tablet-nav-pill').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });
    document.querySelector('.brand-lockup')?.addEventListener('click', (e) => {
      e.preventDefault();
      switchView('today');
    });

    // Mobile drawer
    document.getElementById('mobileMenuBtn')?.addEventListener('click', () => {
      document.getElementById('sidebar').classList.toggle('open');
      document.getElementById('sidebarScrim').classList.toggle('hidden');
    });
    document.getElementById('sidebarScrim')?.addEventListener('click', closeMobileSidebar);
    document.getElementById('mobileQuickLogBtn')?.addEventListener('click', () => openLogModal());
    document.getElementById('mobileBreatheBtn')?.addEventListener('click', () => openModal('timerModal'));

    // Global delegated clicks
    document.addEventListener('click', (e) => {
      const gotoEl = e.target.closest('[data-goto]');
      if (gotoEl) {
        switchView(gotoEl.dataset.goto);
        return;
      }

      const openPosterEl = e.target.closest('[data-open-poster]');
      if (openPosterEl) {
        currentPosterId = openPosterEl.dataset.openPoster;
        posterArtMode = false;
        switchView('posters');
        return;
      }

      const openVcEl = e.target.closest('[data-open-velocore]');
      if (openVcEl) {
        activeTrainerTab = 'velocore';
        switchView('trainer');
        return;
      }

      const vcPresetBtn = e.target.closest('[data-log-vc-preset]');
      if (vcPresetBtn) {
        const p = VELOCORE_PRESETS.find((item) => item.id === vcPresetBtn.dataset.logVcPreset);
        if (p) {
          addLogEntry({
            date: todayIso(),
            type: 'bike',
            title: `Bowflex Bike — ${p.title}`,
            duration: p.duration,
            feeling: 'Energized',
            bikeProgram: p.program,
            bikeFrame: p.frame,
            bikeResistance: p.resistance,
            bikeCadence: p.cadence,
            bikeBurnRate: p.burnRate,
            notes: `Logged from Bowflex Bike blueprint (${p.frame})`
          });
          showToast(`Logged Bowflex Bike ride: ${p.title} (${p.duration} min)`);
        }
        return;
      }

      const openExEl = e.target.closest('[data-open-exercise]');
      if (openExEl) {
        const [pId, exNum] = openExEl.dataset.openExercise.split(':');
        openExerciseDetail(pId, exNum);
        return;
      }

      const closeModalEl = e.target.closest('[data-close-modal]');
      if (closeModalEl) {
        closeModal(closeModalEl.dataset.closeModal);
        return;
      }

      // Today routine block toggle / complete
      const toggleRb = e.target.closest('[data-toggle-routine], [data-quick-complete-routine]');
      if (toggleRb) {
        const bId = toggleRb.dataset.toggleRoutine || toggleRb.dataset.quickCompleteRoutine;
        const iso = todayIso();
        if (!state.completedRoutineToday[iso]) state.completedRoutineToday[iso] = {};
        const wasDone = Boolean(state.completedRoutineToday[iso][bId]);
        state.completedRoutineToday[iso][bId] = !wasDone;
        if (!wasDone) {
          const dayBlocks = state.weeklyRoutine[todayDayKey()] || [];
          const block = dayBlocks.find((b) => b.id === bId);
          if (block) {
            addLogEntry({
              date: iso,
              type: block.type,
              title: block.title,
              duration: block.duration,
              feeling: 'Calm & Centered',
              notes: 'Completed from Today\'s Scheduled Routine'
            });
            showToast(`Completed & logged: ${block.title} (${block.duration} min)`);
            return;
          }
        }
        saveState();
        renderAll();
        return;
      }

      // Playlist select
      const selPl = e.target.closest('[data-select-playlist]');
      if (selPl) {
        state.activePlaylistId = selPl.dataset.selectPlaylist;
        const pl = getActivePlaylist();
        state.activeVideoId = pl?.videos[0]?.id || null;
        lastRenderedYtId = null;
        saveState();
        renderStudio();
        return;
      }

      // Play specific video in queue
      const playVid = e.target.closest('[data-play-video]');
      if (playVid) {
        state.activeVideoId = playVid.dataset.playVideo;
        saveState();
        renderStudio();
        return;
      }

      // Queue reorder buttons & delete
      const upBtn = e.target.closest('[data-move-up]');
      if (upBtn) {
        const idx = Number(upBtn.dataset.moveUp);
        reorderQueue(idx, idx - 1);
        return;
      }
      const downBtn = e.target.closest('[data-move-down]');
      if (downBtn) {
        const idx = Number(downBtn.dataset.moveDown);
        reorderQueue(idx, idx + 1);
        return;
      }
      const delVid = e.target.closest('[data-del-video]');
      if (delVid) {
        const pl = getActivePlaylist();
        if (pl) {
          pl.videos = pl.videos.filter((v) => v.id !== delVid.dataset.delVideo);
          if (state.activeVideoId === delVid.dataset.delVideo) {
            state.activeVideoId = pl.videos[0]?.id || null;
            lastRenderedYtId = null;
          }
          saveState();
          renderAll();
          showToast('Video removed from queue');
        }
        return;
      }

      // Apply routine template
      const tplBtn = e.target.closest('[data-apply-template]');
      if (tplBtn) {
        const tpl = ROUTINE_TEMPLATES.find((t) => t.id === tplBtn.dataset.applyTemplate);
        if (tpl) {
          state.weeklyRoutine = JSON.parse(JSON.stringify(tpl.schedule));
          saveState();
          renderAll();
          showToast(`Loaded "${tpl.name}" weekly plan`);
        }
        return;
      }

      // Delete weekly routine block
      const delRb = e.target.closest('[data-del-routine]');
      if (delRb) {
        const [day, id] = delRb.dataset.delRoutine.split(':');
        if (state.weeklyRoutine[day]) {
          state.weeklyRoutine[day] = state.weeklyRoutine[day].filter((b) => b.id !== id);
          saveState();
          renderAll();
        }
        return;
      }

      // Activity log edit / delete
      const editLog = e.target.closest('[data-edit-log]');
      if (editLog) {
        const entry = state.logs.find((l) => l.id === editLog.dataset.editLog);
        if (entry) openLogModal(entry);
        return;
      }
      const delLog = e.target.closest('[data-del-log]');
      if (delLog) {
        state.logs = state.logs.filter((l) => l.id !== delLog.dataset.delLog);
        saveState();
        renderAll();
        showToast('Log entry removed');
        return;
      }
    });

    // Today hero buttons
    document.getElementById('heroStartQueueBtn')?.addEventListener('click', () => switchView('studio'));
    document.getElementById('heroOpenPostersBtn')?.addEventListener('click', () => switchView('posters'));
    document.getElementById('heroBreatheBtn')?.addEventListener('click', () => openModal('timerModal'));
    document.getElementById('heroPhotoSwitchBtn')?.addEventListener('click', () => {
      state.heroPhotoIndex = (state.heroPhotoIndex + 1) % STUDIO_PHOTOS.length;
      saveState();
      renderToday();
    });

    // Sidebar / header quick buttons
    document.getElementById('sidebarLogBtn')?.addEventListener('click', () => openLogModal());
    document.getElementById('dashCustomLogBtn')?.addEventListener('click', () => openLogModal());
    document.getElementById('openLogModalBtn')?.addEventListener('click', () => openLogModal());
    document.getElementById('sidebarTimerBtn')?.addEventListener('click', () => openModal('timerModal'));
    window.addEventListener('stillform:open-timer', () => openModal('timerModal'));
    window.addEventListener('stillform:open-backup', () => openModal('backupModal'));

    // Studio controls
    document.getElementById('addVideoForm')?.addEventListener('submit', handleAddYouTubeVideo);
    document.getElementById('playNextBtn')?.addEventListener('click', playNextInQueue);

    document.getElementById('newPlaylistBtn')?.addEventListener('click', () => {
      const name = window.prompt('Name your new YouTube viewing sequence:', 'Evening Stretch & Calm');
      if (!name || !name.trim()) return;
      const newPl = { id: uid('pl'), name: name.trim(), videos: [] };
      state.playlists.push(newPl);
      state.activePlaylistId = newPl.id;
      state.activeVideoId = null;
      lastRenderedYtId = null;
      saveState();
      renderStudio();
      showToast(`Created sequence "${newPl.name}"`);
    });

    document.getElementById('completeAndLogVideoBtn')?.addEventListener('click', () => {
      const pl = getActivePlaylist();
      const vid = pl?.videos.find((v) => v.id === state.activeVideoId);
      if (!vid) return;
      const mins = studioSeconds >= 60 ? Math.round(studioSeconds / 60) : vid.duration;
      addLogEntry({
        date: todayIso(),
        type: vid.type,
        title: vid.title,
        duration: mins,
        feeling: vid.type === 'meditation' ? 'Calm & Centered' : 'Loose & Mobile',
        notes: `Watched in YouTube Queue (${pl.name})`
      });
      studioSeconds = 0;
      clearInterval(studioTimerHandle);
      studioTimerHandle = null;
      document.getElementById('studioTimerClock').textContent = '00:00';
      document.getElementById('studioTimerToggleBtn').textContent = 'Start';
      showToast(`Logged ${mins} min · ${vid.title}`);
      if (document.getElementById('autoAdvanceToggle')?.checked) {
        playNextInQueue();
      }
    });

    document.getElementById('studioTimerToggleBtn')?.addEventListener('click', () => {
      const btn = document.getElementById('studioTimerToggleBtn');
      if (studioTimerHandle) {
        clearInterval(studioTimerHandle);
        studioTimerHandle = null;
        btn.textContent = 'Resume';
      } else {
        btn.textContent = 'Pause';
        studioTimerHandle = setInterval(() => {
          studioSeconds++;
          document.getElementById('studioTimerClock').textContent = formatClock(studioSeconds);
        }, 1000);
      }
    });

    document.getElementById('studioTimerResetBtn')?.addEventListener('click', () => {
      clearInterval(studioTimerHandle);
      studioTimerHandle = null;
      studioSeconds = 0;
      document.getElementById('studioTimerClock').textContent = '00:00';
      document.getElementById('studioTimerToggleBtn').textContent = 'Start';
    });

    // Poster controls
    document.querySelectorAll('#posterSwitchBar .filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentPosterId = btn.dataset.poster;
        renderPosters();
      });
    });
    document.getElementById('togglePosterViewModeBtn')?.addEventListener('click', () => {
      posterArtMode = !posterArtMode;
      renderPosters();
    });
    document.getElementById('printPosterBtn')?.addEventListener('click', () => window.print());
    document.getElementById('runPosterFlowBtn')?.addEventListener('click', () => startGuidedCircuit(currentPosterId));
    document.getElementById('logFullPosterBtn')?.addEventListener('click', () => logCompletedPoster(currentPosterId));
    document.getElementById('resetPosterChecksBtn')?.addEventListener('click', () => {
      state.posterChecks[currentPosterId] = {};
      saveState();
      renderPosters();
      showToast('Poster checkmarks cleared');
    });

    // Trainer subtabs & modals
    document.querySelectorAll('#trainerSubTabs .filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTrainerTab = btn.dataset.trainerTab;
        renderTrainer();
      });
    });

    const openRbModal = () => {
      document.getElementById('rbDay').value = todayDayKey();
      document.getElementById('rbTitle').value = '';
      openModal('routineBlockModal');
    };
    document.getElementById('addRoutineBlockBtn')?.addEventListener('click', openRbModal);
    document.getElementById('addRoutineBlockBtn2')?.addEventListener('click', openRbModal);

    document.getElementById('routineBlockForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const day = document.getElementById('rbDay').value;
      const type = document.getElementById('rbType').value;
      const title = document.getElementById('rbTitle').value.trim();
      const duration = Math.max(2, parseInt(document.getElementById('rbDuration').value, 10) || 15);
      const link = document.getElementById('rbLink').value;
      if (!state.weeklyRoutine[day]) state.weeklyRoutine[day] = [];
      state.weeklyRoutine[day].push({ id: uid('rb'), type, title, duration, link });
      saveState();
      closeModal('routineBlockModal');
      renderAll();
      showToast(`Added "${title}" to ${DAY_FULL[day]}`);
    });

    document.getElementById('logBarbellSetBtn')?.addEventListener('click', () => {
      openLogModal({ type: 'barbell', duration: 25, title: 'Basic Barbell Strength Session' });
    });

    document.getElementById('logVelocoreRideBtn')?.addEventListener('click', () => {
      openLogModal({ type: 'bike', duration: 25, title: 'Bowflex Bike Ride', bikeProgram: 'Adaptive Workout', bikeFrame: 'Lean Mode' });
    });

    document.getElementById('velocoreQuickForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const prog = document.getElementById('vcProgram').value;
      const frame = document.getElementById('vcFrameMode').value;
      const title = document.getElementById('vcRouteTitle').value.trim() || `Bowflex Bike — ${prog}`;
      const duration = Math.max(1, parseInt(document.getElementById('vcMinutes').value, 10) || 25);
      addLogEntry({
        date: todayIso(),
        type: 'bike',
        title,
        duration,
        feeling: 'Energized',
        bikeProgram: prog,
        bikeFrame: frame,
        bikeDistance: document.getElementById('vcMiles').value,
        bikeResistance: document.getElementById('vcResistance').value,
        bikeCadence: document.getElementById('vcCadence').value,
        bikeBurnRate: document.getElementById('vcBurnRate').value,
        bikeHr: document.getElementById('vcAvgHr').value,
        bikeDumbbells: document.getElementById('vcDumbbellsUsed').checked,
        notes: `Bowflex Bike · ${prog} (${frame})`
      });
      ['vcRouteTitle', 'vcMiles', 'vcResistance', 'vcCadence', 'vcBurnRate', 'vcAvgHr'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      const dbChk = document.getElementById('vcDumbbellsUsed');
      if (dbChk) dbChk.checked = false;
      showToast(`Saved Bowflex Bike ride: ${title} (${duration} min)`);
    });

    document.getElementById('editTrainerProfileBtn')?.addEventListener('click', () => {
      document.getElementById('profName').value = state.profile.name || '';
      document.getElementById('profWeeklyGoal').value = state.profile.weeklyGoalMinutes || 180;
      document.getElementById('profLevel').value = state.profile.level || 'Steady Intermediate';
      document.getElementById('profFocus').value = state.profile.focus || 'Calm, Mobility & Joint Strength';
      document.getElementById('profTightAreas').value = state.profile.tightAreas || '';
      openModal('profileModal');
    });

    document.getElementById('profileForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      state.profile.name = document.getElementById('profName').value.trim();
      state.profile.weeklyGoalMinutes = Math.max(30, parseInt(document.getElementById('profWeeklyGoal').value, 10) || 180);
      state.profile.level = document.getElementById('profLevel').value;
      state.profile.focus = document.getElementById('profFocus').value;
      state.profile.tightAreas = document.getElementById('profTightAreas').value.trim();
      saveState();
      closeModal('profileModal');
      renderAll();
      showToast('Personal Trainer profile saved');
    });

    // Activity log form & filters
    document.getElementById('logType')?.addEventListener('change', syncLogModalExtras);
    document.getElementById('logForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      addLogEntry({
        id: document.getElementById('logEditId').value || undefined,
        type: document.getElementById('logType').value,
        duration: document.getElementById('logDuration').value,
        date: document.getElementById('logDate').value,
        feeling: document.getElementById('logFeeling').value,
        title: document.getElementById('logTitle').value.trim(),
        notes: document.getElementById('logNotes').value.trim(),
        bikeProgram: document.getElementById('logBikeProgram').value,
        bikeFrame: document.getElementById('logBikeFrame').value,
        bikeDistance: document.getElementById('logBikeDistance').value,
        bikeResistance: document.getElementById('logBikeResistance').value,
        bikeCadence: document.getElementById('logBikeCadence').value,
        bikeBurnRate: document.getElementById('logBikeBurnRate').value,
        bikeHr: document.getElementById('logBikeHr').value,
        bikePace: document.getElementById('logBikePace').value.trim(),
        liftName: document.getElementById('logLiftName').value,
        liftWeight: document.getElementById('logLiftWeight').value,
        liftSetsReps: document.getElementById('logLiftSetsReps').value.trim()
      });
      closeModal('logModal');
      showToast('Session saved to Activity Log');
    });

    document.querySelectorAll('#logFilterPills .filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        logFilter = btn.dataset.logFilter;
        renderActivityLog();
      });
    });
    document.getElementById('logSearchInput')?.addEventListener('input', (e) => {
      logSearch = e.target.value;
      renderActivityLog();
    });
    document.getElementById('exportCsvBtn')?.addEventListener('click', exportCsv);

    // Guided Breathe timer controls
    document.querySelectorAll('#timerPresetBar .filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopBreatheTimer();
        document.querySelectorAll('#timerPresetBar .filter-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        breatheTotalSec = Number(btn.dataset.breatheMins) * 60;
        breatheRemainingSec = breatheTotalSec;
        breatheCycleSec = 0;
        updateBreatheDisplay();
      });
    });
    document.getElementById('breatheStartPauseBtn')?.addEventListener('click', startBreatheTimer);
    document.getElementById('breatheResetBtn')?.addEventListener('click', () => {
      stopBreatheTimer();
      breatheRemainingSec = breatheTotalSec;
      breatheCycleSec = 0;
      document.getElementById('breatheOrb').textContent = 'Ready';
      updateBreatheDisplay();
    });
    document.getElementById('breatheLogBtn')?.addEventListener('click', () => {
      const elapsedMin = Math.max(1, Math.round((breatheTotalSec - breatheRemainingSec) / 60) || Math.round(breatheTotalSec / 60));
      stopBreatheTimer();
      addLogEntry({
        date: todayIso(),
        type: 'meditation',
        title: `Guided Breathing Session (${elapsedMin} min)`,
        duration: elapsedMin,
        feeling: 'Calm & Centered',
        notes: '4-2-6 studio breathing timer.'
      });
      closeModal('timerModal');
      showToast(`Logged ${elapsedMin} min Guided Breathing`);
    });

    // Backup, restore & clean slate reset
    document.getElementById('downloadBackupBtn')?.addEventListener('click', downloadJsonBackup);
    document.getElementById('resetCleanSlateBtn')?.addEventListener('click', () => {
      if (!window.confirm('Clear all activity logs, barbell records, and health metrics for a clean slate? Your YouTube videos and Wall Posters stay intact.')) return;
      state.logs = [];
      state.completedRoutineToday = {};
      state.posterChecks = { pilates: {}, stretching: {}, weights: {}, medball: {}, backstretch: {} };
      state.barbellLifts = createDefaultState().barbellLifts;
      saveState();
      if (window.StillFormHealth) {
        const hs = window.StillFormHealth.getState();
        hs.dailyMetrics = [];
        hs.importedFingerprints = {};
        hs.lastImportSummary = '';
        window.StillFormHealth.saveState();
      }
      closeModal('backupModal');
      renderAll();
      showToast('Clean slate restored — ready for your real sessions');
    });
    document.getElementById('restoreBackupInput')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed || !Array.isArray(parsed.logs)) throw new Error('Invalid');
          state = { ...createDefaultState(), ...parsed };
          saveState();
          closeModal('backupModal');
          renderAll();
          showToast('Studio data restored successfully');
        } catch (err) {
          showToast('Could not read backup JSON file.');
        }
      };
      reader.readAsText(file);
    });

    // Close modals on backdrop click or Escape
    document.querySelectorAll('.modal-backdrop').forEach((bd) => {
      bd.addEventListener('click', (e) => {
        if (e.target === bd) closeModal(bd.id);
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop:not(.hidden)').forEach((m) => closeModal(m.id));
      }
    });
  }

  /* ==================== RENDER: VIEW 5 — FITBIT & GOOGLE HEALTH ==================== */

  function renderHealth() {
    if (!window.StillFormHealth) return;
    const hs = window.StillFormHealth.getState();
    const latest = window.StillFormHealth.getLatestMetric();
    const base = window.StillFormHealth.getRecoveryBaseline();
    const guidance = window.StillFormHealth.getRecoveryGuidance();

    document.getElementById('hkpiSteps').textContent = latest && latest.steps ? latest.steps.toLocaleString() : '—';
    document.getElementById('hkpiStepsSub').textContent = base.avgSteps
      ? `7-day avg: ${base.avgSteps.toLocaleString()} · Goal: ${hs.dailyGoalSteps.toLocaleString()}`
      : `Goal: ${hs.dailyGoalSteps.toLocaleString()} / day`;

    document.getElementById('hkpiRhr').textContent = latest && latest.restingHr ? `${latest.restingHr} bpm` : '—';
    document.getElementById('hkpiRhrSub').textContent = base.avgHr
      ? `14-day baseline: ${base.avgHr} bpm${latest && latest.hrv ? ` · HRV ${latest.hrv} ms` : ''}`
      : '14-day baseline builds automatically';

    document.getElementById('hkpiSleep').textContent = latest && latest.sleepHrs ? `${latest.sleepHrs} hrs` : '—';
    document.getElementById('hkpiSleepSub').textContent = base.avgSleep
      ? `7-day avg: ${base.avgSleep} hrs · Target: ${hs.dailyGoalSleepHrs} hrs`
      : `Target: ${hs.dailyGoalSleepHrs} hrs / night`;

    const readyText = latest && latest.readiness
      ? `${latest.readiness} / 100`
      : latest && latest.activeZoneMins
      ? `${latest.activeZoneMins} AZM`
      : '—';
    document.getElementById('hkpiReadiness').textContent = readyText;
    document.getElementById('hkpiReadinessSub').textContent = latest && latest.activeZoneMins
      ? `${latest.activeZoneMins} Active Zone Min (${formatDateNice(latest.date)})`
      : 'Guides Personal Trainer pacing';

    // Recovery card
    const pill = document.getElementById('healthRecoveryPill');
    const recBody = document.getElementById('healthRecoveryBody');
    if (guidance) {
      pill.textContent = guidance.status;
      recBody.innerHTML = `
        <div class="insight-card" style="margin-bottom:0;border-left-color:${guidance.tone === 'ok' ? 'var(--ed-ok)' : guidance.tone === 'warn' ? 'var(--ed-warn)' : 'var(--ed-info)'};">
          <strong>${escapeHtml(guidance.title)}</strong>
          <p>${escapeHtml(guidance.body)}</p>
        </div>
      `;
    } else {
      pill.textContent = 'Awaiting Band Data';
      recBody.innerHTML = `
        <p style="margin:0;font-size:0.84rem;color:var(--ed-ink-secondary);">
          Once your Google Fitbit band is active, your daily sleep, resting heart rate, and workouts automatically inform your Personal Trainer — suggesting gentler stretching &amp; meditation on fatigued mornings and barbell or cycling sessions when recovery is high.
        </p>
      `;
    }

    // Import status & preview clear button
    const statusEl = document.getElementById('healthImportStatus');
    if (statusEl) statusEl.textContent = hs.lastImportSummary || '';

    const hasSample = hs.dailyMetrics.some((m) => m.source === 'Sample Fitbit Preview');
    document.getElementById('clearSampleHealthBtn')?.classList.toggle('hidden', !hasSample);

    // 7-day metrics table
    const tbody = document.getElementById('healthMetricsTableBody');
    const rows = hs.dailyMetrics.slice(0, 10);
    if (!rows.length) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:24px;color:var(--ed-ink-muted);">Clean slate — save your first Daily Band Check-In or drop a Google Health / Fitbit file when your band arrives.</td></tr>`;
    } else {
      tbody.innerHTML = rows
        .map(
          (m) => `
          <tr>
            <td style="white-space:nowrap;"><strong>${formatDateNice(m.date)}</strong></td>
            <td>${m.steps ? m.steps.toLocaleString() : '—'}</td>
            <td>${m.restingHr ? `${m.restingHr} bpm` : '—'}</td>
            <td>${m.sleepHrs ? `${m.sleepHrs} h` : '—'}</td>
            <td>${m.activeZoneMins ? `${m.activeZoneMins} min` : '—'}</td>
            <td>${m.readiness ? `<strong>${m.readiness}</strong>` : '—'}</td>
          </tr>
        `
        )
        .join('');
    }

    // Pre-fill check-in date & Google API fields
    const hcDate = document.getElementById('hcDate');
    if (hcDate && !hcDate.value) hcDate.value = todayIso();

    const cidInput = document.getElementById('googleClientIdInput');
    if (cidInput && !cidInput.value && hs.googleApi.clientId) cidInput.value = hs.googleApi.clientId;
    const redirInput = document.getElementById('googleRedirectDisplay');
    if (redirInput) redirInput.value = window.location.origin + '/';

    const apiPill = document.getElementById('googleApiStatusPill');
    const discBtn = document.getElementById('disconnectGoogleHealthBtn');
    if (apiPill) apiPill.textContent = hs.googleApi.connected ? 'Connected' : 'Not Connected';
    if (discBtn) discBtn.classList.toggle('hidden', !hs.googleApi.connected);
  }

  async function handleHealthFilesSelected(fileList) {
    if (!fileList || !fileList.length || !window.StillFormHealth) return;
    let totalM = 0;
    let totalW = 0;
    let totalS = 0;
    for (const file of Array.from(fileList)) {
      const text = await file.text();
      const parsed = window.StillFormHealth.parseHealthContent(file.name, text);
      const res = window.StillFormHealth.applyImportedBundle(parsed, addLogEntry);
      totalM += res.addedMetrics;
      totalW += res.addedWorkouts;
      totalS += res.skippedDupes;
    }
    renderAll();
    showToast(`Imported ${totalM} daily metrics & ${totalW} workouts${totalS ? ` (${totalS} already synced)` : ''}`);
  }

  async function runInboxScan() {
    if (!window.StillFormHealth) return;
    try {
      const res = await window.StillFormHealth.scanLocalHealthInbox(addLogEntry);
      renderAll();
      if (res.filesCount === 0) {
        showToast('health-inbox/ is empty — drop Google Health or Fitbit export files there first.');
      } else {
        showToast(`Scanned ${res.filesCount} file(s): +${res.addedMetrics} metrics, +${res.addedWorkouts} workouts`);
      }
    } catch (err) {
      showToast(err.message || 'Could not scan local health-inbox folder.');
    }
  }

  /* ==================== MASTER RENDER ==================== */

  function renderAll() {
    renderSidebarMeta();
    if (currentView === 'today') renderToday();
    if (currentView === 'studio') renderStudio();
    if (currentView === 'posters') renderPosters();
    if (currentView === 'trainer') renderTrainer();
    if (currentView === 'health') renderHealth();
    if (currentView === 'log') renderActivityLog();
  }

  function init() {
    wireEvents();
    wireHealthEvents();
    updateBreatheDisplay();
    renderAll();
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && currentView === 'today') {
        renderToday();
      }
    });
    if (window.StillFormHealth) {
      window.StillFormHealth.handleOAuthCallbackIfPresent().then((res) => {
        if (res && res.message) {
          showToast(res.message);
          renderAll();
        }
      });
    }
  }

  function wireHealthEvents() {
    const fileInput = document.getElementById('healthFileInput');
    fileInput?.addEventListener('change', (e) => {
      handleHealthFilesSelected(e.target.files);
      fileInput.value = '';
    });

    const dz = document.getElementById('healthDropzone');
    if (dz) {
      dz.addEventListener('dragover', (e) => {
        e.preventDefault();
        dz.classList.add('dragover');
      });
      dz.addEventListener('dragleave', () => dz.classList.remove('dragover'));
      dz.addEventListener('drop', (e) => {
        e.preventDefault();
        dz.classList.remove('dragover');
        handleHealthFilesSelected(e.dataTransfer?.files);
      });
    }

    document.getElementById('healthScanInboxBtn')?.addEventListener('click', runInboxScan);
    document.getElementById('healthScanInboxBtn2')?.addEventListener('click', runInboxScan);

    document.getElementById('healthSamplePreviewBtn')?.addEventListener('click', () => {
      if (!window.StillFormHealth) return;
      const res = window.StillFormHealth.loadSampleFitbitPreview(addLogEntry);
      renderAll();
      showToast(`Loaded 5-day Fitbit preview (+${res.addedWorkouts} bike workout)`);
    });

    document.getElementById('clearSampleHealthBtn')?.addEventListener('click', () => {
      if (!window.StillFormHealth) return;
      window.StillFormHealth.clearSamplePreview();
      state.logs = state.logs.filter(
        (l) =>
          !String(l.title || '').startsWith('Fitbit Band — Morning Stationary Bike') &&
          !String(l.title || '').startsWith('Bowflex VeloCore — JRNY Adaptive Ride (Fitbit HR)') &&
          !String(l.title || '').startsWith('Bowflex Bike — Adaptive Ride (Fitbit HR)')
      );
      saveState();
      renderAll();
      showToast('Preview band data cleared — ready for your real Fitbit band');
    });

    document.getElementById('healthCheckinForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!window.StillFormHealth) return;
      window.StillFormHealth.upsertDailyMetric({
        date: document.getElementById('hcDate').value || todayIso(),
        steps: document.getElementById('hcSteps').value,
        restingHr: document.getElementById('hcRhr').value,
        sleepHrs: document.getElementById('hcSleep').value,
        activeZoneMins: document.getElementById('hcAzm').value,
        hrv: document.getElementById('hcHrv').value,
        readiness: document.getElementById('hcReadiness').value,
        source: 'Fitbit Band Check-In'
      });
      ['hcSteps', 'hcRhr', 'hcSleep', 'hcAzm', 'hcHrv', 'hcReadiness'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      renderAll();
      showToast('Daily Fitbit check-in saved & recovery coach updated');
    });

    document.getElementById('connectGoogleHealthBtn')?.addEventListener('click', async () => {
      if (!window.StillFormHealth) return;
      const cid = document.getElementById('googleClientIdInput')?.value.trim();
      try {
        await window.StillFormHealth.beginGoogleHealthOAuth(cid);
      } catch (err) {
        showToast(err.message || 'Enter your Google Cloud OAuth Client ID to connect.');
      }
    });

    document.getElementById('disconnectGoogleHealthBtn')?.addEventListener('click', () => {
      if (!window.StillFormHealth) return;
      window.StillFormHealth.disconnectGoogleApi();
      renderHealth();
      showToast('Disconnected Google Health API');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
