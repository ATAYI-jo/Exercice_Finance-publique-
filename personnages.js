const AVD={consumer:{skin:'#f3c9a5',hair:'#3a2a26',top:'#2c5a9e'},producer:{skin:'#c98f63',hair:'#2a2019',top:'#e8dec4'},state:{skin:'#ecbc94',hair:'#1d2943',top:'#0e1b33'},prof:{skin:'#f3c9a5',hair:'#9aa0ad',top:'#b08a2e'}};
function avatar(k){
  const d=AVD[k],s=d.skin,h=d.hair,t=d.top,sl=`<path d="M90 114Q104 120 100 134" stroke="${t}" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="100" cy="137" r="5.5" fill="${s}"/>`;
  const back=k==='consumer'?`<path d="M31 58Q29 22 60 22Q91 22 89 58L91 88Q76 94 74 72L46 72Q44 94 29 88Z" fill="${h}"/>`:'';
  const body=`<path d="M22 160Q22 110 60 108Q98 110 98 160Z" fill="${t}"/>`+{
    consumer:`<path d="M50 108Q60 122 70 108Z" fill="${s}"/>`,
    producer:`<path d="M42 124H78L84 160H36Z" fill="#3e7f61"/><path d="M47 112L50 124M73 112L70 124" stroke="#3e7f61" stroke-width="4" stroke-linecap="round"/>`,
    state:`<path d="M47 108L60 128L73 108Z" fill="#fff"/><path d="M57 114H63L65 142L60 148L55 142Z" fill="#c9a23a"/>`,
    prof:`<path d="M47 108L60 126L73 108Z" fill="#fff"/><path d="M60 126V160" stroke="#8a6a14" stroke-width="2"/>`}[k];
  const hair={
    consumer:`<path d="M33 52Q36 20 62 22Q88 24 87 52Q74 34 56 38Q42 38 33 52Z" fill="${h}"/>`,
    producer:`<rect x="33" y="48" width="5" height="12" rx="2" fill="${h}"/><rect x="82" y="48" width="5" height="12" rx="2" fill="${h}"/><path d="M32 42Q34 16 60 16Q86 16 88 42Z" fill="#3e7f61"/><path d="M56 37H98Q100 43 94 43H56Z" fill="#2f6a50"/>`,
    state:`<path d="M33 54Q33 22 62 22Q88 22 87 52Q72 38 48 42Q38 44 33 54Z" fill="${h}"/>`,
    prof:`<path d="M33 54Q33 22 62 22Q88 22 87 52Q72 38 48 42Q38 44 33 54Z" fill="${h}"/><g fill="none" stroke="#2a2f3d" stroke-width="2.2"><circle cx="49" cy="57" r="8.5"/><circle cx="71" cy="57" r="8.5"/><path d="M57.5 57H62.5"/></g>`}[k];
  const acc={
    consumer:sl+`<path d="M93 139Q100 121 107 139" stroke="#7a5f14" stroke-width="2.6" fill="none"/><rect x="88" y="139" width="24" height="21" rx="3" fill="#e2b94a"/><text x="100" y="155" text-anchor="middle" font-size="13" font-weight="700" fill="#7a5f14">€</text>`,
    producer:sl+`<rect x="84" y="141" width="32" height="19" rx="3" fill="#c98b4a"/><path d="M84 148H116M84 154H116" stroke="#a86f35"/><circle cx="92" cy="139" r="5" fill="#d65a3a"/><circle cx="102" cy="137" r="5.5" fill="#e8933a"/><circle cx="111" cy="140" r="4.5" fill="#d65a3a"/>`,
    state:sl+`<path d="M88 140Q84 154 92 160H110Q118 154 112 140Q100 134 88 140Z" fill="#d8b552"/><path d="M92 140L90 133H110L108 140Z" fill="#b08a2e"/><text x="100" y="155" text-anchor="middle" font-size="13" font-weight="700" fill="#7a5f14">€</text>`,
    prof:sl+`<rect x="86" y="139" width="26" height="20" rx="2" fill="#a4543f"/><rect x="86" y="139" width="5" height="20" fill="#7d3a29"/><path d="M96 147H108M96 152H105" stroke="#f6efd9" stroke-width="2"/>`}[k];
  return `<svg viewBox="0 0 120 160" aria-hidden="true">${back}<rect x="52" y="82" width="16" height="30" fill="${s}"/>${body}<circle cx="33" cy="58" r="5" fill="${s}"/><circle cx="87" cy="58" r="5" fill="${s}"/><circle cx="60" cy="56" r="27" fill="${s}"/><circle cx="44" cy="65" r="4.5" fill="#f08a7a" opacity=".35"/><circle cx="76" cy="65" r="4.5" fill="#f08a7a" opacity=".35"/><ellipse class="eye" cx="49" cy="57" rx="3" ry="3.6" fill="#1b2438"/><ellipse class="eye" cx="71" cy="57" rx="3" ry="3.6" fill="#1b2438"/><path class="br bl" d="M43 48Q49 44 55 48" stroke="#1b2438" stroke-width="2.4" fill="none" stroke-linecap="round"/><path class="br brr" d="M65 48Q71 44 77 48" stroke="#1b2438" stroke-width="2.4" fill="none" stroke-linecap="round"/><path class="mh" d="M50 67Q60 79 70 67Z" fill="#fff" stroke="#1b2438" stroke-width="2" stroke-linejoin="round"/><path class="mn" d="M52 71H68" stroke="#1b2438" stroke-width="2.4" fill="none" stroke-linecap="round"/><path class="ms" d="M51 74Q60 65 69 74" stroke="#1b2438" stroke-width="2.4" fill="none" stroke-linecap="round"/>${hair}<path class="sweat" d="M91 36Q97 46 91 50Q85 46 91 36Z" fill="#8cc7ee"/>${acc}</svg>`;
}
