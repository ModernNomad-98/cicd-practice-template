// GitHub Pages lets browsers cache files for 10 minutes. Always read the newest
// revision, then use it as the module URL's version so normal reloads see a deployment.
export async function loadLatest({
  fetchImpl = fetch,
  importModule = (url) => import(url),
  now = () => Date.now(),
} = {}) {
  const response = await fetchImpl(`revision.txt?${now()}`, { cache: "no-store" });
  if (!response.ok) throw new Error("no revision file");
  const revision = (await response.text()).trim();
  if (!revision) throw new Error("empty revision file");
  await importModule(`./src/page.js?v=${encodeURIComponent(revision)}`);
  return revision;
}
