{
  const secao = document.querySelector('#projetos')
  const busca = secao.querySelector('input')
  const filtro = secao.querySelector('select')
  const botao = secao.querySelector('button')
  const grade = secao.querySelector('.grid')
  const texto = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
  const linguagem = repo => repo.language || 'Sem linguagem identificada'
  let projetos, expandido = false, local = false

  function card(repo){
    const link = document.createElement('a')
    link.href = 'https://github.com/lzvsrx/' + encodeURIComponent(repo.name)
    function inserir(tag, valor){
      const el = document.createElement(tag)
      el.textContent = valor
      link.append(el)
    }
    inserir('small', linguagem(repo) + (repo.fork?' · Fork':'') + (repo.archived?' · Arquivado':''))
    inserir('strong', repo.name + ' ↗')
    if(repo.description) inserir('em', repo.description)
    if(repo.pushed_at) inserir('time','Último envio em '+new Date(repo.pushed_at).toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo'}))
    return link
  }

  function exibir(){
    const termo = texto(busca.value)
    const lista = projetos.filter(r => (!filtro.value || linguagem(r) === filtro.value) &&
      texto([r.name,r.description,r.language].join(' ')).includes(termo))
    const visiveis = expandido ? lista : lista.slice(0,6)
    grade.replaceChildren(...visiveis.map(card))
    secao.querySelector('p').textContent = (lista.length ? visiveis.length+' de '+lista.length+' repositórios públicos' : 'Nenhum projeto encontrado') + (local?' · Lista salva':'')
    botao.hidden = lista.length <= 6
    botao.textContent = expandido ? 'Mostrar menos' : 'Ver todos ('+lista.length+')'
  }

  function carregar(dados){
    projetos = dados.sort((a,b)=>Date.parse(b.pushed_at)-Date.parse(a.pushed_at))
    const anterior = filtro.value
    filtro.length = 1
    for(const nome of [...new Set(projetos.map(linguagem))].sort()) filtro.add(new Option(nome,nome))
    filtro.value = anterior
    exibir()
  }
  busca.oninput = filtro.onchange = () => { expandido=false; exibir() }
  botao.onclick = () => {
    expandido = !expandido
    exibir()
    if(!expandido) secao.scrollIntoView()
  }
  carregar(projetosLocais)
  async function sincronizar(){
    const dados = new Map()
    for(let pagina=1;;pagina++){
      const resposta = await fetch('https://api.github.com/users/lzvsrx/repos?type=owner&per_page=100&page='+pagina,{signal:AbortSignal.timeout(10000)})
      if(!resposta.ok) throw Error(resposta.status)
      const lote = await resposta.json()
      for(const repo of lote) if(!repo.private) dados.set(repo.id,repo)
      if(lote.length < 100) break
    }
    carregar([...dados.values()])
  }
  sincronizar().catch(()=>{local=true;exibir()})
}
