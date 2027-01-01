<div align="center">

<img src="logo.png" width="86" alt="OmniPlay">

# OmniPlay

**O teu PC, a tua consola.** &nbsp; · &nbsp; **Your PC, your console.**

[Português](#português) &nbsp; · &nbsp; [English](#english) &nbsp; · &nbsp; [Windows x64 ↓](https://github.com/gustavocaldeiradev/OmniPlay/releases/latest)

</div>

![OmniPlay · Biblioteca de jogos no Windows / Windows game library](omniplay-gaming.webp)

## Português

Abre os teus jogos, retoma um filme ou escolhe o próximo episódio com o comando Xbox. O OmniPlay reúne os jogos do PC e a biblioteca Jellyfin numa interface para a televisão.

[**Descarregar a versão estável**](https://github.com/gustavocaldeiradev/OmniPlay/releases/latest) · [Site oficial](https://gustavocaldeiradev.github.io/OmniPlay/) · [Todas as versões](https://github.com/gustavocaldeiradev/OmniPlay/releases)

### Jogos e cinema

| Área | O que podes fazer |
| --- | --- |
| **Jogos** | Reúne títulos da Steam, Epic Games, EA e Ubisoft. Ao fechares um jogo, regressas ao OmniPlay. |
| **Filmes e séries** | Navega pelas capas, vê trailers locais e escolhe temporadas e episódios do Jellyfin. |
| **Leitor** | Reproduz vídeo até 4K no leitor mpv integrado. Muda o áudio com **X** e as legendas com **Y**. |

### Novidades da v1.8.2.14 · Cinema & Controller Interface

Uma experiência de cinema mais moderna e uma navegação por comando mais completa, mantendo a simplicidade do OmniPlay.

- **Cinema** · Nova barra de reprodução flutuante, com menus de áudio e legendas redesenhados.
- **Comandos** · Indicadores de até quatro comandos ligados, nível de bateria quando disponível e identificação do comando principal.
- **Interface** · Relógio na barra superior, sons de navegação opcionais e transições suaves configuráveis.
- **Bibliotecas** · Logótipos das editoras nas capas dos jogos e navegação Jellyfin por **LB/RB** entre Filmes, Séries e Todas as plataformas.
- **Atualização** · Compatível com o OmniPlay Auto Update, preservando as configurações e bibliotecas existentes.

[Ver todas as novidades da v1.8.2.14](https://github.com/gustavocaldeiradev/OmniPlay/releases/tag/v1.8.2.14)

### Continuar a ver

Quando deixas um filme ou episódio a meio, o Jellyfin guarda a tua posição. Na próxima visita a **Filmes** ou **Séries**, a fila **Continuar a ver** aparece acima das **Novidades**, com os títulos mais recentes primeiro.

- **Filmes** · Vê o minuto guardado e o progresso na capa.
- **Séries** · Encontra o último episódio em curso de cada série, com o número da temporada.
- **Retoma** · Carrega em **A** para abrir os detalhes e outra vez em **A** para continuar. Para voltar ao início, escolhe **Play**.

**Filtro por plataforma** · Em **Ligações**, guarda a tua chave TMDB. Depois abre **Todas as plataformas** e escolhe um serviço. O filtro usa os dados da JustWatch para subscrições em Portugal. A retoma funciona só com o Jellyfin.

### Instalar ou atualizar

1. Na [página da versão estável](https://github.com/gustavocaldeiradev/OmniPlay/releases/latest), abre **Assets** e descarrega o instalador `.exe` para Windows x64.
2. Escolhe o idioma e abre o OmniPlay. Usa **Gerir jogos** para adicionar jogos e **Ligações** para configurar o Jellyfin.
3. Para as próximas versões, abre **Definições → Atualizações → Descarregar e instalar**.

<details>
<summary><strong>Comando Xbox e atalhos de teclado</strong></summary>

A barra lateral começa fechada. Usa **Start / Menu**, **Ctrl + M** ou o logótipo para a abrir.

| Comando Xbox / XInput | Função |
|---|---|
| Start / Menu (☰) | Abrir ou ocultar o menu lateral |
| A | Abrir detalhes / confirmar / reproduzir |
| B | Voltar / fechar menu lateral |
| ↑ / ↓ | Navegar entre linhas |
| ← / → | Navegar continuamente entre capas e filas |
| LB / RB | Mudar de plataforma |
| X | Gerir jogos / abrir áudio durante a reprodução |
| Y | Pesquisar / abrir legendas durante a reprodução |

| Teclado | Função |
|---|---|
| Ctrl + M | Abrir ou ocultar o menu lateral |
| Esc | Voltar / fechar menu lateral |
| F11 | Alternar ecrã inteiro / modo de janela |

[Guia de controlos no site oficial](https://gustavocaldeiradev.github.io/OmniPlay/#controls)

</details>

<details>
<summary><strong>Histórico e guias das versões anteriores</strong></summary>

[**v1.8.2.4 · One Click Update**](https://github.com/gustavocaldeiradev/OmniPlay/releases/tag/v1.8.2.4) · Atualização com um toque, progresso na capa e lista A–Z completa.

#### v1.8.1.7 — Final Polish Update (histórico)

- Glassmorphism, três tamanhos de capas e títulos adaptativos.
- Banners com capa interativa, vídeo de fundo e sinopse.
- Trailers MP4 locais com prioridade; associação múltipla nos jogos e pasta configurável em Settings → Display → Storage · Trailers. Nos filmes e séries, usa o título do Jellyfin no nome do MP4.
- Capas individuais de temporadas e episódios na mesma página.
- Fecho automático da barra lateral e navegação contínua entre filas.
- Verificação de updates no GitHub, download opcional, SHA-256 e confirmação antes de instalar.
- Notificações temporárias Glass Toast.

[Guia de trailers](https://gustavocaldeiradev.github.io/OmniPlay/#trailers) · [Guia de updates](https://gustavocaldeiradev.github.io/OmniPlay/#updates) · [Notas da versão](https://github.com/gustavocaldeiradev/OmniPlay/releases/tag/v1.8.1.7)

#### v1.7.3.1 — First Update (histórico)

- Regra de ouro da navegação: enquanto a barra lateral está aberta, o foco do comando e do teclado permanece na barra, mesmo quando se muda de página. O foco regressa à página apenas quando a barra é fechada.
- Navegação Jellyfin unificada para filmes e séries.
- Cinema: apenas a interface do OmniPlay, com o roxo original da aplicação; interface nativa do MPV desativada para evitar menus sobrepostos.
- Correções de compatibilidade no arranque do MPV e da navegação do comando no Cinema, incluindo os atalhos X (áudio) e Y (legendas) com a barra de reprodução oculta.

[Descarregar o instalador da primeira atualização](https://github.com/gustavocaldeiradev/OmniPlay/releases/download/v1.7.3.1/Instalar_OmniPlay_v1.7.3.1_Update_Windows_x64.exe). A versão anterior continua disponível no histórico de versões.

</details>

---

## English

Launch a game, resume a movie or pick an episode with your Xbox controller. OmniPlay brings your PC games and Jellyfin library together on your TV.

[**Download the stable release**](https://github.com/gustavocaldeiradev/OmniPlay/releases/latest) · [Official website](https://gustavocaldeiradev.github.io/OmniPlay/en.html) · [All releases](https://github.com/gustavocaldeiradev/OmniPlay/releases)

### Games and cinema

| Area | What you can do |
| --- | --- |
| **Games** | Browse Steam, Epic Games, EA and Ubisoft titles in one place. Return to OmniPlay when you close a game. |
| **Movies and TV shows** | Browse covers, watch local trailers and choose seasons and episodes from Jellyfin. |
| **Player** | Play videos up to 4K with the built-in mpv player. Press **X** for audio and **Y** for subtitles. |

### New in v1.8.2.14 · Cinema & Controller Interface

A more modern cinema experience and improved controller navigation, while keeping OmniPlay simple.

- **Cinema** · New floating playback bar with redesigned audio and subtitle menus.
- **Controllers** · Indicators for up to four connected controllers, battery levels when available and primary controller identification.
- **Interface** · Top-bar clock, optional navigation sounds and smooth, configurable transitions.
- **Libraries** · Publisher logos on game covers and **LB/RB** navigation between Movies, TV Shows and All platforms in Jellyfin.
- **Update** · Compatible with OmniPlay Auto Update, preserving existing settings and libraries.

[See all changes in v1.8.2.14](https://github.com/gustavocaldeiradev/OmniPlay/releases/tag/v1.8.2.14)

### Continue watching

When you pause a movie or leave an episode unfinished, Jellyfin saves your position. Open **Movies** or **TV Shows** to see **Continue watching** above **Recently added**, with the last title you watched first.

- **Movies** · Find your saved minute and progress bar on the cover.
- **TV shows** · See the season and episode you last watched for each show in progress.
- **Resume** · Press **A** to open details, then **A** again to continue. Choose **Play** to start over.

**Streaming services** · Save your TMDB key in **Connections** and choose a service under **All platforms**. The filter uses JustWatch subscription data for Portugal. You only need Jellyfin to resume playback.

### Install or update

1. Open the [stable release](https://github.com/gustavocaldeiradev/OmniPlay/releases/latest) and download the Windows x64 `.exe` under **Assets**.
2. Choose your language and launch OmniPlay. Add games in **Manage games** and set up Jellyfin in **Connections**.
3. For future releases, open **Settings → Updates → Download and install**.

<details>
<summary><strong>Xbox controls and keyboard shortcuts</strong></summary>

The sidebar starts hidden. Press **Start / Menu**, **Ctrl + M** or click the logo to open it.

| Xbox / XInput | Action |
|---|---|
| Start / Menu (☰) | Show / hide sidebar |
| A | Open details / confirm / play |
| B | Back / close sidebar |
| ↑ / ↓ | Move between rows |
| ← / → | Move continuously across covers and rows |
| LB / RB | Switch platforms |
| X | Manage games / open audio during playback |
| Y | Search / open subtitles during playback |

| Keyboard | Action |
|---|---|
| Ctrl + M | Show / hide sidebar |
| Esc | Back / close sidebar |
| F11 | Toggle full-screen / windowed mode |

[Control guide on the official website](https://gustavocaldeiradev.github.io/OmniPlay/en.html#controls)

</details>

<details>
<summary><strong>Earlier releases and guides</strong></summary>

[**v1.8.2.4 · One Click Update**](https://github.com/gustavocaldeiradev/OmniPlay/releases/tag/v1.8.2.4) · One-button updates, progress on covers and a complete A–Z list.

#### v1.8.1.7 — Final Polish Update (history)

- Glassmorphism, three cover sizes and adaptive titles.
- Cinematic banners with interactive cover artwork and video backgrounds.
- Local MP4 trailers take priority; multiple game trailers and configurable external storage in Settings → Display → Storage · Trailers. Match movie and TV filenames to the Jellyfin title.
- Individual season artwork; seasons and episodes on one page.
- Auto-closing sidebar and continuous navigation across catalog rows.
- GitHub update checks, optional downloads, SHA-256 verification and installation approval.
- Temporary Glass Toast notifications.

[Trailer guide](https://gustavocaldeiradev.github.io/OmniPlay/en.html#trailers) · [Update guide](https://gustavocaldeiradev.github.io/OmniPlay/en.html#updates) · [Release notes](https://github.com/gustavocaldeiradev/OmniPlay/releases/tag/v1.8.1.7)

#### v1.7.3.1 — First Update (history)

- Golden navigation rule: when the sidebar is open, controller and keyboard focus remain exclusively in the sidebar, even when switching pages. Focus returns to the page only after the sidebar is closed.
- Unified Jellyfin navigation for movies and TV shows.
- Exclusive purple OmniPlay Cinema controls; native MPV interface disabled to prevent overlapping menus.
- MPV startup compatibility and Cinema controller navigation fixes, including X (audio) and Y (subtitles) shortcuts when playback controls are hidden.

[Download the first update installer](https://github.com/gustavocaldeiradev/OmniPlay/releases/download/v1.7.3.1/Instalar_OmniPlay_v1.7.3.1_Update_Windows_x64.exe). The previous version remains available in the release history.

</details>

---

Criado por / Developed by [Gustavo Caldeira](https://github.com/gustavocaldeiradev).
