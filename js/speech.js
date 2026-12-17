// Đọc to: ưu tiên giọng cô đã ghi âm, nếu chưa có thì dùng giọng tiếng Việt của máy.
import { getSettings, getAudio, hasAudio, cardById } from './store.js';

const synth = window.speechSynthesis;
let currentAudio = null;

export function viVoices() {
  if (!synth) return [];
  return synth.getVoices().filter((v) => /^vi/i.test(v.lang));
}
// Danh sách giọng nạp chậm trên một số máy
export function onVoicesReady(cb) {
  if (!synth) return cb();
  if (synth.getVoices().length) cb();
  synth.addEventListener?.('voiceschanged', cb, { once: true });
}

export function stop() {
  synth?.cancel();
  if (currentAudio) { currentAudio.pause(); currentAudio = null; }
}

export function speakText(text) {
  const s = getSettings();
  if (!s.speak || !synth || !text) return Promise.resolve();
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'vi-VN';
    u.rate = s.rate;
    const v = viVoices().find((x) => x.voiceURI === s.voiceURI) || viVoices()[0];
    if (v) u.voice = v;
    u.onend = u.onerror = () => resolve();
    synth.speak(u);
    // Phòng trường hợp trình duyệt không báo kết thúc
    setTimeout(resolve, 1500 + text.length * 180);
  });
}

async function playRecording(id) {
  const blob = await getAudio(id);
  if (!blob) return false;
  const url = URL.createObjectURL(blob);
  const a = new Audio(url);
  currentAudio = a;
  await new Promise((resolve) => {
    a.onended = a.onerror = resolve;
    a.play().catch(resolve);
  });
  URL.revokeObjectURL(url);
  return true;
}

// Đọc một thẻ
export async function speakCard(id) {
  const s = getSettings();
  if (!s.speak) return;
  stop();
  if (s.preferRecording && hasAudio(id) && (await playRecording(id))) return;
  const c = cardById(id);
  if (c) await speakText(c.label);
}

// Đọc cả câu, gọi onWord(i) trước mỗi từ để tô sáng thẻ đang đọc
export async function speakSequence(ids, onWord = () => {}) {
  const s = getSettings();
  stop();
  if (!s.speak) return;
  const useRec = s.preferRecording && ids.some((id) => hasAudio(id));
  if (!useRec) {
    // Đọc liền cả câu cho tự nhiên, tô sáng lần lượt theo thời gian ước lượng
    const words = ids.map((id) => cardById(id)?.label || '');
    let i = 0;
    onWord(0);
    const timer = setInterval(() => { i++; if (i < ids.length) onWord(i); }, 650 / s.rate);
    await speakText(words.join(' '));
    clearInterval(timer);
    onWord(-1);
    return;
  }
  for (let i = 0; i < ids.length; i++) {
    onWord(i);
    if (!(hasAudio(ids[i]) && (await playRecording(ids[i])))) await speakText(cardById(ids[i])?.label);
  }
  onWord(-1);
}
