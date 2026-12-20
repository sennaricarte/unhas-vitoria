import type { ImageMetadata } from 'astro';

// Todas as imagens enviadas pelo Pages CMS ficam em src/assets/uploads.
// O Astro otimiza (WebP, tamanhos responsivos) durante o build.
const arquivos = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/uploads/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

/** Converte o caminho salvo no CMS (texto) na imagem real. Retorna undefined se não existir. */
export function resolverImagem(caminho?: string): ImageMetadata | undefined {
  if (!caminho) return undefined;
  const normal = caminho.startsWith('/') ? caminho : `/${caminho}`;
  let decodificado = normal;
  try {
    decodificado = decodeURI(normal);
  } catch {
    /* mantém o valor original */
  }
  return (arquivos[normal] ?? arquivos[decodificado])?.default;
}
