// Return a URL for an asset in ./assets relative to this module.
// Using a relative URL allows Vite to process and fingerprint assets
// in both dev and production builds.
// Build a map of all assets inside the project's `assets` folder so Vite
// includes them in the build and we can return their resolved URLs.
// Use the recommended `?url` query and `import: 'default'` option so Vite
// returns URLs directly and avoids the deprecated `as: 'url'` API.
const assetModules = import.meta.glob('../assets/**/*?url', { eager: true, import: 'default' });

export const getImageUrl = (path) => {
  const key = `../assets/${path}`;
  if (assetModules[key]) return assetModules[key];
  // Fallback to root-relative path if not found in glob map
  return `/assets/${path}`;
};
