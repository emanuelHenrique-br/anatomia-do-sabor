# Anatomia do Sabor · Atelier 01

Experiência interativa de um hambúrguer artesanal em nove camadas, construída com **React, TypeScript e Framer Motion**. A rolagem desmonta e recompõe o lanche, mantendo a ordem dos ingredientes.

[**Abrir a demo online**](https://anatomia-do-sabor.vercel.app) · [Assistir ao vídeo da interação](docs/demo.webm)

[![CI](https://github.com/emanuelHenrique-br/anatomia-do-sabor/actions/workflows/ci.yml/badge.svg)](https://github.com/emanuelHenrique-br/anatomia-do-sabor/actions/workflows/ci.yml)

## Demonstração visual

<picture>
  <source media="(max-width: 600px)" srcset="docs/demo-layers-mobile.webp" />
  <img src="docs/demo-layers.webp" width="100%" alt="Demonstração: hambúrguer em camadas se desmontando e remontando" />
</picture>

[Ver imagem estática com legendas](docs/exploded.png) · [Assistir ao vídeo com controles](docs/demo.webm)

<details>
<summary>Ver o hambúrguer montado e a versão de celular</summary>

![Hambúrguer montado](docs/assembled.png)

<img src="docs/mobile.png" width="360" alt="Anatomia do Sabor em celular" />

</details>

## Destaques

- Animação reversível vinculada ao scroll, sem bloquear roda do mouse, toque ou teclado.
- Profundidade sutil pelo cursor no desktop, com retorno suave ao centro.
- Contornos calibrados pelo canal alpha das fotos, com espaçamento positivo em toda a animação e sem inclinações individuais que façam as camadas se atravessarem.
- Nove recortes fotográficos transparentes em WebP, iluminação dinâmica e legendas responsivas.
- Título que desaparece antes das legendas; detalhes de vidro sobre fundo laranja queimado e gotas de água apenas na alface e no tomate.
- TypeScript estrito, lint, testes de navegador e CI no GitHub Actions.

## Executar

**Node.js 22.12+** e npm.

```sh
npm ci
npm run dev
```

## Validar e gerar produção

```sh
npm run lint
npm run build
npx playwright install chromium
npm run test:e2e
npm run preview
```

Os testes cobrem abertura e fechamento, reversão durante o movimento, controles nativos de teclado, limites das camadas em quatro tamanhos de tela, sequência das legendas, profundidade do mouse e movimento reduzido.

## Como funciona

`useScroll` fornece o progresso da rolagem. `useTransform` converte esse valor em posição, rotação, escala e opacidade; uma única `useSpring` suaviza o progresso compartilhado pelas camadas. Assim, as camadas mantêm sua ordem em vez de se ultrapassarem por diferenças de inércia. O mouse atualiza MotionValues, sem renderizações React a cada movimento.

As posições inicial e final são calculadas a partir dos contornos visíveis das fotos (`python scripts/calibrate-layout.py`), com espessuras calibradas e uma folga entre camadas. A interpolação compartilhada preserva essa separação. Os testes também medem o canal alpha das imagens carregadas no navegador para verificar os contornos durante o movimento.

As propriedades animadas são transformações e opacidade. As fotos têm transparência preservada, versões responsivas de 960 px e uma versão maior para telas de alta densidade. O navegador escolhe o arquivo via `srcset`, sem filtros de desfoque sobre os ingredientes. O layout considera largura e altura da tela para acomodar as camadas em celulares, inclusive na horizontal.

Com `prefers-reduced-motion`, o scrub funcional acompanha o scroll diretamente, sem inércia, inclinação pelo mouse ou zoom. O conteúdo tem descrição para leitores de tela. As setas são apenas um indicador visual e não recebem foco. Nenhuma fonte ou imagem depende de serviço externo em tempo de execução.

## Estrutura

```text
src/
  components/  cena, camadas e legendas
  hooks/       inclinação pelo cursor
  data/        ingredientes e parâmetros físicos
  styles/      tokens visuais e layout
public/        fotos responsivas, SVGs originais, favicon e imagem social
tests/         testes de interação com Playwright
scripts/       captura reproduzível de vídeo e imagens
docs/          vídeo e capturas para apresentação
```

## Publicação

A demo está publicada em **https://anatomia-do-sabor.vercel.app**, conectada à branch `main` deste repositório. O projeto usa **Vite**, build **npm run build**, saída **dist** e Node.js 22 na Vercel. As próximas alterações enviadas para `main` geram novas versões automaticamente.

`VITE_SITE_URL` está configurada na produção com o endereço público da demo. Para publicar uma cópia em outro domínio, ajuste essa variável e gere outro build. O Vite produz a URL canônica e as imagens Open Graph/Twitter com endereços absolutos. Sem essa variável, o projeto mantém caminhos relativos e funciona em subdiretórios. Não são necessários tokens no código.

A imagem de compartilhamento fica em `public/social-preview.png`; o favicon é um desenho vetorial próprio de um hambúrguer.

## Recriar vídeo e imagens

```sh
npx playwright install chromium
npm run media
```

O script inicia um servidor local temporário na porta 4184, grava a abertura e a remontagem, captura versões desktop/mobile e gera a imagem social de 1200 × 630. O vídeo tem cerca de treze segundos e usa WebM.

### Animação para o perfil

A animação WebP é capturada diretamente da aplicação em 1280 × 800 px, com qualidade 95, quadros independentes e 30 quadros por segundo. Uma curva quíntica suaviza a aceleração e a parada; a sequência de retorno espelha os mesmos quadros para manter o loop contínuo. Em telas de até 600 px, o navegador carrega uma versão menor de 768 × 480 px. A imagem estática e o vídeo com controles continuam disponíveis acima.

Para recriar com Python e Edge instalados:

```sh
python -m pip install pillow playwright
python scripts/create-profile-animation.py
```

Use `--url http://127.0.0.1:5173` para capturar uma versão local em execução.

## Origem visual

O projeto partiu de `atelier_01_anatomia_do_sabor.html`, mantido como referência com os SVGs originais. A versão atual usa nove imagens geradas com a ferramenta integrada `imagegen`, alinhadas à mesma direção de luz, perspectiva e paleta. As gotas aparecem apenas na alface e no tomate. O conjunto de prompts está documentado em [docs/image-prompts.md](docs/image-prompts.md).

As imagens finais estão em `public/ingredients/photo/`. Para reconstruir as versões de 960 px a partir dos WebPs maiores:

```sh
npm run assets:optimize
```
