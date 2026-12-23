/* Sahtekâr — şüpheli çizimleri.
 * Her oyuncu 20 çizimden birini alır. masked verilirse aynı kişi maskeli çizilir.
 * tall: ana sayfadaki teşhis duvarı için gövdesi uzun çizim. */
'use strict';
const suspect = (() => {
  const SKIN = ['#f0c7a2', '#d99f73', '#a86f47', '#f6d7bb', '#c58a5e', '#7b4b2e'];
  const COAT = ['#d65348', '#3f7fbf', '#e0a13c', '#5b9b6b', '#8a63b8', '#d0779c', '#5d7a88', '#c96b3a'];
  const HAIR = ['#2b2118', '#6b3f22', '#c98a3a', '#171717', '#8a8f98', '#a63d2b', '#4a2f57'];
  // 0 yok, 1 gözlük, 2 bıyık, 3 sakal, 4 küpe, 5 çil
  const EXTRA = [0, 4, 2, 1, 1, 3, 2, 5, 0, 1, 3, 1, 0, 0, 4, 0, 3, 1, 1, 2];
  const INK = '#15211f';
  const cap = c => '<path d="M28 56C25 31 38 24 51 24s25 8 21 32c-4-10-9-14-21-14S32 45 28 56z" fill="' + c + '"/>';
  // [arkada kalan saç, önde kalan saç/şapka]
  const STYLE = [
    c => ['', cap(c)],
    c => ['<rect x="22" y="27" width="56" height="64" rx="25" fill="' + c + '"/>', '<path d="M29 54c0-18 9-25 21-25s21 7 21 25c-9-3-15-8-19-14-5 8-13 12-23 14z" fill="' + c + '"/>'],
    c => ['', '<path d="M31 40c0-16 5-24 12-24 3 0 5 2 7 2s4-2 7-2c7 0 12 8 12 24z" fill="#6d5a45"/><path d="M31 34h38v7H31z" fill="' + INK + '"/><ellipse cx="50" cy="41" rx="33" ry="5.5" fill="#6d5a45"/>'],
    c => ['', '<g fill="' + c + '"><circle cx="31" cy="42" r="9"/><circle cx="37" cy="31" r="10"/><circle cx="50" cy="27" r="11"/><circle cx="63" cy="31" r="10"/><circle cx="69" cy="42" r="9"/></g>'],
    c => ['<circle cx="50" cy="19" r="10" fill="' + c + '"/>', cap(c)],
    c => ['', '<path d="M28 44c0-17 9-25 22-25s22 8 22 25z" fill="#b8463c"/><rect x="26" y="38" width="48" height="10" rx="5" fill="#8f332b"/>'],
    c => ['', '<path d="M30 58c-3-3-3-9-1-13 1 5 2 8 1 13zM70 58c3-3 3-9 1-13-1 5-2 8-1 13z" fill="' + c + '"/>'],
    c => ['<path d="M66 32c18-2 22 16 17 40-2 8-8 9-9 2-1-14 2-24-10-30z" fill="' + c + '"/>', cap(c)],
    (c, k) => ['<path d="M20 112c-2-24 2-40 4-54 2-24 12-34 26-34s24 10 26 34c2 14 6 30 4 54z" fill="' + k + '"/>', '<path fill-rule="evenodd" d="M50 24c-17 0-26 12-26 33 0 20 10 31 26 31s26-11 26-31c0-21-9-33-26-33zm0 14c12 0 18 7 18 19s-7 22-18 22-18-10-18-22 6-19 18-19z" fill="' + k + '"/>'],
    c => ['', '<path d="M29 55c-5-23 8-32 23-31 13 0 22 9 19 31-2-7-4-10-7-13-12 2-22 0-27-5-2 6-6 10-8 18z" fill="' + c + '"/>']
  ];
  const MOUTH = ['M43 71h14', 'M43 70q7 5 14-1', 'M44 72q6-4 12 0', 'M44 70q6 4 12 0'];
  return (n, masked, tall) => {
    const i = ((n % 20) + 20) % 20, two = i > 9 ? 1 : 0;
    const skin = SKIN[(i * 5 + two * 2) % 6], coat = COAT[(i * 3 + two) % 8], hair = HAIR[(i * 2 + two * 3) % 7], ex = EXTRA[i];
    const [back, front] = STYLE[i % 10](hair, COAT[(i + 4) % 8]);
    let s = '<svg viewBox="0 0 100 ' + (tall ? 200 : 112) + '" aria-hidden="true" focusable="false">' + back +
      (tall ? '<path d="M9 111h82v89H9z" fill="' + coat + '"/><path d="M50 111h41v89H50z" fill="#000" opacity=".13"/><path d="M25 118v82M75 118v82" stroke="#000" stroke-width="2.5" opacity=".28"/>' : '') +
      '<rect x="42" y="72" width="16" height="20" fill="' + skin + '"/><path d="M42 78c5 5 11 5 16 0v8H42z" fill="#000" opacity=".18"/>' +
      '<path d="M9 112c0-18 14-25 32-27l9 8 9-8c18 2 32 9 32 27z" fill="' + coat + '"/><path d="M50 93l9-8c18 2 32 9 32 27H50z" fill="#000" opacity=".13"/>' +
      '<g fill="' + skin + '"><circle cx="30" cy="59" r="5"/><circle cx="70" cy="59" r="5"/><path d="M30 54c0-14 8-21 20-21s20 7 20 21v6c0 13-9 21-20 21s-20-8-20-21z"/></g>' +
      '<path d="M50 33c12 0 20 7 20 21v6c0 13-9 21-20 21 7-6 9-13 9-22 0-11-3-20-9-26z" fill="#000" opacity=".1"/>';
    if (ex === 3) s += '<path d="M30 60c0 15 9 24 20 24s20-9 20-24c-4 5-9 5-13 4H43c-4 1-9 1-13-4z" fill="' + hair + '"/>';
    s += '<g fill="' + INK + '"><circle cx="42" cy="57" r="2.7"/><circle cx="58" cy="57" r="2.7"/></g>' +
      '<path d="' + MOUTH[i % 4] + '" stroke="' + (ex === 3 ? '#f3e2d3' : INK) + '" stroke-width="2.2" stroke-linecap="round" fill="none"/>';
    if (ex === 2) s += '<path d="M37 68c3-5 9-6 13-3 4-3 10-2 13 3-5 1-9 1-13-1-4 2-8 2-13 1z" fill="' + hair + '"/>';
    if (ex === 5) s += '<g fill="#8a4a2a" opacity=".6"><circle cx="37" cy="64" r="1"/><circle cx="40" cy="66" r="1"/><circle cx="60" cy="66" r="1"/><circle cx="63" cy="64" r="1"/></g>';
    s += front;
    if (ex === 4) s += '<circle cx="30" cy="67" r="2.6" fill="#ffd166"/><circle cx="70" cy="67" r="2.6" fill="#ffd166"/>';
    if (masked) s += '<g class="mask"><path d="M22 55c1-7 10-10 18-9 4 0 7 2 10 2s6-2 10-2c8-1 17 2 18 9 1 9-7 16-17 15-5-1-8-6-11-6s-6 5-11 6c-10 1-18-6-17-15z" fill="' + INK + '"/><ellipse cx="40" cy="57" rx="6.5" ry="4.5" fill="#fff"/><ellipse cx="60" cy="57" rx="6.5" ry="4.5" fill="#fff"/><circle cx="42" cy="57.5" r="2.4" fill="' + INK + '"/><circle cx="62" cy="57.5" r="2.4" fill="' + INK + '"/></g>';
    else if (ex === 1) s += '<g fill="rgba(255,255,255,.35)" stroke="' + INK + '" stroke-width="2"><circle cx="41" cy="57" r="7"/><circle cx="59" cy="57" r="7"/><path d="M48 57h4" fill="none"/></g>';
    return s + '</svg>';
  };
})();
