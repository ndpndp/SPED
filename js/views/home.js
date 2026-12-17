import { h } from '../ui.js';

const TOOLS = [
  { href: '#/choice', icon: '👆', name: 'Bảng lựa chọn', desc: 'Cháu chỉ vào thứ mình muốn trong 2–6 hình.' },
  { href: '#/first-then', icon: '1️⃣', name: 'Đầu tiên – Sau đó', desc: 'Làm việc này trước, rồi được việc cháu thích.' },
  { href: '#/schedule', icon: '🗓️', name: 'Thời gian biểu', desc: 'Các hoạt động trong ngày, xong thì đánh dấu.' },
  { href: '#/sentence', icon: '🙋', name: 'Thanh câu "Tôi muốn"', desc: 'Ghép thẻ thành câu và đọc to (PECS giai đoạn IV).' },
  { href: '#/ald', icon: '🗣️', name: 'Bảng từ giao tiếp', desc: 'Các từ chính: muốn, nữa, giúp, không, xong…' },
];
const TEACHER = [
  { href: '#/library', icon: '🖼️', name: 'Thư viện thẻ', desc: 'Thêm ảnh chụp, đổi tên, ghi âm giọng cô.' },
  { href: '#/print', icon: '🖨️', name: 'In thẻ', desc: 'In thẻ 3–7 cm để ép nhựa, dán velcro.' },
  { href: '#/settings', icon: '⚙️', name: 'Cài đặt', desc: 'Giọng đọc, cỡ thẻ, sao lưu sang máy khác.' },
];

export function homeView(root) {
  const tile = (t) => h('a.tile', { href: t.href },
    h('span.tile-icon', t.icon),
    h('span.tile-text', h('strong', t.name), h('span', t.desc)));
  root.append(
    h('p.lead', 'Chọn công cụ, cô chuẩn bị thẻ rồi bấm ', h('b', '“Cho cháu dùng”'), '.'),
    h('div.tiles', TOOLS.map(tile)),
    h('h2.section', 'Dành cho cô'),
    h('div.tiles.small', TEACHER.map(tile)),
    h('p.foot', 'Dựa theo sổ tay “AAC cho lớp học” (nhóm PAAC, 2014). Dữ liệu chỉ lưu trên máy này.'),
    h('p.foot.credit', 'Hình: Sergio Palao, ', h('a', { href: 'https://arasaac.org', target: '_blank', rel: 'noopener' }, 'ARASAAC'),
      ' (Chính phủ Aragón), giấy phép ', h('a', { href: 'https://creativecommons.org/licenses/by-nc-sa/4.0/deed.vi', target: '_blank', rel: 'noopener' }, 'CC BY-NC-SA'), '.'),
  );
}
