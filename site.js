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
  const termo = normalizar($('input').value)
  const resultados = cursos.filter(nome=>normalizar(nome).includes(termo))
  $('#total').textContent = resultados.length ? Math.min(limite,resultados.length)+' de '+resultados.length+' títulos' : 'Nenhum título encontrado. Tente outro termo.'
  $('#lista').innerHTML = resultados.slice(0,limite).map(nome=>'<article><img src="assets/award.svg" alt="">'+nome+'</article>').join('')
  $('button').hidden = limite >= resultados.length
  $('button').onclick = ()=>mostrar(limite+18)
}
$('input').oninput = ()=>mostrar(9)
mostrar(9)

// Curva de trevo com uma malha tubular de pontos.
const ctx = $('canvas').getContext('2d')
ctx.translate(600,600)
ctx.globalCompositeOperation='lighter'
const {sin,cos,PI,hypot}=Math
for(let j=0;j<530;j++){
  const t=j*2*PI/530
  const x=sin(t)+2*sin(2*t), y=cos(t)-2*cos(2*t)+.38
  const dx=cos(t)+4*cos(2*t),dy=-sin(t)+4*sin(2*t)
  const length=hypot(dx,dy)
  for(let k=0;k<84;k++){
    const a=k*PI/42+t*3
    const r=103*cos(a)
    const z=sin(3*t)+.42*sin(a)
    const u=x*144+r*dy/length,v=y*144-r*dx/length
    ctx.fillStyle='hsla('+(183+u*.058+v*.027)+',96%,61%,'+(.48+z*.26)+')'
    ctx.beginPath()
    ctx.arc(u,v,1.95+z*.56,0,PI*2)
    ctx.fill()
  }
}
for(let i=0;i<420;i++){
  const x=Math.random()*1140-570,y=Math.random()*1140-570
  ctx.fillStyle='rgba(89,244,237,'+Math.random()*.75+')'
  const size=i%17?2:5
  ctx.fillRect(x,y,size,size)
}
