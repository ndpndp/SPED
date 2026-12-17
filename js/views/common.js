import { h, cardEl, pickCards } from '../ui.js';

// Danh sách thẻ đã chọn: đổi thứ tự bằng nút ◀ ▶, bỏ bằng ✕, thêm bằng "＋"
export function cardListEditor({ ids, onChange, max = 99, title = 'Chọn thẻ', extra }) {
  const wrap = h('div.editor');
  function draw() {
    wrap.replaceChildren(
      h('div.grid.edit-grid',
        ids.map((id, i) => h('div.edit-item',
          cardEl(id, { tag: 'div.card', badge: extra?.(id, i) }),
          h('div.edit-actions',
            h('button.icon-btn', { type: 'button', 'aria-label': 'Lên trước', disabled: i === 0, onclick: () => move(i, -1) }, '◀'),
            h('button.icon-btn.danger', { type: 'button', 'aria-label': 'Bỏ thẻ', onclick: () => { ids.splice(i, 1); changed(); } }, '✕'),
            h('button.icon-btn', { type: 'button', 'aria-label': 'Ra sau', disabled: i === ids.length - 1, onclick: () => move(i, 1) }, '▶'),
          ))),
        ids.length < max && h('button.card.add-card', {
          type: 'button',
          onclick: async () => {
            const r = await pickCards({ selected: ids, max, title });
            if (r) { ids.splice(0, ids.length, ...r); changed(); }
          },
        }, h('span.plus', '＋'), h('span.label', 'Chọn thẻ')),
      ),
    );
  }
  function move(i, d) { [ids[i], ids[i + d]] = [ids[i + d], ids[i]]; changed(); }
  function changed() { onChange(ids); draw(); }
  draw();
  return wrap;
}

export function tipBox(title, lines) {
  return h('details.tips', { open: true },
    h('summary', '💡 ', title === 'Mẹo từ sổ tay' ? 'Cách dùng (theo sổ tay)' : title),
    h('ul', lines.map((l) => h('li', l))));
}

export function playBar(href, disabled) {
  return h('div.play-bar',
    h('a.btn.primary.big', { href, class: disabled ? 'disabled' : null, 'aria-disabled': disabled ? 'true' : null }, '▶ Cho cháu dùng'));
}

export function toggle(label, checked, onchange, hint) {
  return h('label.toggle',
    h('input', { type: 'checkbox', checked, onchange: (e) => onchange(e.target.checked) }),
    h('span.toggle-ui'),
    h('span.toggle-text', label, hint && h('small', hint)));
}

export const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
