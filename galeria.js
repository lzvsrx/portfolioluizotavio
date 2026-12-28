{
  const galeria = document.querySelector('#galeria')
  const grupos = [
    ['UNIS Estágios e Serviços','Sistemas',[13,7,18,20],['Busca de vagas','Acesso ao sistema','Modo de alto contraste','Painel administrativo']],
    ['NTB • Certificação técnica','Aplicativos',[36,42,43,39],['Login','Cadastro de administrador','Cadastro de usuário','Certificados pendentes']],
    ['Aes Divinus','Jogos',[61,60,62],['Entrada em Gradon','Combate tático','Memórias']],
    ['Cores & Fragrâncias • Loja','Sistemas',[67,68,69,70,71],['Vitrine','Busca de produtos','Detalhes do produto','Login do cliente','Sacola']],
    ['Cores & Fragrâncias • Gestão','Sistemas',[24,64],['Painel da versão anterior','Acesso ao estoque']],
    ['Natty or Not','Design e IA',[59],['Painel visual do desafio de IA da DIO']],
    ['Bat Pass Generator','Estudos',[58],['Prévia do exercício de React Native da DIO']],
    ['LZ Agent','Design e IA',[74],['Estudo visual do avatar']],
    ['Teraps','Design e IA',[75],['Identidade visual do assistente']],
    ['Crystal IA','Design e IA',[76],['Avatar do assistente']],
    ['Trilha Unity • DIO','Estudos',[45,46,47,56,48,50],['Bombardment','Bombardment em ação','Flappy Bird','Violet’s Awakening','Batalha','Sala do tesouro']]
  ]
  const grade = galeria.querySelector('.grid')
  const filtros = galeria.querySelector('.filtros')
  const modal = galeria.querySelector('dialog')
  const [voltar,avancar] = modal.querySelectorAll('.controles button')
  const foto = modal.querySelector('img')
  const url = id => 'assets/galeria/'+id+'.png'
  let grupo, posicao
  function mostrar(i){
    const [nome,,ids,legendas] = grupo
    posicao = (i+ids.length)%ids.length
    foto.src = url(ids[posicao])
    foto.alt = legendas[posicao]
    modal.querySelector('h3').textContent = nome
    modal.querySelector('output').textContent = (posicao+1)+' / '+ids.length+' · '+foto.alt
    voltar.hidden = avancar.hidden = ids.length===1
  }
  voltar.onclick = ()=>mostrar(posicao-1)
  avancar.onclick = ()=>mostrar(posicao+1)
  modal.onkeydown = evento=>{
    if(evento.key==='ArrowLeft') voltar.click()
    if(evento.key==='ArrowRight') avancar.click()
  }
  for(const dados of grupos){
    const [nome,tipo,ids,legendas] = dados
    const item = document.createElement('button')
    item.className = 'album'
    item.dataset.tipo = tipo
    const img = new Image()
    img.loading = 'lazy'
    img.alt = legendas[0]
    img.src = 'assets/previas/'+ids[0]+'.webp'
    const titulo = document.createElement('strong')
    titulo.textContent = nome
    const info = document.createElement('span')
    info.textContent = nome.startsWith('Trilha') ? 'Material de Rafa Skoberg · 6 imagens' :
      tipo+' · '+(ids.length===1 ? legendas[0] : ids.length+' imagens')
    item.append(img,titulo,info)
    item.onclick = ()=>{grupo=dados;mostrar(0);modal.showModal()}
    grade.append(item)
  }
  for(const categoria of new Set(['Todos',...grupos.map(g=>g[1])])){
    const btn = document.createElement('button')
    btn.className = 'btn'
    btn.textContent = categoria
    btn.setAttribute('aria-pressed',categoria==='Todos')
    btn.onclick = ()=>{
      for(const outro of filtros.children) outro.setAttribute('aria-pressed',outro===btn)
      for(const item of grade.children) item.hidden = categoria!=='Todos' && item.dataset.tipo!==categoria
    }
    filtros.append(btn)
  }
}
