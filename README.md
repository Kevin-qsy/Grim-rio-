# Grimório · Daggerheart

Aplicativo de fichas, cartas e regras em português. O projeto é estático e já vem pronto para publicar. O código-fonte é o próprio site em HTML, CSS e JavaScript. Não precisa de banco de dados, chaves de API ou etapa de compilação.

## Antes de mudar de endereço

Cada navegador guarda as fichas localmente. Um site em outro domínio começa com armazenamento próprio. O ZIP contém o aplicativo e os exemplos, sem os dados dos jogadores.

1. No Hub antigo, abra o menu de três pontos de uma ficha pessoal e escolha **Exportar ficha**.
2. Se houver várias fichas, escolha **Todas as fichas** para incluir também as arquivadas. Se houver apenas uma, o download é direto.
3. Guarde o JSON fora do repositório. Conclua os rascunhos que quiser transferir. O arquivo leva as fichas e suas evoluções, sem rascunhos, preferências ou favoritos.
4. No novo endereço, abra o app onde pretende jogar. No Hub, toque em **Importar**, selecione o JSON e confira os nomes e níveis antes de confirmar. Repita para cada jogador no próprio aparelho.

Não há sincronização automática entre dispositivos. Guarde backups antes de apagar os dados do navegador, desinstalar o app ou trocar de dispositivo. Em alguns sistemas, o aplicativo instalado usa armazenamento separado do navegador. Se isso acontecer, importe o arquivo dentro do app instalado.

## Publicar no GitHub Pages

1. Extraia o ZIP e crie um repositório no GitHub. Pode usar o nome que quiser, por exemplo, `grimorio`.
2. Envie **o conteúdo extraído** à raiz da branch `main`. Confira se `index.html`, `sw.js`, `manifest.webmanifest` e a pasta `assets` aparecem no primeiro nível. Preserve a estrutura das pastas e o arquivo oculto `.nojekyll`. Nunca publique os JSONs dos jogadores.
3. Em **Settings → Pages**, na área **Build and deployment**, selecione **Deploy from a branch**.
4. Selecione **main** e **/(root)**. Clique em **Save** e aguarde a publicação.
5. Abra o endereço HTTPS exibido pelo GitHub. Em um repositório de projeto, o formato é `https://SEU-USUARIO.github.io/grimorio/`. Use a grafia do repositório, inclusive as maiúsculas.

O manifesto, o cache, os atalhos e as páginas usam caminhos relativos. A mesma pasta funciona tanto na raiz de um domínio quanto no caminho de um repositório. O navegador usa o endereço inicial como identificador do aplicativo.

## Instalar e usar sem internet

Abra o Hub com internet. No canto superior direito, toque em **Configurações**. Aguarde a indicação **Disponível offline**. Ela aparece depois que o aplicativo confere os arquivos locais.

- **Android** — No Chrome, toque em **Instalar Grimório** nas configurações, quando disponível. Também é possível usar o menu do navegador e selecionar **Adicionar à tela inicial** e **Instalar**.
- **iPhone e iPad** — No Safari, abra **Compartilhar** e toque em **Adicionar à Tela de Início**. Ative **Abrir como App da Web** se essa opção aparecer e confirme.
- **Computador** — No Chrome ou Edge, use o botão de instalação nas configurações ou a opção de instalar do navegador. Se o dispositivo não permitir a instalação, use o site no navegador.

Ao abrir pelo ícone pela primeira vez, confirme o status offline com internet. Depois, experimente o modo avião. Abra uma ficha, consulte uma carta, visite as regras e volte ao Hub. O conteúdo do aplicativo funciona pelo cache. Links externos, novas versões e a primeira carga exigem conexão.

## Manutenção opcional

Para testar em um computador com Python 3, execute `python -m http.server 8000 --bind 127.0.0.1` na raiz do projeto e abra `http://127.0.0.1:8000/`. Abrir o HTML diretamente por `file://` não ativa o PWA.

Após editar o aplicativo, use Node.js 22 ou superior para atualizar a lista de arquivos e a versão do cache antes de enviar as mudanças ao GitHub. A primeira publicação do ZIP já está preparada.

```sh
node tools/atualizar-cache.cjs
node --test tests/*.cjs
```

Inclua o `sw.js` atualizado no mesmo commit. O utilitário considera HTML, CSS, JavaScript e manifesto na raiz, além dos recursos diretos em `assets/`. Se adicionar novas pastas de recursos, inclua-as no utilitário. A versão nova aguarda o fechamento das janelas e abas antigas para evitar interromper uma ficha em edição. Abra o site conectado, feche todas as janelas do Grimório e abra-o novamente. Atualizações de cache preservam as fichas.

## Referências

- [Publicação pelo GitHub Pages](https://docs.github.com/pt/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Instalação de aplicativos web](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable)
- [Instalação no iPhone](https://support.apple.com/pt-br/guide/iphone/iphea86e5236/ios)

Projeto independente de fãs de Daggerheart, da Darrington Press, sem endosso oficial. Consulte o [SRD de Daggerheart](https://www.daggerheart.com/srd/). As licenças das fontes estão em `assets/`.
