{
  const reduzir = matchMedia('(prefers-reduced-motion: reduce)')
  const hero = document.querySelector('.hero')
  // Cada linha é uma onda com fase própria. O traço termina em repouso.
  const ondas = document.createElementNS('http://www.w3.org/2000/svg','svg')
  ondas.setAttribute('viewBox','0 0 1440 300')
  ondas.setAttribute('preserveAspectRatio','none')
  ondas.setAttribute('aria-hidden','true')
  ondas.classList.add('ondas')
  for(let i=0;i<23;i++){
    const linha = document.createElementNS(ondas.namespaceURI,'path')
    const pontos = []
    for(let x=0;x<=1440;x+=8){
      const altura = 40+55*Math.sin(x/490)**2
      const y = 166+altura*Math.sin(x/145+i*.081)+24*Math.cos(x/90-i*.09)
      pontos.push(x+','+y.toFixed(1))
    }
    linha.setAttribute('d','M'+pontos.join(' L'))
    linha.setAttribute('stroke','hsl('+(159+i*4)+' 95% 65%)')
    linha.setAttribute('pathLength','1')
    linha.style.setProperty('--fila',i)
    ondas.append(linha)
  }
  hero.prepend(ondas)

  const cartoes = document.querySelectorAll('#servicos article, .vitrine article')
  for(const item of cartoes){
    item.addEventListener('pointermove',evento=>{
      if(reduzir.matches || evento.pointerType!=='mouse') return
      const caixa = item.getBoundingClientRect()
      item.style.setProperty('--x',evento.clientX-caixa.left+'px')
      item.style.setProperty('--y',evento.clientY-caixa.top+'px')
    })
  }

  if('IntersectionObserver' in window){
    const observador = new IntersectionObserver(entradas=>{
      for(const entrada of entradas){
        if(!entrada.isIntersecting) continue
        const el = entrada.target
        observador.unobserve(el)
        if(!reduzir.matches) el.classList.add('em-cena')
      }
    },{threshold:.08})
    for(const seletor of ['section h2','#servicos article','.album','.vitrine article','#tech div','#formacao article','#pedido']){
      document.querySelectorAll(seletor).forEach((item,i)=>{
        item.style.setProperty('--ordem',item.matches('h2')?0:i%3)
        observador.observe(item)
      })
    }
  }
  const imagem = document.querySelector('#galeria dialog img')
  imagem.addEventListener('load',()=>{
    if(!reduzir.matches && imagem.closest('dialog').open && imagem.animate){
      imagem.getAnimations().forEach(a=>a.cancel())
      imagem.animate([{opacity:.55,transform:'scale(.975)'},{opacity:1,transform:'scale(1)'}],{duration:240,easing:'ease-out'})
    }
  })
}
