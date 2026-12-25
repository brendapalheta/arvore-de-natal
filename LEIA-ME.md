# Nossa árvore de Natal 🎄

Página de presente: abertura com estrela → a árvore cresce → bolas com fotos,
presentes com cartinha e vales, estrela com contador e carta longa → tela final.

## 1. Colocar as fotos

Crie a pasta `fotos/` (ao lado do `index.html`) e coloque as fotos com estes nomes:

| Arquivo | Onde aparece |
|---|---|
| `01.jpg` … `10.jpg` | uma em cada bola da árvore |
| `cartinha.jpg` | polaroid da cartinha "Para ler devagar" |
| `casal.jpg` | selo do envelope e guirlanda da tela final |
| `carta1.jpg`, `carta2.jpg` | polaroids dentro da carta longa |

Fotos quadradas ou verticais ficam melhores nas bolas. Diminua as fotos antes
(uns 1000 px de largura) pra página abrir rápido no celular.
Se faltar alguma, aparece uma imagem de exemplo no lugar.

As ilustrações ficam em `img/`: `arvore.webp` (fundo com a árvore) e `estrela.png`.
Se trocar o fundo por outro desenho, as bolas e os presentes estão posicionados para
esta árvore (ponta, largura da copa e chão ficam no início da parte "árvore" do `index.html`).

## 2. Trocar os textos

Abra `config.js` num editor de texto (Bloco de Notas ou VS Code) e troque nomes,
data, frases, vales e a carta. Dá pra ter de 1 a 12 bolas e até 6 vales.

Música (opcional): coloque um `.mp3` na pasta e escreva o nome em `musica: "musica.mp3"`.
Aparece um sininho no canto pra ligar/desligar.

## 3. Publicar e mandar o link (grátis)

**Mais fácil — Netlify Drop:** abra https://app.netlify.com/drop e arraste a pasta
`arvore-de-natal` inteira. Ele te dá um link na hora.

**GitHub Pages:** crie um repositório, envie os arquivos desta pasta e ative
*Settings → Pages → Deploy from branch (main)*. O link fica
`https://SEU-USUARIO.github.io/NOME-DO-REPO/`.

Atenção: o link é público pra quem tiver ele, e as fotos ficam acessíveis por ele.

## Dicas

- O progresso (quais surpresas já foram abertas) fica salvo no celular de quem abriu.
  Para recomeçar do zero, abra o link com `?reset` no final.
- Pra testar no computador antes de publicar, é só abrir o `index.html` com dois
  cliques no Chrome ou Edge.
