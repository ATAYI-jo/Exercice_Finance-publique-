(() => {
const byId = id => document.getElementById(id);
const fmt = new Intl.NumberFormat('fr-FR', {maximumFractionDigits: 2});
function receipts() {
  const count = Number(byId('ventes').value);
  const total = 3 * count;
  byId('ventes-calcul').textContent = 'Après · ' + count + ' unités à 3 € = ' + total + ' €';
  byId('bar-apres').style.transform = 'scaleX(' + total / 300 + ')';
  byId('gain').textContent = 'Écart de recettes : ' + (total > 200 ? '+' : '') + (total - 200) + ' €. À partir de 67 ventes, les recettes dépassent 200 €.';
}
function axes() {
  const group = byId('axes');
  function add(tag, attrs, value) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k,v] of Object.entries(attrs)) node.setAttribute(k,v);
    if (value !== undefined) node.textContent = value;
    group.append(node);
  }
  for (let p = 0; p <= 24; p += 4) {
    const y = 204 - 8*p;
    add('line',{x1:50,x2:410,y1:y,y2:y,stroke:'#d6e0e5'});
    add('text',{x:42,y:y+4,'text-anchor':'end'},p+' €');
  }
  for (let q = 0; q <= 10; q++) add('text',{x:50+36*q,y:222,'text-anchor':'middle'},q);
}
function parking() {
  const fixed = byId('capacite').value === 'fixe';
  const seller = byId('redevable').value === 'vendeur';
  const tax = Number(byId('taxe').value);
  const quantity = fixed ? 6 : 6-tax/4;
  const paid = 24-2*quantity;
  const net = paid-tax;
  const supply = fixed ? 'M266 -80 V300' : 'M50 204 L410 44';
  byId('offre').setAttribute('d',supply);
  byId('decalee').setAttribute('d',seller ? supply : 'M50 12 L410 172');
  byId('decalee').style.transform = 'translateY('+ (seller ? -8 : 8)*tax +'px)';
  for (const [id,price] of [['paye',paid],['garde',net]]) {
    byId(id).style.transform = 'translate('+36*quantity+'px,'+(-8*price)+'px)';
  }
  byId('prix').textContent = 'Taxe : '+tax+' € · Quantité : '+fmt.format(quantity)+' · Prix total payé : '+fmt.format(paid)+' € · Prix net gardé : '+fmt.format(net)+' €.';
  byId('lecture').textContent = seller ? (fixed ? 'En prix payé, l’offre se décale sur la même verticale. La demande donne le prix total ; retranche la taxe pour lire le prix net.' : 'En prix payé, l’offre monte de la taxe. Son croisement avec la demande donne le prix payé.') : 'En prix reçu, la demande descend de la taxe. Son croisement avec l’offre donne le prix net. Ajoute la taxe pour retrouver la dépense du client.';
}
byId('ventes').addEventListener('input', receipts);
for (const id of ['capacite','redevable','taxe']) byId(id).addEventListener('input',parking);
axes();
receipts();
parking();

})();
