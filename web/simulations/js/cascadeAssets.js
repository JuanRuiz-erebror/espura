/**
 * Texturas externas de la cascada: solo el mapa Tierra (Blue Marble, 2048×1024).
 * El resto del modelo (bosque, hoja, célula…) es geometría + shaders procedurales.
 * Hipótesis formalizada — no validación empírica.
 */
import * as THREE from "three";

const base = new URL("../assets/cascade/", import.meta.url);

/** @type {Record<string, string>} */
export const CASCADE_TEXTURE_URLS = {
  earth: new URL("earth.jpg", base).href,
};

/** @type {Map<string, THREE.Texture>} */
const cache = new Map();
let preloadPromise = null;

/**
 * @param {keyof typeof CASCADE_TEXTURE_URLS} id
 * @returns {Promise<THREE.Texture>}
 */
export function loadCascadeTexture(id) {
  if (cache.has(id)) return Promise.resolve(cache.get(id));
  const url = CASCADE_TEXTURE_URLS[id];
  if (!url) return Promise.reject(new Error(`cascade texture: ${id}`));
  const loader = new THREE.TextureLoader();
  return new Promise((resolve, reject) => {
    loader.load(
      url,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        tex.needsUpdate = true;
        cache.set(id, tex);
        resolve(tex);
      },
      undefined,
      reject
    );
  });
}

/** Precarga (idempotente). */
export function preloadCascadeTextures() {
  if (preloadPromise) return preloadPromise;
  preloadPromise = Promise.all(
    Object.keys(CASCADE_TEXTURE_URLS).map((id) => loadCascadeTexture(id).catch(() => null))
  ).then((list) => list.filter(Boolean));
  return preloadPromise;
}

export function getCachedTexture(id) {
  return cache.get(id) ?? null;
}
