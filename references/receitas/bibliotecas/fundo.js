// Carrega a luz de cada .luz[data-src]. Não usa o Motion. O fundo entra depois da página pronta. Sem WebGL ou com economia de dados, fica a cor de fundo do CSS.
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches

function luzes() {
  document.querySelectorAll('.luz[data-src]').forEach(async (alvo) => {
    if (navigator.connection && navigator.connection.saveData) return alvo.remove()
    try { const m = await import(new URL(alvo.dataset.src, document.baseURI).href); await m.acender(alvo, reduz) }
    catch { alvo.remove() }
  })
}

;(window.requestIdleCallback || ((f) => setTimeout(f, 300)))(luzes)
