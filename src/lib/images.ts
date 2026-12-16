const modules = import.meta.glob('../assets/images/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, ImageMetadata>;

export const images: Record<string, ImageMetadata> = Object.fromEntries(
  Object.entries(modules).map(([path, mod]) => [
    path.split('/').pop()!.replace(/\.(jpg|jpeg|png|webp)$/i, ''),
    mod,
  ]),
);

export function image(name: string): ImageMetadata {
  const found = images[name];
  if (!found) {
    throw new Error(`Unknown image "${name}". Available: ${Object.keys(images).slice(0, 12).join(', ')}…`);
  }
  return found;
}
