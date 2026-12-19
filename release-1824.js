// Activate the 1.8.2.4 site only once its stable Windows build is available.
(async () => {
  const repo = 'gustavocaldeiradev/OmniPlay';
  const base = 'https://github.com/' + repo + '/releases';
  const tag = 'v1.8.2.4';
  const name = 'Instalar_OmniPlay_v1.8.2.4_One_Click_Update_Windows_x64.exe';
  const url = base + '/download/' + tag + '/' + name;
  const response = await fetch('https://api.github.com/repos/' + repo + '/releases/latest', {
    credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(6000)
  });
  if (!response.ok) return;
  const release = await response.json();
  if (release.tag_name !== tag || release.draft || release.prerelease) return;
  const exe = release.assets.find(a => a.name === name && a.browser_download_url === url &&
    a.state === 'uploaded' && a.size === 110238998 &&
    a.digest === 'sha256:4a26aae57a05b5baa3457ce8dd76d56cd181334c120202738a54df92184542fd');
  if (!exe) return;

  const pt = document.documentElement.lang.startsWith('pt');
  const size = (exe.size / 1048576).toFixed(1).replace('.',pt ? ',' : '.') + ' MiB';
  const links = document.querySelectorAll('a[href^="' + base + '/download/v1.8.1.9/"]');
  if (links.length !== 3) return;
  for (const link of links) link.href = url;
  document.querySelectorAll('a[href^="' + base + '/tag/v1.8.1."]').forEach(a => a.href = base + '/tag/' + tag);
  document.querySelectorAll('.kicker,.meta,.download .btn').forEach(el => {
    for (const node of el.childNodes) if (node.nodeType === 3)
      node.data = node.data.replace('v1.8.1.9 — Auto Update Fix',tag + ' — One Click Update').replace(/105[,.]1 MiB/,size);
  });
  const put = (sel, text) => {const el = document.querySelector(sel); if (el) el.textContent = text;};
  put('#update .kicker', tag + ' / ONE CLICK UPDATE');
  put('#update h2',pt ? 'Atualiza o OmniPlay com um toque no comando.' : 'Update OmniPlay with one button press.');
  put('#update .head p',pt ? 'Em Definições → Atualizações, seleciona Descarregar e instalar e carrega em A.' : 'In Settings → Updates, select Download and install and press A.');
  const cards = pt ? [
    ['Play e Continuar','Na capa do filme, escolhe Play para começar do início ou Continuar para retomar no minuto guardado.'],
    ['Novidades e A–Z','Ao chegares aos 75%, o filme sai das Novidades. Aos 95%, surge um visto verde na capa. A lista A–Z mantém todos os títulos.'],
    ['Notificações ao centro','Os avisos aparecem na barra superior e desaparecem sem interromper a navegação com o comando.']
  ] : [
    ['Play and Resume','Choose Play on the movie cover to start over or Resume to pick up at the saved minute.'],
    ['Recently added and A–Z','Movies leave Recently added at 75% and get a green check on the cover at 95%. A–Z keeps every title.'],
    ['Centered notifications','Notices appear in the top bar and fade away without interrupting controller navigation.']
  ];
  document.querySelectorAll('#update .card').forEach((el,i) => {
    if (!cards[i]) return;
    el.querySelector('h3').textContent = cards[i][0];
    el.querySelector('p').textContent = cards[i][1];
  });
  put('#updates .card:last-child h3',pt ? 'Descarregar e instalar' : 'Download and install');
  put('#updates .card:last-child p',pt ? 'O OmniPlay verifica o ficheiro, fecha para instalar a atualização e volta a abrir. Não precisas de confirmar no fundo do ecrã.' : 'OmniPlay checks the file, closes to install the update and reopens. No second confirmation is needed.');
  put('#updates .section-note',pt ? 'A partir da v1.8.2.4, o botão único instala as versões seguintes. Se a atualização anterior bloquear, fecha o OmniPlay e usa o instalador desta página.' : 'Starting with v1.8.2.4, the new button installs subsequent releases. If the previous updater stalls, close OmniPlay and use the installer on this page.');
  document.querySelector('#updates figure')?.remove();
  document.querySelectorAll('details p').forEach(el => {
    if (/A instalação requer confirmação|Installation requires approval/.test(el.textContent))
      el.textContent = pt ? 'Guarda as alterações antes de atualizar. O instalador tenta criar uma cópia de segurança dos dados antes de substituir a aplicação.' : 'Save your changes before updating. The installer attempts to back up your data before replacing the application.';
  });
})().catch(() => { /* Keep the existing working download on network errors. */ });
