/* ==========================================================
   StillForm — Google Fitbit & Google Health Integration Engine
   Supports:
   1. Google Health / Fitbit Takeout JSON & CSV import
   2. TCX & GPX workout file import (bike rides, lifting, walks)
   3. Local auto-sync folder scan (/api/health-inbox)
   4. Google Health API OAuth 2.0 PKCE (client-side localhost)
   5. Quick Daily Band Check-In + Recovery-Aware Coach Signals
   ========================================================== */

(function () {
  'use strict';

  const HEALTH_STORAGE_KEY = 'stillform_health_state_v2';
  const PKCE_SESSION_KEY = 'stillform_google_pkce_v1';

  const GOOGLE_AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth';
  const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token';
  const DEFAULT_GOOGLE_SCOPES = [
    'https://www.googleapis.com/auth/googlehealth.activity_and_fitness.readonly',
    'https://www.googleapis.com/auth/googlehealth.sleep.readonly',
    'https://www.googleapis.com/auth/googlehealth.heart_rate.readonly'
  ].join(' ');

  function isoDateOffset(daysAgo) {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function createDefaultHealthState() {
    return {
      deviceModel: 'Google Fitbit Band (Upcoming)',
      dailyGoalSteps: 8000,
      dailyGoalSleepHrs: 7.5,
      dailyGoalActiveMins: 30,
      googleApi: {
        clientId: '',
        redirectUri: window.location.origin + '/',
        connected: false,
        accessToken: '',
        tokenExpiresAt: 0,
        lastSyncIso: ''
      },
      importedFingerprints: {}, // deduplication map for imported workouts
      dailyMetrics: [], // { date, steps, restingHr, hrv, sleepHrs, activeZoneMins, readiness, source }
      lastImportSummary: ''
    };
  }

  function loadHealthState() {
    try {
      const raw = localStorage.getItem(HEALTH_STORAGE_KEY);
      if (!raw) return createDefaultHealthState();
      const parsed = JSON.parse(raw);
      const def = createDefaultHealthState();
      return {
        ...def,
        ...parsed,
        googleApi: { ...def.googleApi, ...(parsed.googleApi || {}) },
        importedFingerprints: parsed.importedFingerprints || {},
        dailyMetrics: Array.isArray(parsed.dailyMetrics) ? parsed.dailyMetrics : []
      };
    } catch (e) {
      return createDefaultHealthState();
    }
  }

  let healthState = loadHealthState();

  function saveHealthState() {
    try {
      localStorage.setItem(HEALTH_STORAGE_KEY, JSON.stringify(healthState));
    } catch (e) {}
  }

  /* ==================== WORKOUT TYPE MAPPER ==================== */

  function mapExternalWorkoutType(rawName) {
    const s = String(rawName || '').toLowerCase();
    if (/meditat|mindful|breath|relax|calm/.test(s)) return 'meditation';
    if (/pilates/.test(s)) return 'pilates';
    if (/stretch|yoga|mobility|flexib/.test(s)) return 'stretching';
    if (/bike|cycl|spin|peloton|biking/.test(s)) return 'bike';
    if (/weight|barbell|strength|lift|dumbbell|kettlebell|resistance/.test(s)) return 'barbell';
    if (/core|calisthenic|floor|bodyweight|abs|plank/.test(s)) return 'floor';
    return 'floor';
  }

  /* ==================== DAILY METRICS UPSERT ==================== */

  function upsertDailyMetric(entry) {
    if (!entry || !entry.date) return;
    const date = String(entry.date).slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return;

    const existing = healthState.dailyMetrics.find((m) => m.date === date);
    if (existing) {
      if (entry.steps !== undefined && entry.steps !== '' && entry.steps !== null) existing.steps = Number(entry.steps);
      if (entry.restingHr !== undefined && entry.restingHr !== '' && entry.restingHr !== null) existing.restingHr = Number(entry.restingHr);
      if (entry.hrv !== undefined && entry.hrv !== '' && entry.hrv !== null) existing.hrv = Number(entry.hrv);
      if (entry.sleepHrs !== undefined && entry.sleepHrs !== '' && entry.sleepHrs !== null) existing.sleepHrs = Number(entry.sleepHrs);
      if (entry.activeZoneMins !== undefined && entry.activeZoneMins !== '' && entry.activeZoneMins !== null) existing.activeZoneMins = Number(entry.activeZoneMins);
      if (entry.readiness !== undefined && entry.readiness !== '' && entry.readiness !== null) existing.readiness = Number(entry.readiness);
      if (entry.source) existing.source = entry.source;
    } else {
      healthState.dailyMetrics.push({
        date,
        steps: entry.steps ? Number(entry.steps) : 0,
        restingHr: entry.restingHr ? Number(entry.restingHr) : null,
        hrv: entry.hrv ? Number(entry.hrv) : null,
        sleepHrs: entry.sleepHrs ? Number(entry.sleepHrs) : null,
        activeZoneMins: entry.activeZoneMins ? Number(entry.activeZoneMins) : 0,
        readiness: entry.readiness ? Number(entry.readiness) : null,
        source: entry.source || 'Fitbit / Google Health'
      });
    }
    healthState.dailyMetrics.sort((a, b) => (b.date > a.date ? 1 : -1));
  }

  /* ==================== PARSERS: JSON, CSV, TCX, GPX ==================== */

  function normalizeDate(val) {
    if (!val) return null;
    const str = String(val).trim();
    if (/^\d{4}-\d{2}-\d{2}/.test(str)) return str.slice(0, 10);
    const dt = new Date(str);
    if (!isNaN(dt.getTime())) {
      return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
    }
    return null;
  }

  function parseCsvRows(text) {
    const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
    if (lines.length < 2) return [];
    const splitLine = (line) => {
      const out = [];
      let cur = '';
      let inQ = false;
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === '"') {
          inQ = !inQ;
        } else if (ch === ',' && !inQ) {
          out.push(cur.trim());
          cur = '';
        } else {
          cur += ch;
        }
      }
      out.push(cur.trim());
      return out;
    };

    // Handle Fitbit CSV files that have a section header like "Activities" on row 1
    let headerIdx = 0;
    if (splitLine(lines[0]).length < 2 && lines.length > 2) headerIdx = 1;
    const headers = splitLine(lines[headerIdx]).map((h) => h.toLowerCase().replace(/[^a-z0-9]+/g, '_'));
    const rows = [];
    for (let i = headerIdx + 1; i < lines.length; i++) {
      const cols = splitLine(lines[i]);
      if (cols.length < 2) continue;
      const obj = {};
      headers.forEach((h, idx) => {
        obj[h] = cols[idx] !== undefined ? cols[idx] : '';
      });
      rows.push(obj);
    }
    return rows;
  }

  function numClean(v) {
    if (v === undefined || v === null || v === '') return null;
    const n = Number(String(v).replace(/,/g, '').replace(/[^0-9.\-]/g, ''));
    return isNaN(n) ? null : n;
  }

  function parseHealthContent(filename, text) {
    const lower = String(filename || '').toLowerCase();
    const metrics = [];
    const workouts = [];

    // 1. TCX / GPX XML workout exports (Fitbit / Google Health)
    if (lower.endsWith('.tcx') || lower.endsWith('.gpx') || text.trim().startsWith('<')) {
      const parser = new DOMParser();
      const xml = parser.parseFromString(text, 'application/xml');

      // TCX Activities
      const tcxActs = xml.querySelectorAll('Activity');
      if (tcxActs.length) {
        tcxActs.forEach((act) => {
          const sport = act.getAttribute('Sport') || 'Workout';
          const idTime = act.querySelector('Id')?.textContent || act.querySelector('Lap')?.getAttribute('StartTime');
          const date = normalizeDate(idTime) || isoDateOffset(0);
          let totalSec = 0;
          let totalMeters = 0;
          let avgHr = null;
          act.querySelectorAll('Lap').forEach((lap) => {
            totalSec += parseFloat(lap.querySelector('TotalTimeSeconds')?.textContent || '0') || 0;
            totalMeters += parseFloat(lap.querySelector('DistanceMeters')?.textContent || '0') || 0;
            const hr = parseFloat(lap.querySelector('AverageHeartRateBpm Value')?.textContent || '');
            if (!isNaN(hr)) avgHr = Math.round(hr);
          });
          const mins = Math.max(1, Math.round(totalSec / 60));
          const miles = totalMeters > 0 ? Number((totalMeters / 1609.34).toFixed(1)) : '';
          workouts.push({
            fingerprint: `tcx_${date}_${sport}_${mins}`,
            date,
            type: mapExternalWorkoutType(sport),
            title: `Fitbit ${sport}`,
            duration: mins,
            bikeDistance: mapExternalWorkoutType(sport) === 'bike' ? miles : '',
            bikePace: avgHr ? `Avg HR ${avgHr} bpm` : 'Fitbit TCX Import',
            notes: `Imported from ${filename}${avgHr ? ` · Avg HR ${avgHr} bpm` : ''}`,
            source: 'Fitbit / Google Health'
          });
        });
        return { metrics, workouts };
      }

      // GPX Track
      const trk = xml.querySelector('trk');
      if (trk) {
        const name = trk.querySelector('name')?.textContent || 'Bike Ride';
        const pts = trk.querySelectorAll('trkpt');
        const firstT = pts[0]?.querySelector('time')?.textContent;
        const lastT = pts[pts.length - 1]?.querySelector('time')?.textContent;
        const date = normalizeDate(firstT) || isoDateOffset(0);
        let mins = 25;
        if (firstT && lastT) {
          mins = Math.max(1, Math.round((new Date(lastT) - new Date(firstT)) / 60000));
        }
        workouts.push({
          fingerprint: `gpx_${date}_${name}_${mins}`,
          date,
          type: mapExternalWorkoutType(name),
          title: name,
          duration: mins,
          notes: `Imported from ${filename}`,
          source: 'Fitbit / Google Health'
        });
        return { metrics, workouts };
      }
    }

    // 2. JSON (Google Health / Fitbit Takeout / Health Connect JSON / StillForm health export)
    if (lower.endsWith('.json') || text.trim().startsWith('{') || text.trim().startsWith('[')) {
      try {
        const data = JSON.parse(text);
        const items = Array.isArray(data)
          ? data
          : data.records || data.activities || data.exercises || data.dailyMetrics || data.sleep || data.dataPoints || [data];

        // Also handle wrapper objects containing both dailyMetrics and workouts
        if (!Array.isArray(data) && Array.isArray(data.workouts)) {
          data.workouts.forEach((w) => {
            const date = normalizeDate(w.date || w.startTime || w.originalStartTime);
            if (!date) return;
            const mins = Math.max(1, Math.round(Number(w.durationMinutes || w.duration || (w.activeDuration ? w.activeDuration / 60000 : 20))));
            const name = w.title || w.activityName || w.name || 'Fitbit Workout';
            workouts.push({
              fingerprint: `json_${date}_${name}_${mins}`,
              date,
              type: mapExternalWorkoutType(w.type || name),
              title: name,
              duration: mins,
              bikeDistance: w.distanceMiles || w.bikeDistance || '',
              bikePace: w.avgHr ? `Avg HR ${w.avgHr} bpm` : w.bikePace || '',
              notes: w.notes || `Synced from Google Health / Fitbit (${filename})`,
              source: 'Fitbit / Google Health'
            });
          });
        }

        items.forEach((item) => {
          if (!item || typeof item !== 'object') return;
          // Fitbit Exercise JSON record
          if (item.activityName || item.exerciseType || item.logId) {
            const date = normalizeDate(item.startTime || item.originalStartTime || item.date || item.lastModified);
            if (!date) return;
            const durMs = item.activeDuration || item.duration || 0;
            const mins = durMs > 1000 ? Math.max(1, Math.round(durMs / 60000)) : Math.max(1, Math.round(Number(item.durationMinutes || durMs || 20)));
            const name = item.activityName || item.exerciseType || 'Fitbit Activity';
            const dist = item.distance ? Number(item.distance) : '';
            const avgHr = item.averageHeartRate || item.avgHr || '';
            workouts.push({
              fingerprint: `fb_${item.logId || `${date}_${name}_${mins}`}`,
              date,
              type: mapExternalWorkoutType(name),
              title: name,
              duration: mins,
              bikeDistance: mapExternalWorkoutType(name) === 'bike' && dist ? Number(dist.toFixed ? dist.toFixed(1) : dist) : '',
              bikePace: avgHr ? `Avg HR ${avgHr} bpm` : '',
              notes: `Imported from Google Fitbit (${filename})${avgHr ? ` · Avg HR ${avgHr} bpm` : ''}`,
              source: 'Fitbit / Google Health'
            });
            return;
          }

          // Fitbit Sleep JSON record
          if (item.minutesAsleep !== undefined || item.durationInMillis !== undefined) {
            const date = normalizeDate(item.dateOfSleep || item.endTime || item.date);
            if (date) {
              const hrs = item.minutesAsleep
                ? Number((item.minutesAsleep / 60).toFixed(1))
                : Number((item.durationInMillis / 3600000).toFixed(1));
              metrics.push({ date, sleepHrs: hrs, source: 'Fitbit / Google Health' });
            }
            return;
          }

          // Fitbit Resting HR JSON record
          if (item.value && item.value.restingHeartRate) {
            const date = normalizeDate(item.dateTime || item.date);
            if (date) {
              metrics.push({ date, restingHr: Math.round(item.value.restingHeartRate), source: 'Fitbit / Google Health' });
            }
            return;
          }

          // Generic daily metric row (steps, restingHr, hrv, sleepHrs, activeZoneMins, readiness)
          const date = normalizeDate(item.date || item.dateTime || item.day || item.timestamp || item.startTime);
          if (date) {
            const m = { date, source: item.source || 'Fitbit / Google Health' };
            if (item.steps !== undefined) m.steps = numClean(item.steps);
            if (item.restingHr !== undefined || item.restingHeartRate !== undefined) m.restingHr = numClean(item.restingHr ?? item.restingHeartRate);
            if (item.hrv !== undefined || item.rmssd !== undefined) m.hrv = numClean(item.hrv ?? item.rmssd);
            if (item.sleepHrs !== undefined || item.sleepHours !== undefined) m.sleepHrs = numClean(item.sleepHrs ?? item.sleepHours);
            if (item.activeZoneMins !== undefined || item.activeMinutes !== undefined) m.activeZoneMins = numClean(item.activeZoneMins ?? item.activeMinutes);
            if (item.readiness !== undefined || item.readinessScore !== undefined) m.readiness = numClean(item.readiness ?? item.readinessScore);
            if (item.value !== undefined && typeof item.value !== 'object' && /step/i.test(filename)) {
              m.steps = numClean(item.value);
            }
            if (Object.keys(m).length > 2) metrics.push(m);
          }
        });
        return { metrics, workouts };
      } catch (err) {
        // Fall through to CSV if JSON failed
      }
    }

    // 3. CSV (Fitbit Dashboard CSV, Google Health / Health Connect CSV exports)
    const rows = parseCsvRows(text);
    rows.forEach((r) => {
      const date = normalizeDate(r.date || r.day || r.start_time || r.timestamp || r.date_of_sleep);
      if (!date) return;

      // Detect workout CSV rows
      if (r.activity || r.workout || r.exercise || r.activity_name) {
        const name = r.activity || r.workout || r.exercise || r.activity_name;
        const mins = Math.max(1, Math.round(numClean(r.duration || r.duration_min || r.minutes || r.active_minutes) || 20));
        workouts.push({
          fingerprint: `csv_${date}_${name}_${mins}`,
          date,
          type: mapExternalWorkoutType(name),
          title: name,
          duration: mins,
          bikeDistance: numClean(r.distance || r.miles) || '',
          notes: `Imported from CSV (${filename})`,
          source: 'Fitbit / Google Health'
        });
      }

      // Daily health metrics CSV columns
      const m = { date, source: 'Fitbit / Google Health' };
      const steps = numClean(r.steps || r.step_count);
      const rhr = numClean(r.resting_heart_rate || r.resting_hr || r.rhr);
      const hrv = numClean(r.hrv || r.rmssd);
      const sleepMins = numClean(r.minutes_asleep || r.sleep_minutes);
      const sleepHrs = numClean(r.sleep_hours || r.sleep_hrs || r.sleep) || (sleepMins ? Number((sleepMins / 60).toFixed(1)) : null);
      const azm = numClean(r.active_zone_minutes || r.minutes_very_active || r.active_minutes) ||
        ((numClean(r.minutes_fairly_active) || 0) + (numClean(r.minutes_very_active) || 0) || null);
      const readiness = numClean(r.readiness || r.readiness_score);

      if (steps !== null) m.steps = Math.round(steps);
      if (rhr !== null) m.restingHr = Math.round(rhr);
      if (hrv !== null) m.hrv = Math.round(hrv);
      if (sleepHrs !== null) m.sleepHrs = sleepHrs;
      if (azm !== null) m.activeZoneMins = Math.round(azm);
      if (readiness !== null) m.readiness = Math.round(readiness);

      if (Object.keys(m).length > 2) metrics.push(m);
    });

    return { metrics, workouts };
  }

  function applyImportedBundle(parsed, logAdder) {
    let addedMetrics = 0;
    let addedWorkouts = 0;
    let skippedDupes = 0;

    (parsed.metrics || []).forEach((m) => {
      upsertDailyMetric(m);
      addedMetrics++;
    });

    (parsed.workouts || []).forEach((w) => {
      if (w.fingerprint && healthState.importedFingerprints[w.fingerprint]) {
        skippedDupes++;
        return;
      }
      if (w.fingerprint) healthState.importedFingerprints[w.fingerprint] = true;
      if (typeof logAdder === 'function') {
        logAdder({
          date: w.date,
          type: w.type,
          title: w.title,
          duration: w.duration,
          feeling: 'Energized',
          notes: w.notes || 'Synced from Google Fitbit / Google Health',
          bikeProgram: w.bikeProgram || '',
          bikeFrame: w.bikeFrame || '',
          bikeDistance: w.bikeDistance || '',
          bikeResistance: w.bikeResistance || '',
          bikeCadence: w.bikeCadence || '',
          bikeBurnRate: w.bikeBurnRate || '',
          bikeHr: w.bikeHr || '',
          bikePace: w.bikePace || '',
          source: w.source || 'Fitbit / Google Health'
        });
      }
      addedWorkouts++;
    });

    healthState.lastImportSummary = `Synced ${addedMetrics} daily metric records & ${addedWorkouts} workouts${skippedDupes ? ` (${skippedDupes} already imported)` : ''}.`;
    saveHealthState();
    return { addedMetrics, addedWorkouts, skippedDupes };
  }

  /* ==================== RECOVERY INTELLIGENCE FOR PERSONAL TRAINER ==================== */

  function getLatestMetric() {
    return healthState.dailyMetrics[0] || null;
  }

  function getRecoveryBaseline() {
    const withHr = healthState.dailyMetrics.filter((m) => m.restingHr > 30).slice(0, 14);
    const avgHr = withHr.length ? Math.round(withHr.reduce((s, m) => s + m.restingHr, 0) / withHr.length) : null;
    const withSleep = healthState.dailyMetrics.filter((m) => m.sleepHrs > 0).slice(0, 7);
    const avgSleep = withSleep.length ? Number((withSleep.reduce((s, m) => s + m.sleepHrs, 0) / withSleep.length).toFixed(1)) : null;
    const avgSteps = healthState.dailyMetrics.slice(0, 7).length
      ? Math.round(healthState.dailyMetrics.slice(0, 7).reduce((s, m) => s + (m.steps || 0), 0) / healthState.dailyMetrics.slice(0, 7).length)
      : null;
    return { avgHr, avgSleep, avgSteps };
  }

  function getRecoveryGuidance() {
    const latest = getLatestMetric();
    if (!latest) return null;
    const base = getRecoveryBaseline();
    const hrDelta = latest.restingHr && base.avgHr ? latest.restingHr - base.avgHr : 0;

    if ((latest.sleepHrs && latest.sleepHrs < 6.2) || hrDelta >= 5 || (latest.readiness && latest.readiness < 50)) {
      return {
        tone: 'warn',
        status: 'Gentle Recovery Suggested',
        title: 'Your Band Signals a Restorative Day',
        body: `Sleep (${latest.sleepHrs ? latest.sleepHrs + 'h' : '—'}) or Resting HR (${latest.restingHr ? latest.restingHr + ' bpm' : '—'}) points toward mild fatigue. Keep today light: 10 min calming meditation, Stretching for Men, or an easy 15-min Bowflex Bike recovery spin (Res 15–25) instead of heavy barbell or high-burn intervals.`
      };
    }

    if ((latest.sleepHrs && latest.sleepHrs >= 7.2) && hrDelta <= 2) {
      return {
        tone: 'ok',
        status: 'Ready to Train',
        title: 'Strong Recovery Window From Your Band',
        body: `Solid rest (${latest.sleepHrs}h sleep${latest.restingHr ? `, ${latest.restingHr} bpm RHR` : ''}). Great day for your Basic Barbell & Small Weights poster, a 20-min Pilates flow, or a Bowflex Bike Lean Mode ride.`
      };
    }

    return {
      tone: 'info',
      status: 'Balanced Readiness',
      title: 'Steady Rhythm — Listen to Your Joints',
      body: `Latest band check-in (${latest.steps ? latest.steps.toLocaleString() + ' steps' : 'recorded'}${latest.sleepHrs ? `, ${latest.sleepHrs}h sleep` : ''}) looks steady. Follow your scheduled routine at a comfortable, unhurried pace.`
    };
  }

  /* ==================== GOOGLE HEALTH API OAUTH 2.0 PKCE ==================== */

  function base64UrlEncode(buffer) {
    return btoa(String.fromCharCode(...new Uint8Array(buffer)))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');
  }

  async function generatePkcePair() {
    const array = new Uint8Array(48);
    crypto.getRandomValues(array);
    const verifier = base64UrlEncode(array);
    const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
    const challenge = base64UrlEncode(hash);
    return { verifier, challenge };
  }

  async function beginGoogleHealthOAuth(clientId) {
    const cid = String(clientId || '').trim();
    if (!cid) throw new Error('Enter your Google Cloud OAuth Client ID first.');
    healthState.googleApi.clientId = cid;
    healthState.googleApi.redirectUri = window.location.origin + '/';
    saveHealthState();

    const { verifier, challenge } = await generatePkcePair();
    sessionStorage.setItem(PKCE_SESSION_KEY, JSON.stringify({ verifier, clientId: cid, redirectUri: healthState.googleApi.redirectUri }));

    const params = new URLSearchParams({
      client_id: cid,
      redirect_uri: healthState.googleApi.redirectUri,
      response_type: 'code',
      scope: DEFAULT_GOOGLE_SCOPES,
      code_challenge: challenge,
      code_challenge_method: 'S256',
      access_type: 'offline',
      prompt: 'consent'
    });
    window.location.href = `${GOOGLE_AUTH_URL}?${params.toString()}`;
  }

  async function handleOAuthCallbackIfPresent() {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    const err = params.get('error');
    if (!code && !err) return null;

    // Clean URL immediately
    window.history.replaceState({}, document.title, window.location.pathname);
    if (err) return { ok: false, message: `Google Health authorization cancelled (${err}).` };

    const saved = JSON.parse(sessionStorage.getItem(PKCE_SESSION_KEY) || 'null');
    if (!saved || !saved.verifier) {
      return { ok: false, message: 'OAuth session expired. Please click Connect Google Health again.' };
    }

    try {
      const res = await fetch(GOOGLE_TOKEN_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          client_id: saved.clientId,
          code,
          code_verifier: saved.verifier,
          grant_type: 'authorization_code',
          redirect_uri: saved.redirectUri
        })
      });
      const tok = await res.json();
      if (!res.ok || !tok.access_token) {
        return { ok: false, message: tok.error_description || 'Google token exchange failed. Ensure your Client ID is a Web/PKCE client with http://localhost:8795/ authorized.' };
      }
      healthState.googleApi.connected = true;
      healthState.googleApi.accessToken = tok.access_token;
      healthState.googleApi.tokenExpiresAt = Date.now() + (tok.expires_in || 3600) * 1000;
      healthState.googleApi.lastSyncIso = new Date().toISOString();
      saveHealthState();
      return { ok: true, message: 'Connected to Google Health!' };
    } catch (e) {
      return { ok: false, message: 'Network error contacting Google OAuth endpoint.' };
    }
  }

  /* ==================== LOCAL AUTO-SYNC INBOX SCANNER ==================== */

  async function scanLocalHealthInbox(logAdder) {
    const res = await fetch('/api/health-inbox');
    if (!res.ok) throw new Error('Local StillForm server is required to scan health-inbox/.');
    const payload = await res.json();
    const files = payload.files || [];
    if (!files.length) {
      return { filesCount: 0, addedMetrics: 0, addedWorkouts: 0, skippedDupes: 0 };
    }
    let totalM = 0;
    let totalW = 0;
    let totalS = 0;
    files.forEach((f) => {
      const parsed = parseHealthContent(f.name, f.content);
      const r = applyImportedBundle(parsed, logAdder);
      totalM += r.addedMetrics;
      totalW += r.addedWorkouts;
      totalS += r.skippedDupes;
    });
    return { filesCount: files.length, addedMetrics: totalM, addedWorkouts: totalW, skippedDupes: totalS };
  }

  /* ==================== OPTIONAL PREVIEW SAMPLE DATA ==================== */

  function loadSampleFitbitPreview(logAdder) {
    const sample = {
      metrics: [
        { date: isoDateOffset(0), steps: 8640, restingHr: 60, hrv: 48, sleepHrs: 7.6, activeZoneMins: 38, readiness: 84, source: 'Sample Fitbit Preview' },
        { date: isoDateOffset(1), steps: 7420, restingHr: 61, hrv: 45, sleepHrs: 7.2, activeZoneMins: 32, readiness: 79, source: 'Sample Fitbit Preview' },
        { date: isoDateOffset(2), steps: 9310, restingHr: 59, hrv: 51, sleepHrs: 7.9, activeZoneMins: 46, readiness: 88, source: 'Sample Fitbit Preview' },
        { date: isoDateOffset(3), steps: 6180, restingHr: 63, hrv: 41, sleepHrs: 6.4, activeZoneMins: 24, readiness: 66, source: 'Sample Fitbit Preview' },
        { date: isoDateOffset(4), steps: 8150, restingHr: 60, hrv: 47, sleepHrs: 7.4, activeZoneMins: 35, readiness: 81, source: 'Sample Fitbit Preview' }
      ],
      workouts: [
        {
          fingerprint: 'sample_fb_bike_1',
          date: isoDateOffset(1),
          type: 'bike',
          title: 'Bowflex Bike — Adaptive Ride (Fitbit HR)',
          duration: 22,
          bikeProgram: 'Adaptive Workout',
          bikeFrame: 'Lean Mode',
          bikeDistance: 5.9,
          bikeResistance: 38,
          bikeCadence: 80,
          bikeBurnRate: 9.4,
          bikeHr: 128,
          bikePace: 'Avg HR 128 bpm · Zone 2',
          notes: 'Preview Fitbit + Bowflex Bike workout sync (clear anytime when your band arrives).',
          source: 'Fitbit / Google Health'
        }
      ]
    };
    return applyImportedBundle(sample, logAdder);
  }

  function clearSamplePreview() {
    healthState.dailyMetrics = healthState.dailyMetrics.filter((m) => m.source !== 'Sample Fitbit Preview');
    delete healthState.importedFingerprints.sample_fb_bike_1;
    healthState.lastImportSummary = 'Cleared preview metrics — ready for your real Fitbit band.';
    saveHealthState();
  }

  /* ==================== EXPORT PUBLIC API ==================== */

  window.StillFormHealth = {
    getState: () => healthState,
    saveState: saveHealthState,
    upsertDailyMetric: (m) => { upsertDailyMetric(m); saveHealthState(); },
    parseHealthContent,
    applyImportedBundle,
    scanLocalHealthInbox,
    getLatestMetric,
    getRecoveryBaseline,
    getRecoveryGuidance,
    beginGoogleHealthOAuth,
    handleOAuthCallbackIfPresent,
    loadSampleFitbitPreview,
    clearSamplePreview,
    disconnectGoogleApi: () => {
      healthState.googleApi.connected = false;
      healthState.googleApi.accessToken = '';
      healthState.googleApi.tokenExpiresAt = 0;
      saveHealthState();
    }
  };
})();
