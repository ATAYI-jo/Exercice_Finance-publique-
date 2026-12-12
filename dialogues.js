(() => {
  const roles = { consumer:'La consommatrice', producer:'Le producteur', state:'Les pouvoirs publics', prof:'Le professeur' };
  const clean = text => text.replace(/\s+/g,' ').trim();
  let active;
  function stop() {
    if (!active) return;
    const {audio, finish} = active;
    active = null;
    audio.onended = audio.onerror = null;
    audio.pause();
    finish();
  }
  function listen(button, clips, present, container) {
    const stopping = active?.button === button;
    stop();
    if (stopping) return;
    const original = button.textContent;
    const audio = new Audio();
    const session = {button, audio, finish() {
      button.textContent = original;
      container.classList.remove('speaking');
    }};
    active = session;
    button.textContent = 'Arrêter la lecture';
    container.classList.add('speaking');
    let step = 0;
    function failure() {
      if (active !== session) return;
      stop();
      button.textContent = 'Réessayer la lecture';
    }
    function play() {
      if (active !== session) return;
      if (step === clips.length) { stop(); return; }
      const clip = clips[step++];
      present(clip);
      audio.src = 'cours/audio/'+clip.file+'.mp3?voix=fr2';
      audio.play().catch(failure);
    }
    audio.onerror = failure;
    audio.onended = play;
    play();
  }
  window.addEventListener('pagehide',stop);
  document.addEventListener('toggle',event => {
    if (event.target.tagName === 'DETAILS' && !event.target.open && active && event.target.contains(active.button)) stop();
  },true);
  function paint(container, clip) {
    container.querySelector('.dialogue-actor').innerHTML = avatar(clip.role);
    container.querySelector('strong').textContent = roles[clip.role];
    container.querySelector('.dialogue-bubble p').textContent = clip.text;
  }
  const stage = '<div class="dialogue-stage"><div class="dialogue-actor" aria-hidden="true"></div><div class="dialogue-bubble" aria-live="polite"><strong></strong><p></p></div></div>';
  dialoguesDuCours.forEach((parts, chapter) => {
    const host = document.querySelector('#scene-'+(chapter+1)) || document.querySelector('#chapitre-'+(chapter+1));
    if (!host) return;
    const source = host.querySelector('.chapter-text') || host;
    const headings = [...source.querySelectorAll(':scope > h3, :scope > h4')];
    const panel = document.createElement('div');
    panel.className = 'chapter-dialogue';
    panel.id = 'dialogue-'+(chapter+1);
    panel.innerHTML = '<label>Explication par les personnages<select></select></label>'+stage+'<div class="dialogue-actions"><button type="button" class="back">Précédent</button><button type="button" class="forward"></button><button type="button" class="hear">Écouter le dialogue</button></div>';
    host.firstElementChild.after(panel);
    const select = panel.querySelector('select');
    const back = panel.querySelector('.back');
    const forward = panel.querySelector('.forward');
    const hear = panel.querySelector('.hear');
    let position = 0;
    const scenes = parts.map(([,speaker,question,answer],i) =>
      [[speaker,question,'q'],['prof',answer,'r']].map(([role,text,suffix],turn) =>
        ({role,text,file:[chapter+1,i+1,suffix].join('-'),position:i*2+turn})));
    function show(next) {
      position = Math.min(Math.max(0,next),parts.length*2-1);
      const index = Math.floor(position/2);
      select.selectedIndex = index;
      paint(panel,scenes[index][position%2]);
      back.disabled = position === 0;
      forward.textContent = position%2 === 0 ? 'Voir l’explication' : index < parts.length-1 ? 'Partie suivante' : 'Revoir le chapitre';
    }
    parts.forEach(([title],index) => {
      const option = document.createElement('option');
      option.textContent = (index+1)+'. '+clean(title);
      select.append(option);
      const heading = headings.find(h => !h.dataset.dialogue && clean(h.textContent)===clean(title));
      if (!heading) return;
      heading.dataset.dialogue = String(index+1);
      const inline = document.createElement('div');
      inline.className = 'inline-dialogue';
      inline.innerHTML = stage+'<div class="dialogue-actions"><button type="button" class="inline-listen">Écouter le dialogue</button><button type="button" class="inline-read">Lire la réponse</button></div>';
      const clips = scenes[index];
      const read = inline.querySelector('.inline-read');
      const audio = inline.querySelector('.inline-listen');
      let turn = 0;
      function display(clip) {
        turn = clip === clips[0] ? 0 : 1;
        paint(inline,clip);
        read.textContent = turn === 0 ? 'Lire la réponse' : 'Relire la question';
      }
      display(clips[0]);
      audio.onclick = () => listen(audio,clips,display,inline);
      read.onclick = () => {stop(); display(clips[1-turn]);};
      heading.after(inline);
    });
    select.onchange = () => {stop(); show(select.selectedIndex*2);};
    back.onclick = () => {stop(); show(position-1);};
    forward.onclick = () => {stop(); show(position === parts.length*2-1 ? 0 : position+1);};
    hear.onclick = () => listen(hear,scenes[Math.floor(position/2)],clip=>show(clip.position),panel);
    show(0);
  });
  const image = document.querySelector('img[src$="/image7.png"]');
  if (!image) return;
  const graph = document.createElement('span');
  graph.className = 'parking-overlay';
  image.before(graph);
  graph.append(image);
  graph.insertAdjacentHTML('beforeend','<svg aria-hidden="true" viewBox="0 0 1023 423"><path class="marker quantity" d="M588 286V55"/><path class="marker gross" d="M588 176H55"/><path class="marker net" d="M588 176V213H55"/><circle class="marker gross" cx="588" cy="176" r="10"/><circle class="marker net" cx="588" cy="213" r="10"/></svg>');
  const guide=document.createElement('div');
  guide.className='inline-dialogue parking-guide';
  guide.innerHTML=stage+'<div class="dialogue-actions"><button type="button" class="hear">Écouter le graphique</button><button type="button" class="step">Étape suivante</button></div>';
  graph.parentElement.after(guide);
  const captions=["Regarde la droite rouge. Combien de places peut-on louer ? Six. Suis cette droite vers le haut : la quantité reste la même.", "Là, où les deux droites se croisent, que paie le client ? Douze euros. Et le vendeur, combien garde-t-il ?", "Huit euros. Regarde : on descend de quatre euros, sans changer de quantité. Ces quatre euros vont à la ville. Pour six places, ça fait vingt-quatre euros."];
  const clips=captions.map((text,i)=>({text,role:'prof',file:'parking-'+(i+1),step:i}));
  let current=0;
  const hear=guide.querySelector('.hear'), next=guide.querySelector('.step');
  function mark(clip) {
    current=clip.step;
    graph.dataset.step=String(current);
    paint(guide,clip);
    next.textContent=current===2?'Revoir les étapes':'Étape suivante';
  }
  hear.onclick=()=>listen(hear,clips,mark,guide);
  next.onclick=()=>{stop();mark(clips[(current+1)%3]);};
  mark(clips[0]);
})();
