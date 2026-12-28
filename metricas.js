{
  const painel = document.querySelector('#estatisticas')
  const producao = location.hostname === 'lzvsrx.github.io'
  const base = 'https://abacus.jasoncameron.dev/'
  let iniciado = false
  async function contar(chave, aumentar){
    if(!producao) return
    const campo = document.getElementById(chave)
    try {
      const resposta = await fetch(base+(aumentar?'hit':'get')+'/lzvsrx-portfolioluizotavio/'+chave,{
        credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',keepalive:true
      })
      const dados = await resposta.json()
      if (resposta.status===404 && dados.error==='Key not found' && !aumentar) {
        if(campo.value==='—') campo.value='0'
      } else if(resposta.ok && Number.isSafeInteger(dados.value)){
        campo.value = dados.value.toLocaleString('pt-BR')
      }
    }catch{ /* A indisponibilidade do contador não impede o contato. */ }
  }
  contar('visitas',true)
  painel.ontoggle = () => {
    if(painel.open && !iniciado) contar('pedidos',false)
  }
  function registrar(){
    if(iniciado || !document.querySelector('#pedido').checkValidity()) return
    iniciado = true
    contar('pedidos',true)
  }
  for(const seletor of ['#whats','#abrirDirect']) document.querySelector(seletor).addEventListener('click',registrar)
  document.querySelector('#pedido').addEventListener('submit',registrar)
}
