function showIMC(html){
  const card=document.getElementById('card-imc');
  card.querySelector('.result-body').innerHTML=html;
  card.classList.add('show');
}
function clearIMC(){
  const c=document.getElementById('card-imc');
  c.classList.remove('show'); c.querySelector('.result-body').innerHTML='';
}

function classificaIMC(imc){
  if (imc < 16.0) return {situacao:'Magreza grave', grau:'0'};
  if (imc < 17.0) return {situacao:'Magreza moderada', grau:'0'};
  if (imc < 18.5) return {situacao:'Magreza leve', grau:'0'};
  if (imc < 25.0) return {situacao:'Saudável', grau:'0'};
  if (imc < 30.0) return {situacao:'Sobrepeso', grau:'0'};
  if (imc < 35.0) return {situacao:'Obesidade I', grau:'I'};
  if (imc < 40.0) return {situacao:'Obesidade II', grau:'II'};
  return {situacao:'Obesidade III', grau:'III'};
}

document.getElementById('form-imc').addEventListener('submit', (e)=>{
  e.preventDefault();
  const h = parseFloat(document.getElementById('altura').value);
  const w = parseFloat(document.getElementById('peso').value);
  if (isNaN(h) || isNaN(w) || h<=0 || w<=0){
    showIMC('<div class="alert">Preencha altura e peso válidos.</div>');
    return;
  }
  const imc = w / (h*h);
  const cls = classificaIMC(imc);
  const html = `<div class="success">
      <div><strong>IMC:</strong> ${imc.toFixed(2)}</div>
      <div><strong>Situação:</strong> ${cls.situacao}</div>
      <div><strong>Grau de Obesidade:</strong> ${cls.grau}</div>
    </div>`;
  showIMC(html);
});

document.getElementById('form-imc').addEventListener('reset', clearIMC);
