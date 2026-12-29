// Motion (MIT). Só springValue, press e hover: importar `animate` leva o arquivo de 7 KB para 34 KB.
import { springValue, press, hover } from 'motion'

const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches

// [data-mola-botao]: o botão afunda no toque e volta com peso.
function botoes() {
  document.querySelectorAll('[data-mola-botao]').forEach((el) => {
    const escala = springValue(1, { stiffness: 480, damping: 13, mass: 0.7 })
    escala.on('change', (v) => { el.style.scale = v.toFixed(4) })
    press(el, () => { escala.set(0.95); return () => escala.set(1) })
  })
}

// [data-mola-grupo]: cada [data-mola-item] recebe --k de 0 (repouso) a 1 (mouse em cima). O CSS decide o que --k faz.
// [data-mola-tudo], dentro do grupo: mouse ou foco do teclado leva todos os itens a 1, em onda.
function grupos() {
  document.querySelectorAll('[data-mola-grupo]').forEach((grupo) => {
    const alcance = Number(grupo.dataset.molaGrupo) || 120
    const itens = [...grupo.querySelectorAll('[data-mola-item]')].map((el) => {
      const mola = springValue(0, { stiffness: 170, damping: 15, mass: 0.7 })
      mola.on('change', (v) => el.style.setProperty('--k', v.toFixed(3)))
      return { el, mola }
    })
    let tudo = false, esperas = []
    const onda = (alvo) => {
      esperas.forEach(clearTimeout)
      esperas = itens.map(({ mola }, i) => setTimeout(() => mola.set(alvo), i * 28))
    }
    grupo.addEventListener('pointermove', (e) => {
      if (tudo || e.pointerType === 'touch') return
      esperas.forEach(clearTimeout)
      itens.forEach(({ el, mola }) => {
        const b = el.getBoundingClientRect()
        const d = Math.hypot(e.clientX - (b.left + b.width / 2), e.clientY - (b.top + b.height / 2)) / alcance
        mola.set(Math.exp(-d * d))
      })
    })
    grupo.addEventListener('pointerleave', () => { if (!tudo) onda(0) })
    grupo.querySelectorAll('[data-mola-tudo]').forEach((g) => {
      const liga = () => { tudo = true; onda(1) }, desliga = () => { tudo = false; onda(0) }
      hover(g, () => { liga(); return desliga })
      g.addEventListener('focus', () => { if (g.matches(':focus-visible')) liga() })
      g.addEventListener('blur', desliga)
    })
  })
}

if (!reduz) { botoes(); grupos() }
