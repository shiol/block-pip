# Block PiP

Bloqueia Picture-in-Picture de vídeo e de documentos solicitado por sites, incluindo Microsoft Teams. Ativado por padrão, sem coleta de dados.

## Instalação

1. Baixe e extraia o ZIP.
2. Abra `chrome://extensions` e habilite o Modo do desenvolvedor.
3. Clique em **Carregar sem compactação** e selecione a pasta que contém `manifest.json`.
4. Recarregue as abas abertas. Fixe o ícone da extensão se desejar.

## Uso

Clique no ícone e alterne Ligado/Desligado. A preferência é salva. Se um site mantiver referências antigas às APIs, recarregue a aba após alternar.

Bloqueia solicitações JavaScript dos sites, inclusive as acionadas por cliques. Não controla necessariamente comandos nativos do navegador, páginas protegidas ou futuras APIs. Para impedir PiP automático nativo, mantenha também a configuração de PiP automático do Chrome bloqueada. Acesso a arquivos locais depende da permissão do Chrome.

## Verificação

Em uma página HTTPS, no console, `typeof window.documentPictureInPicture` deve retornar `undefined` e `document.pictureInPictureEnabled` deve retornar `false` quando ligado.

## Author

Created by Soya Honda Iwata.
