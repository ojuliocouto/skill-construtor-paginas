// Paper Shaders (Apache-2.0): dobras de tecido com luz passando, nas cores de data-cores.
// A biblioteca já pausa o desenho com a aba escondida ou o elemento fora da tela.
import { ShaderMount, warpFragmentShader, WarpPatterns, ShaderFitOptions, defaultPatternSizing, getShaderColorFromString, getShaderNoiseTexture } from '@paper-design/shaders'

export async function acender(alvo, reduz) {
  const cores = alvo.dataset.cores.split(',').map((c) => getShaderColorFromString(c.trim()))
  const ruido = getShaderNoiseTexture()
  if (ruido && !ruido.complete) await new Promise((ok, erro) => { ruido.onload = ok; ruido.onerror = erro })
  const luz = new ShaderMount(alvo, warpFragmentShader, {
    u_colors: cores, u_colorsCount: cores.length, u_proportion: 0.6, u_softness: 0.55,
    u_shape: WarpPatterns.stripes, u_shapeScale: 0.5, u_distortion: 0.12, u_swirl: 0.15, u_swirlIterations: 3,
    u_noiseTexture: ruido, u_fit: ShaderFitOptions[defaultPatternSizing.fit], u_scale: 1.6, u_rotation: 28,
    u_offsetX: 0, u_offsetY: 0, u_originX: 0.5, u_originY: 0.5, u_worldWidth: 0, u_worldHeight: 0
  }, undefined, reduz ? 0 : 0.9, 8000, 1, 700000) // velocidade, quadro inicial, densidade mínima, teto de pixels
  requestAnimationFrame(() => alvo.classList.add('acesa'))
  return luz
}
