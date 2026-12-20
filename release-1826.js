// Keep the verified stable build available while the new installer is pending.
(async () => {
  const repo = 'gustavocaldeiradev/OmniPlay';
  const base = 'https://github.com/' + repo + '/releases';
  const tag = 'v1.8.2.6';
  const name = 'Instalar_OmniPlay_v1.8.2.6_Continue_Watching_Windows_x64.exe';
  const url = base + '/download/' + tag + '/' + name;
  const response = await fetch('https://api.github.com/repos/' + repo + '/releases/latest', {
    credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(6000)
  });
  if (!response.ok) return;
  const release = await response.json();
  if (release.tag_name !== tag || release.draft || release.prerelease) return;
  const exe = release.assets.find(a => a.name === name && a.browser_download_url === url &&
    a.state === 'uploaded' && a.size === 110236520 &&
    a.digest === 'sha256:8eb256dd3997d403260ddd053795b8846ad7867563947f9e87cfd884dbb97d50');
  if (!exe) return;

  const pt = document.documentElement.lang.startsWith('pt');
  const links = document.querySelectorAll('a[href^="' + base + '/download/v1.8.2.4/"]');
  if (links.length !== 3) return;
  for (const link of links) link.href = url;
  document.querySelectorAll('a[href="' + base + '/tag/v1.8.2.4"]').forEach(a => a.href = base + '/tag/' + tag);
  document.querySelectorAll('.kicker').forEach(el => {
    for (const node of el.childNodes) if (node.nodeType === 3)
      node.data = node.data.replace('v1.8.2.4 — One Click Update', tag + ' — Continue Watching');
  });
  const put = (sel, text) => {const el = document.querySelector(sel); if (el) el.textContent = text;};
  put('#update .kicker', tag + ' / CONTINUE WATCHING');
  put('#update h2', pt ? 'Continua a ver de onde paraste.' : 'Pick up where you left off.');
  put('#update .head p', pt ? 'Abre Filmes ou Séries. Acima das Novidades, a fila Continuar a ver mostra o que deixaste a meio no Jellyfin.' : 'Open Movies or TV Shows. The Continue watching row above Recently added shows unfinished titles from Jellyfin.');
  const cards = pt ? [
    ['Filmes', 'Vê o minuto guardado na capa. Carrega em A para abrir os detalhes e outra vez em A para continuar.'],
    ['Séries', 'Cada série aparece uma vez, com a temporada e o episódio que estavas a ver. O mais recente aparece primeiro.'],
    ['Por plataforma', 'Guarda a chave TMDB em Ligações e escolhe um serviço em Todas as plataformas. A JustWatch indica as subscrições disponíveis em Portugal.']
  ] : [
    ['Movies', 'Check the saved minute on the cover. Press A to open details, then press A again to resume.'],
    ['TV shows', 'Each show appears once, with the season and episode you were watching. Your most recent one comes first.'],
    ['Streaming services', 'Save your TMDB key in Connections and choose a service under All platforms. JustWatch provides subscription availability for Portugal.']
  ];
  document.querySelectorAll('#update .card').forEach((el,i) => {
    if (!cards[i]) return;
    el.querySelector('h3').textContent = cards[i][0];
    el.querySelector('p').textContent = cards[i][1];
  });
})().catch(() => { /* Keep the stable download if GitHub is unavailable. */ });
