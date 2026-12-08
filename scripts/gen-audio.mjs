// Hoppily: İngiliz aksanlı ses dosyalarını üretir.
// Kullanım (Node 18+):
//   Deneme sesleri:  AZURE_SPEECH_KEY=... AZURE_REGION=westeurope node scripts/gen-audio.mjs --sample
//   Tüm sesler:      AZURE_SPEECH_KEY=... AZURE_REGION=westeurope VOICE=en-GB-SoniaNeural node scripts/gen-audio.mjs
//   ElevenLabs ile:  ELEVENLABS_API_KEY=... VOICE=<voice_id> node scripts/gen-audio.mjs
// Çıktı: audio/<kelime>.mp3 ve audio/manifest.json. Var olan dosyaları atlar (--force ile yeniden üretir).
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = new Set(process.argv.slice(2));
const slug = t => t.toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const xml = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const sleep = ms => new Promise(r => setTimeout(r, ms));

const AZ_KEY = process.env.AZURE_SPEECH_KEY, AZ_REGION = process.env.AZURE_REGION;
const EL_KEY = process.env.ELEVENLABS_API_KEY;
const RATE = process.env.RATE || '-12%';
if (!AZ_KEY && !EL_KEY) { console.error('AZURE_SPEECH_KEY + AZURE_REGION ya da ELEVENLABS_API_KEY gerekli.'); process.exit(1); }

async function azure(text, voice) {
  const ssml = `<speak version="1.0" xml:lang="en-GB" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts"><voice name="${voice}"><mstts:express-as style="cheerful"><prosody rate="${RATE}" pitch="+4%">${xml(text)}</prosody></mstts:express-as></voice></speak>`;
  const r = await fetch(`https://${AZ_REGION}.tts.speech.microsoft.com/cognitiveservices/v1`, {
    method: 'POST',
    headers: { 'Ocp-Apim-Subscription-Key': AZ_KEY, 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': 'audio-24khz-96kbitrate-mono-mp3', 'User-Agent': 'hoppily-audio' },
    body: ssml
  });
  if (!r.ok) throw new Error(`Azure ${r.status}: ${await r.text()}`);
  return Buffer.from(await r.arrayBuffer());
}
async function eleven(text, voice) {
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: { 'xi-api-key': EL_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, model_id: process.env.EL_MODEL || 'eleven_multilingual_v2', voice_settings: { stability: 0.55, similarity_boost: 0.75, style: 0.35, speed: 0.9 } })
  });
  if (!r.ok) throw new Error(`ElevenLabs ${r.status}: ${await r.text()}`);
  return Buffer.from(await r.arrayBuffer());
}
const tts = (t, v) => EL_KEY ? eleven(t, v) : azure(t, v);

async function withRetry(fn) {
  for (let i = 0; ; i++) {
    try { return await fn(); } catch (e) { if (i >= 3) throw e; await sleep(1500 * (i + 1)); }
  }
}

if (args.has('--sample')) {
  const voices = EL_KEY ? (process.env.VOICES || process.env.VOICE || '').split(',').filter(Boolean)
    : (process.env.VOICES || 'en-GB-SoniaNeural,en-GB-LibbyNeural,en-GB-MaisieNeural,en-GB-RyanNeural').split(',');
  if (!voices.length) { console.error('ElevenLabs için VOICES=<id1>,<id2> verin.'); process.exit(1); }
  const text = "Hello! Red, blue, yellow! Where is blue? Tap blue! Yes! Great job!";
  await fs.mkdir(path.join(root, 'audio-samples'), { recursive: true });
  for (const v of voices) {
    const f = path.join(root, 'audio-samples', `${v}.mp3`);
    await fs.writeFile(f, await withRetry(() => tts(text, v)));
    console.log('örnek:', f);
  }
  process.exit(0);
}

const voice = process.env.VOICE || (EL_KEY ? '' : 'en-GB-SoniaNeural');
if (!voice) { console.error('VOICE gerekli.'); process.exit(1); }
const phrases = JSON.parse(await fs.readFile(path.join(root, 'scripts/phrases.json'), 'utf8'));
await fs.mkdir(path.join(root, 'audio'), { recursive: true });
const done = [];
let n = 0;
for (const t of phrases) {
  const k = slug(t), f = path.join(root, 'audio', `${k}.mp3`);
  let exists = false;
  try { await fs.access(f); exists = true; } catch {}
  if (!exists || args.has('--force')) {
    await fs.writeFile(f, await withRetry(() => tts(t, voice)));
    n++;
    if (n % 20 === 0) console.log(`${n} dosya üretildi…`);
    await sleep(EL_KEY ? 350 : 120);
  }
  done.push(k);
}
await fs.writeFile(path.join(root, 'audio/manifest.json'), JSON.stringify([...new Set(done)].sort(), null, 0));
console.log(`Bitti: ${done.length} cümle, ${n} yeni dosya. Ses: ${voice}`);
