import { getImage } from 'astro:assets';
import { href } from './i18n';

/**
 * URL final de una imagen de proyecto. Una ruta de `public/` lleva el `base` delante; una URL remota
 * (la portada del repo) se descarga al compilar y se sirve como webp desde `/_astro/`.
 */
export async function imageSrc(src: string): Promise<string> {
  if (!/^https?:\/\//.test(src)) return href(src);
  return (await getImage({ src, width: 1200, height: 900 })).src;
}
