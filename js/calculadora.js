function showCalc(html){
  const card=document.getElementById('card-calc');
  card.querySelector('.result-body').innerHTML=html;
  card.classList.add('show');
}
function clearCalc(){
  const c=document.getElementById('card-calc');
  c.classList.remove('show'); c.querySelector('.result-body').innerHTML='';
  document.getElementById('res').value='';
}

document.getElementById('form-calc').addEventListener('submit', (e)=>{
  e.preventDefault();
  const n1 = parseFloat(document.getElementById('n1').value);
  const n2 = parseFloat(document.getElementById('n2').value);
  const op = document.getElementById('op').value;

  if (isNaN(n1) || isNaN(n2) || !op){
    showCalc('<div class="alert">Preencha os dois números e escolha o operador.</div>');
    return;
  }
  if (op === '/' && n2 === 0){
    showCalc('<div class="alert">Não é possível dividir por zero.</div>');
    return;
  }

  let r;
  switch(op){
    case '+': r = n1 + n2; break;
    case '-': r = n1 - n2; break;
    case '*': r = n1 * n2; break;
    case '/': r = n1 / n2; break;
  }

  const texto = `${n1} ${op} ${n2} = ${r}`;
  //document.getElementById('res').value = r;
  showCalc(`<div class="success"><strong>Resultado:</strong> ${texto}</div>`);
});

document.getElementById('form-calc').addEventListener('reset', clearCalc);
