{
  const header = document.querySelector('header')
  const menu = document.querySelector('#menu')
  const nav = document.querySelector('#navegacao')
  const compacto = matchMedia('(max-width: 980px)')
  function alternar(aberto){
    menu.hidden = !compacto.matches
    menu.setAttribute('aria-expanded', String(aberto))
    menu.textContent = aberto ? 'Fechar' : 'Menu'
    nav.hidden = compacto.matches && !aberto
  }
  alternar(false)
  menu.onclick = () => {
    alternar(nav.hidden)
    if (!nav.hidden) nav.querySelector("a").focus()
  }
  compacto.onchange = () => alternar(false)
  document.addEventListener('click', e => {
    if (!nav.hidden && compacto.matches && !menu.contains(e.target)) alternar(false)
  })
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !nav.hidden && compacto.matches) {
      alternar(false)
      menu.focus()
    }
  })
  header.addEventListener('focusout', e => {
    if (e.relatedTarget && !header.contains(e.relatedTarget)) alternar(false)
  })
}
