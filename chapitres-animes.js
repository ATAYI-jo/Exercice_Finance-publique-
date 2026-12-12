function lightStreet() {
  const cost = Number(document.querySelector('#lamp-cost').value);
  const gain = 10 - cost;
  document.querySelector('#light-glow').style.opacity = gain > 0 ? '.85' : '.08';
  document.querySelector('#lamp-result').textContent = 'Avantage collectif : 6 + 4 = 10 €. Coût : ' + cost + ' €. ' + (gain > 0 ? 'Financer le lampadaire apporte un gain net de ' + gain : 'Financer le lampadaire entraînerait une perte nette de ' + -gain) + ' €.';
}
function setProduction() {
  const damage = Number(document.querySelector('#damage').value);
  const quantity = 10 - damage;
  document.querySelectorAll('#scene-4 .unit').forEach((unit,i) => { unit.style.opacity = i < quantity ? '1' : '.12'; });
  document.querySelector('#factory-result').textContent = 'Taxe : ' + damage + ' € par unité. Production : ' + quantity + ' unités. À cette quantité, le coût marginal privé (' + quantity + ' €) et le dommage (' + damage + ' €) totalisent 10 €, le prix de vente.';
}
function setBudget() {
  const spending = Number(document.querySelector('#spending').value);
  const gap = spending - 50;
  document.querySelector('#debt-bar').style.transform = 'scaleX(' + (100 + gap)/100 + ')';
  const balance = gap === 0 ? 'budget équilibré' : (gap > 0 ? 'déficit de ' : 'excédent de ') + Math.abs(gap) + ' M€';
  document.querySelector('#budget-result').textContent = 'Dépenses : ' + spending + ' M€ · Recettes : 50 M€ · ' + balance + '. La dette passe de 100 à ' + (100 + gap) + ' M€.';
}
for (const [selector, updateScene] of [['#lamp-cost',lightStreet],['#damage',setProduction],['#spending',setBudget]]) {
  document.querySelector(selector).addEventListener('input',updateScene);
  updateScene();
}
