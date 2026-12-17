// Thanh câu "Tôi muốn" (PECS giai đoạn IV) và Bảng từ giao tiếp (ALD) dùng chung giao diện.
import { h, cardEl, enterChildMode } from '../ui.js';
import { getTool, setTool } from '../store.js';
import { speakCard, speakSequence } from '../speech.js';
import { cardListEditor, tipBox, playBar, toggle } from './common.js';

const STARTERS = ['toi-muon', 'toi-co', 'toi-thay'];
const MAX_STRIP = 8;

export function talkSetup(root, mode) {
  const st = getTool(mode);
  const save = () => setTool(mode, st);
  const isSentence = mode === 'sentence';

  root.append(...[
    h('p.lead', isSentence
      ? 'Cháu chạm thẻ để ghép thành câu, rồi chạm “Đọc” để app đọc to cả câu.'
      : 'Bảng gồm những từ dùng được trong nhiều tình huống. Cháu (hoặc cô) chạm vào từ để nói.'),
    isSentence && h('div.options',
      h('h2.section', 'Thẻ mở đầu câu'),
      h('div.grid.mini-grid', STARTERS.map((id) => cardEl(id, {
        class: st.starters.includes(id) ? 'picked' : 'off',
        badge: st.starters.includes(id) ? h('span.badge', '✓') : null,
        onclick: (e) => {
          st.starters = st.starters.includes(id) ? st.starters.filter((x) => x !== id) : [...st.starters, id];
          save(); root.replaceChildren(); talkSetup(root, mode);
        },
      }))),
      toggle('Tự đặt sẵn thẻ mở đầu', st.autoStarter, (v) => { st.autoStarter = v; save(); },
        'Bật khi cháu mới học. Tắt khi cháu đã tự đặt “Tôi muốn” vào thanh câu.'),
    ),
    h('h2.section', isSentence ? 'Thẻ để ghép câu' : 'Các từ trên bảng'),
    cardListEditor({ ids: st.ids, max: isSentence ? 24 : 30, title: 'Chọn thẻ', onChange: save }),
    tipBox('Mẹo từ sổ tay', isSentence ? [
      'Không gợi ý bằng lời (không hỏi “Con muốn gì?”).',
      'Bắt đầu với 2–3 thẻ đồ vật cháu thích.',
      'Khi cháu đưa/đọc câu, cô chỉ vào từng thẻ và nói mẫu “Tôi muốn…”, rồi đưa đồ cho cháu ngay.',
      'Mở rộng dần: nhiều đồ vật (“và”), màu sắc, số lượng, rồi “Tôi có…”, “Tôi thấy…”.',
      'Giai đoạn I–II (trao thẻ cho người) nên tập bằng thẻ giấy thật – có thể in ở mục “In thẻ”.',
    ] : [
      'Bảng phải luôn trong tầm mắt cháu trong suốt hoạt động.',
      'Cô làm mẫu: chỉ vào bảng và nói từ muốn cháu học (ví dụ “nữa”).',
      'Bình luận việc cháu đang làm thay vì hỏi nhiều.',
      'Cháu chưa tự chỉ được: cầm tay cháu chỉ vào hình, rồi đáp ứng ngay.',
      'Bắt đầu với 4 từ, tăng dần.',
    ]),
    playBar(`#/${mode}/play`),
  ].filter(Boolean));
}

export function talkPlay(root, mode) {
  const st = getTool(mode);
  const isSentence = mode === 'sentence';
  const exit = enterChildMode(`#/${mode}`);
  let strip = [];

  const stripEl = h('div.strip-cards');
  const stripBar = h('div.strip',
    stripEl,
    h('div.strip-actions',
      h('button.btn.primary.speak-btn', { type: 'button', onclick: read, 'aria-label': 'Đọc câu' }, '🔊 Đọc'),
      h('button.icon-btn.big', { type: 'button', 'aria-label': 'Xoá thẻ cuối', onclick: () => { strip.pop(); drawStrip(); } }, '⌫'),
      h('button.icon-btn.big', { type: 'button', 'aria-label': 'Xoá hết', onclick: () => { strip = []; drawStrip(); } }, '✕'),
    ));

  function drawStrip() {
    stripEl.replaceChildren(...strip.map((id) => cardEl(id, { tag: 'div.card', class: 'small' })));
    if (!strip.length) stripEl.append(h('span.strip-hint', isSentence ? 'Chạm thẻ để ghép câu' : 'Chạm từ để nói'));
    stripEl.scrollLeft = stripEl.scrollWidth;
  }
  function read() {
    if (!strip.length) return;
    const els = [...stripEl.children];
    speakSequence(strip, (i) => els.forEach((e, j) => e.classList.toggle('reading', j === i)));
  }
  function add(id) {
    if (strip.length >= MAX_STRIP) return;
    if (isSentence && STARTERS.includes(id)) {
      strip = [id, ...strip.filter((x) => !STARTERS.includes(x))];
    } else {
      if (isSentence && st.autoStarter && !strip.length && st.starters.length) strip.push(st.starters[0]);
      strip.push(id);
    }
    speakCard(id);
    drawStrip();
  }

  const grid = h('div.grid.talk-grid', { 'data-mode': mode },
    isSentence && st.starters.map((id) => cardEl(id, { class: 'starter', onclick: () => add(id) })),
    st.ids.map((id) => cardEl(id, { onclick: () => add(id) })));

  drawStrip();
  root.append(exit, stripBar, grid);
}
