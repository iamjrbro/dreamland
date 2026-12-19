# Dreamland 🌷☁️

Uma primeira demo jogável de um pequeno mundo 3D feito com Three.js.

## Jogar localmente
Como o projeto usa ES Modules, sirva a pasta com um servidor HTTP (por exemplo, Live Server no VS Code) e abra `index.html`.

## Controles
- WASD ou setas: movimentar
- Espaço: pular
- Celular: controles na tela com suporte a vários toques. Ao completar o jardim, escolha Jogar de novo.

## Publicar no GitHub Pages
O workflow em `.github/workflows/pages.yml` publica automaticamente o conteúdo da raiz sempre que houver push na branch `main`.

Depois do primeiro deploy, acesse **Settings → Pages** para conferir a fonte GitHub Actions. A URL será:
https://iamjrbro.github.io/dreamland/

## Stack
- Three.js r160 local (vendor/three.mjs)
- HTML, CSS e JavaScript nativo

> Protótipo inicial: mundo explorável, personagem original estilizado, cenário, coleta de 5 estrelas, controles desktop e mobile.
A tela inicial permite escolher nome, gênero e aparência. As escolhas ficam salvas no navegador quando disponível. A música começa ao entrar no jardim e pode ser desligada no canto superior direito. Siga a seta para encontrar as cinco estrelas.
Use Mapa ou Esc para pausar, localizar estrelas e trocar de visual. O navegador salva a posição e a coleta localmente, quando o armazenamento está disponível. Complete o jardim para liberar a coroa.
Em Menu, use Viagens para visitar o Vale de Gelo e o Bosque Lunar. Cada coleta vale duas moedas. Escolha seu pet, decore o quarto em Casa ou vista acessórios na Loja. Converse com Flora, Bento e Sol ao se aproximar. O dia dura três minutos incluindo a noite.
