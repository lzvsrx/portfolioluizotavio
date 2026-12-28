const $ = selector => document.querySelector(selector)
function idade(data) {
  const [dia,mes,ano] = data.toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo'}).split('/').map(Number)
  return ano - 2003 - Number(mes === 1 && dia < 24)
}
function atualizar(){ $('#idade').textContent = idade(new Date()) + ' anos' }
atualizar()
setInterval(atualizar,60000)

function itens(id, nomes, icones){
  $('#'+id).innerHTML = nomes.map((nome,i)=>'<div><img alt="" src="assets/'+icones[i]+'.svg">'+nome+'</div>').join('')
}
itens('tech',['C','C++','JavaScript','Node.js','TypeScript','Python','Java','Angular','React','R'],
  ['c','cplusplus','javascript','nodejs','typescript','python','java','angular','react','r'])
itens('areas',['Desenvolvimento web e APIs','Aplicativos com React Native','IA e aprendizado de máquina','Dados, SQL e nuvem Azure','Testes e qualidade de software','Jogos 3D com Unity'],
  ['globe','smartphone','cpu','database','flask-conical','gamepad-2'])

const normalizar = texto => texto.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
function mostrar(limite){
  const termo = normalizar($('#certificados input').value)
  const resultados = cursos.filter(nome=>normalizar(nome).includes(termo))
  $('#total').textContent = resultados.length ? Math.min(limite,resultados.length)+' de '+resultados.length+' títulos' : 'Nenhum título encontrado. Tente outro termo.'
  $('#lista').innerHTML = resultados.slice(0,limite).map(nome=>'<article><img src="assets/award.svg" alt="">'+nome+'</article>').join('')
  $('#certificados button').hidden = limite >= resultados.length
  $('#certificados button').onclick = ()=>mostrar(limite+18)
}
$('#certificados input').oninput = ()=>mostrar(9)
mostrar(9)

