import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import bodyParser from 'body-parser';

const app = express();
app.use(bodyParser.json({ limit: '1mb' }));

const ROOT_LAST_SESSION = path.join(process.cwd(), 'last_session.json');
const ROOT_SESSIONS = path.join(process.cwd(), 'sessions.json');
const API_KEY = process.env.SESSION_API_KEY || 'dev-key';

function requireAuth(req: express.Request, res: express.Response, next: express.NextFunction) {
  const token = (req.headers['x-api-key'] as string) || '';
  if (!token || token !== API_KEY) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  return next();
}

app.get('/', (req, res) => res.send('Vpulz is alive'));

app.get('/api/card-sandbox', (req, res) =>
  res.send('<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'100\' height=\'100\'><rect width=\'100\' height=\'100\' fill=\'blue\'/></svg>')
);

app.get('/api/card/:workout_id', async (req, res) => {
  try {
    const workout_id = req.params.workout_id;

    // If Supabase is not configured, return a mocked card so the route still works
    if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_KEY) {
      const { renderSatoriCard } = await import('./VpulzCard.js');
      const mockInsights = {
        dateISO: new Date().toISOString(),
        durationMinutes: 45,
        totalVolumeKg: 9800,
        prsCount: 1,
        intensityScore: 78,
        volumeByExercise: [
          { name: 'Bench Press', volumeKg: 3200 },
          { name: 'Incline DB Press', volumeKg: 2400 },
          { name: 'Overhead Press', volumeKg: 1600 },
          { name: 'Dips', volumeKg: 900 },
        ],
        total_volume_kg: 9800,
        muscle_intensity_map: { chest: 1, back: 0.6, legs: 0.4, arms: 0.3, shoulders: 0.2, core: 0.1 },
        benchmark_match: { label: `Mock ${workout_id}`, weight_kg: 9000, rarity_tier: 'bronze' },
      };

      const svg = await renderSatoriCard(mockInsights);
      res.setHeader('Content-Type', 'image/svg+xml');
      res.send(svg);
      return;
    }

    const { getWorkoutInsights } = await import('./getWorkoutInsights.js');
    const { renderSatoriCard } = await import('./VpulzCard.js');
    const insights = await getWorkoutInsights(workout_id);
    const svg = await renderSatoriCard(insights);
    res.setHeader('Content-Type', 'image/svg+xml');
    res.send(svg);
  } catch (err) {
    console.error('Error generating card for workout_id=', req.params.workout_id, err);
    res.status(500).json({ error: (err as Error).message || String(err) });
  }
});

app.get('/last_session.json', async (req, res) => {
  try {
    const raw = await fs.readFile(ROOT_LAST_SESSION, 'utf8');
    res.setHeader('Content-Type', 'application/json');
    res.send(raw);
  } catch (err) {
    res.status(404).json({ error: 'No last_session.json available' });
  }
});

app.post('/save_session', async (req, res) => {
  const token = (req.headers['x-api-key'] as string) || '';
  if (!token || token !== API_KEY) return res.status(401).json({ error: 'Unauthorized' });
  try {
    const body = req.body;
    if (!body || !body.userId) {
      return res.status(400).json({ error: 'userId required' });
    }
    await fs.writeFile(ROOT_LAST_SESSION, JSON.stringify(body, null, 2), 'utf8');
    res.json({ ok: true });
  } catch (err) {
    console.error('Failed to save session', err);
    res.status(500).json({ error: (err as Error).message || String(err) });
  }
});

app.get('/sessions', requireAuth, async (req, res) => {
  try {
    const raw = await fs.readFile(ROOT_SESSIONS, 'utf8');
    const arr = JSON.parse(raw);
    const list = Array.isArray(arr) ? arr : [];
    const userId = (req.query.userId as string) || '';
    const filtered = userId ? list.filter((s: any) => s?.userId === userId) : list;
    res.json(filtered);
  } catch {
    res.json([]);
  }
});

app.post('/sessions', requireAuth, async (req, res) => {
  try {
    const body = req.body;
    if (!body || !body.userId) {
      return res.status(400).json({ error: 'userId required' });
    }
    let arr: any[] = [];
    try {
      const raw = await fs.readFile(ROOT_SESSIONS, 'utf8');
      const parsed = JSON.parse(raw);
      arr = Array.isArray(parsed) ? parsed : [];
    } catch {
      arr = [];
    }
    arr.unshift(body);
    arr = arr.slice(0, 200);
    await fs.writeFile(ROOT_SESSIONS, JSON.stringify(arr, null, 2), 'utf8');
    res.json({ ok: true, count: arr.length });
  } catch (err) {
    console.error('Failed to append session', err);
    res.status(500).json({ error: (err as Error).message || String(err) });
  }
});

app.listen(3000, () => {
  console.log('Server listening at http://localhost:3000');
});
