# Scroll Zero

[English](README.md) · **Português (Brasil)**

Extensão de navegador que tira os vídeos curtos da sua frente: esconde os Shorts do YouTube e
a aba Reels do Instagram, e bloqueia o feed do TikTok.

Se alguém te mandar um link, o vídeo abre e toca normalmente. Só não dá para rolar para o
próximo.

Funciona no Chrome, Edge, Brave, Opera (e outros baseados no Chromium) e no Firefox.
Não coleta nenhum dado. A interface está disponível em English, Português (Brasil), Español,
Français, Deutsch, Italiano, Русский, 日本語 e 简体中文.

## O que ela faz

| Site | Feed / aba | Vídeo aberto por link |
|---|---|---|
| **YouTube** | Os Shorts somem da home, busca, inscrições, canal, menu lateral e da coluna ao lado do vídeo. `youtube.com/shorts` vai para a home. | `/shorts/ID` abre no player normal (`/watch?v=ID`), que não tem rolagem infinita. |
| **Instagram** | A aba Reels some do menu e dos perfis. `instagram.com/reels/` fica bloqueado. | `/reel/ID` toca. A página fica travada e ir para o próximo Reel cobre a tela com um aviso. |
| **TikTok** | O feed (Para Você, Seguindo, Explorar, Amigos) fica bloqueado. | `/@usuario/video/ID` toca. A página fica travada e ir para o próximo cobre a tela com um aviso. |

Cada site tem um interruptor no popup da extensão. A mudança vale na hora, inclusive nas abas
já abertas.

### A regra do "vídeo do link"

- O primeiro vídeo curto que você abre a partir de uma página normal (um link no WhatsApp, uma
  conversa do Direct, um perfil) é liberado.
- Nessa página, a rolagem, as setas do teclado e o gesto de arrastar ficam travados. A lista de
  comentários continua rolando.
- Se mesmo assim o site trocar para outro vídeo curto (por um botão de "próximo", por exemplo),
  a extensão pausa o vídeo e cobre a tela com um aviso, com o botão **Voltar ao vídeo do link**.
- Saiu para uma página normal e abriu outro link? Esse novo vídeo também é liberado.

## Instalação

A extensão ainda não está nas lojas, então a instalação é manual. Leva um minuto.

### Chrome, Edge, Brave, Opera

1. **Baixe a extensão:** [scroll-zero-main.zip](https://github.com/IFafaa/scroll-zero/archive/refs/heads/main.zip)
   (ou, nesta página, botão verde **Code** → **Download ZIP**).
2. **Extraia o ZIP numa pasta que vai ficar onde está**, por exemplo em `Documentos`.
   O navegador lê a extensão direto dessa pasta: se ela for apagada ou movida, a extensão para
   de funcionar.
3. Abra a página de extensões do navegador:
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
   - Brave: `brave://extensions`
   - Opera: `opera://extensions`
4. Ligue o **Modo do desenvolvedor** (no Chrome fica no canto superior direito; no Edge, no
   menu da esquerda).
5. Clique em **Carregar sem compactação** e escolha a pasta extraída, a que tem o arquivo
   `manifest.json` dentro (normalmente `scroll-zero-main`).
6. Opcional: clique no ícone de quebra-cabeça da barra e fixe a **Scroll Zero**.

Pronto. Abra o YouTube e os Shorts já não aparecem.

> Quem usa git pode clonar em vez de baixar o ZIP:
> `git clone https://github.com/IFafaa/scroll-zero.git` e carregar a pasta clonada.

### Firefox (128 ou mais novo)

1. Baixe e extraia o ZIP, como nos passos 1 e 2 acima.
2. Abra `about:debugging#/runtime/this-firefox`.
3. Clique em **Carregar extensão temporária…** e escolha o arquivo `manifest.json` da pasta.

No Firefox comum, extensão carregada assim some quando o navegador fecha. No Firefox Developer
Edition ou Nightly dá para mantê-la instalada desligando a exigência de assinatura em
`about:config` (`xpinstall.signatures.required = false`) e instalando o ZIP pelo
`about:addons`.

### Safari

Não carrega direto. Precisa converter com o Xcode (`xcrun safari-web-extension-converter`).

## Idioma

O popup e o aviso na tela seguem o idioma do navegador. Para escolher outro, abra o popup da
extensão e troque em **Idioma**.

## Atualizar

Baixe o ZIP de novo, substitua os arquivos da pasta antiga pelos novos e clique no botão de
recarregar (↻) da extensão em `chrome://extensions`. Depois recarregue as abas do YouTube,
Instagram e TikTok. Quem clonou com git só precisa de `git pull` e do mesmo recarregar.

## Privacidade

A extensão não coleta, não envia e não guarda nenhum dado seu. Ela não faz nenhuma requisição
de rede. A única coisa que salva, no próprio navegador, é a posição dos interruptores e o idioma
escolhido.

Permissões que ela pede:

- **storage**: guardar os interruptores e o idioma.
- **Acesso a youtube.com, instagram.com e tiktok.com**: para esconder os vídeos curtos nesses
  três sites. Ela não roda em nenhum outro site.

## Quando um site mudar o layout

YouTube, Instagram e TikTok mudam o HTML com frequência. Se algum Short ou a aba Reels voltar
a aparecer, abra uma [issue](https://github.com/IFafaa/scroll-zero/issues) com um print.
O ajuste quase sempre é um seletor novo em `content/youtube.css` ou `content/instagram.css`.

A trava do "próximo vídeo" não depende do layout: ela olha o endereço da página, então continua
funcionando mesmo quando o visual muda.

## Adicionar um idioma

1. Em `i18n/strings.js`, adicione o idioma em `LANGUAGES` e um bloco com o mesmo código em
   `STRINGS`, traduzindo todas as chaves do bloco `en`.
2. Em `_locales/`, crie uma pasta com o código de idioma do navegador (por exemplo `pt_BR`) com
   um `messages.json` contendo a `extDescription` traduzida.

## Arquivos

```
manifest.json          Manifest V3, o mesmo para Chromium e Firefox
_locales/              Descrição da extensão em cada idioma (navegador e lojas)
i18n/strings.js        Textos do popup e do aviso na tela em cada idioma
content/common.js      Motor: detecta troca de endereço, trava a rolagem, mostra o aviso
content/common.css     Trava a rolagem da página do vídeo
content/youtube.js     Manda Shorts para o player normal, esconde chips e menu pelo texto
content/youtube.css    Esconde prateleiras e itens de Shorts
content/instagram.js   Reconhece /reel/ID, /reels/ID e o feed /reels/
content/instagram.css  Esconde a aba Reels
content/tiktok.js      Reconhece os vídeos e o feed do TikTok
popup/                 Interruptores por site e seletor de idioma
icons/                 Ícones
store/                 Imagens e textos para as lojas (não fazem parte da extensão)
PRIVACY.md             Política de privacidade
```

## Licença

[MIT](LICENSE). Pode usar, copiar, modificar e redistribuir.
