#!/usr/bin/env node
// Contraste do texto contra o PIOR tom da luz (as cores se misturam entre si). Saída: 0 passa, 1 reprova, 2 erro de uso.
// Uso: node contraste.mjs --texto "#76522f" --cores "#e9dcc8,#f6f0e7,#fffdf8" [--minimo 4.5]
const args = process.argv.slice(2)
const valor = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined }
const HEX = /^#[0-9a-f]{6}$/i
const texto = valor('--texto') || '', cores = (valor('--cores') || '').split(',').map((c) => c.trim()), minimo = Number(valor('--minimo') || 4.5)
if (!HEX.test(texto) || !cores.every((c) => HEX.test(c)) || !(minimo > 0)) {
  console.error('uso: node contraste.mjs --texto "#rrggbb" --cores "#rrggbb,#rrggbb" [--minimo 4.5]'); process.exit(2)
}
const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
  .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0)
const t = lum(texto), ls = cores.map(lum)
const razao = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
const noMeio = Math.min(...ls) <= t && t <= Math.max(...ls)
const pior = noMeio ? 1 : Math.min(...ls.map((l) => razao(t, l)))
console.log(`${pior >= minimo ? 'PASSA' : 'REPROVA'}: ${texto} a ${pior.toFixed(2)}:1 no pior tom da luz (mínimo ${minimo}:1)`)
process.exit(pior >= minimo ? 0 : 1)
