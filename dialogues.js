(() => {
  const roles = { consumer: 'La consommatrice', producer: 'Le producteur', state: 'Les pouvoirs publics', prof: 'Le professeur' };
  const clean = text => text.replace(/\s+/g,' ').trim();
  dialoguesDuCours.forEach((parts, chapter) => {
    const host = document.querySelector('#scene-'+(chapter+1)) || document.querySelector('#chapitre-'+(chapter+1));
    if (!host) return;
    const source = host.querySelector('.chapter-text') || host;
    const headings = [...source.querySelectorAll(':scope > h3, :scope > h4')];
    const panel = document.createElement('div');
    panel.className = 'chapter-dialogue';
    panel.id = 'dialogue-'+(chapter+1);
    panel.innerHTML = '<label>Explication par les personnages<select></select></label><div class="dialogue-stage"><div class="dialogue-actor" aria-hidden="true"></div><div class="dialogue-bubble" aria-live="polite"><strong></strong><p></p></div></div><div class="dialogue-actions"><button type="button" class="back">Précédent</button><button type="button" class="forward"></button></div>';
    host.firstElementChild.after(panel);
    const select = panel.querySelector('select');
    const actor = panel.querySelector('.dialogue-actor');
    const back = panel.querySelector('.back');
    const forward = panel.querySelector('.forward');
    let position = 0;
    function show(next) {
      position = Math.min(Math.max(0,next),parts.length*2-1);
      const index = Math.floor(position/2);
      const [,speaker,question,answer] = parts[index];
      const replying = position % 2 === 1;
      const role = replying ? 'prof' : speaker;
      select.selectedIndex = index;
      actor.innerHTML = avatar(role);
      panel.querySelector('strong').textContent = roles[role];
      panel.querySelector('.dialogue-bubble p').textContent = replying ? answer : question;
      back.disabled = position === 0;
      forward.textContent = !replying ? 'Voir l’explication' : index < parts.length-1 ? 'Partie suivante' : 'Revoir le chapitre';
    }
    parts.forEach(([title],index) => {
      const option = document.createElement('option');
      option.textContent = (index+1)+'. '+clean(title);
      select.append(option);
      const heading = headings.find(h => !h.dataset.dialogue && clean(h.textContent)===clean(title));
      if (!heading) return;
      heading.dataset.dialogue = String(index+1);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'dialogue-link';
      button.textContent = 'Voir le dialogue';
      button.setAttribute('aria-label','Voir le dialogue sur « '+clean(title)+' »');
      button.addEventListener('click',() => {
        show(index*2);
        select.focus({preventScroll:true});
        panel.scrollIntoView({block:'start'});
      });
      heading.after(button);
    });
    select.addEventListener('change',() => show(select.selectedIndex*2));
    back.addEventListener('click',() => show(position-1));
    forward.addEventListener('click',() => show(position === parts.length*2-1 ? 0 : position+1));
    show(0);
  });
})();
