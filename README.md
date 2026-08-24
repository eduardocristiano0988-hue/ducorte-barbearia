# Ducorte Barbearia — Site

Site institucional de uma página (one page) feito em HTML, CSS e JavaScript puros — sem frameworks, sem build, sem instalação. É só abrir e usar.

## Como ver o site

Dê duplo clique no arquivo `index.html` — ele abre no seu navegador. Para testar o menu, os botões e as animações do jeito que os visitantes vão ver, prefira o Chrome ou o Edge.

Se quiser rodar por um servidor local (opcional, útil apenas para desenvolvimento):

```bash
npx serve .
```

## O que já está pronto com informações reais

Estas informações foram extraídas do seu Instagram (@du.cortes0) e do seu Google Maps ("Ducorte barbearia"):

- Nome: Ducorte Barbearia
- WhatsApp: (16) 98188-5885
- Endereço: Rua das Grevilhas, 238 — Jardim Primavera, Américo Brasiliense - SP, 14820-000
- Horário: Segunda a sexta 13:00–19:30 · Sábado 10:00–19:30 · Domingo fechado
- Instagram: @du.cortes0

Se algum desses dados estiver incorreto ou desatualizado, edite o arquivo `assets/js/config.js` (WhatsApp, Instagram e Maps) e o próprio `index.html` (endereço e horário, que aparecem como texto na seção "Localização" e no rodapé).

## Sobre as fotos

As fotos do site (hero, seção "Sobre" e galeria) foram tiradas do seu Instagram (@du.cortes0) e da foto de capa do seu Google Maps — são reais, mas em resolução de miniatura (640–1080px), porque foi o que deu para extrair sem fazer login. Ficam boas na tela, mas não são a qualidade máxima possível.

Deixei de fora de propósito duas fotos que vi no Instagram: uma parecia ser um vídeo/meme com o rosto de outra pessoa (o jogador Messi) usado de brincadeira, e outra mostrava duas pessoas segurando um certificado — nenhuma das duas combinava com uma galeria de "resultado de corte".

Quando puder, me envie as fotos em resolução original (direto da câmera/celular, não uma captura de tela do Instagram) que eu troco pelas atuais. Os arquivos a substituir são:

| Arquivo a substituir | Onde aparece | Tamanho sugerido |
|---|---|---|
| `assets/img/hero.jpg` | Foto de destaque da primeira tela | 1920×1200px (paisagem) |
| `assets/img/sobre.jpg` | Seção "Sobre" | 900×1100px (retrato) |
| `assets/img/galeria-1.jpg` a `galeria-4.jpg` (ou `.webp`) | Galeria | 1000×1000px (quadrada) cada |

Dica: exporte as fotos em `.jpg` com qualidade em torno de 80% — fica leve e carrega rápido no celular. Depois de trocar, ajuste também o texto `alt="..."` de cada `<img>` no `index.html` para descrever a foto nova (ajuda no SEO e na acessibilidade). Para adicionar mais fotos na galeria (hoje são 4), copie um bloco `<li class="gallery-item reveal">...</li>` inteiro dentro de `<!-- ===================== GALERIA ===================== -->` e ajuste o `src`, `alt` e `data-caption`.

## Como editar preços e serviços

Abra `index.html` e procure pela seção `<!-- ===================== SERVIÇOS ===================== -->`. Cada serviço é um bloco `<li class="service-card">`. Os preços atuais são: Corte R$ 25, Corte + Barba R$ 40, Barba R$ 15, Sobrancelha R$ 5 — para alterar, troque o texto dentro de `<span class="service-card__price">`.

Para adicionar um novo serviço, copie um bloco `<li class="service-card"> ... </li>` inteiro, cole depois do último, e ajuste:
- o nome (`service-card__name`)
- a descrição (`service-card__desc`)
- o preço (`service-card__price`)
- a mensagem do botão "Agendar" (`data-msg="..."` e o `href="https://wa.me/...&text=..."`)

## Como trocar o WhatsApp, Instagram ou Maps

Edite **apenas** o arquivo `assets/js/config.js` — ele é o único lugar que você precisa mexer. Todos os botões do site (inclusive o botão flutuante) são atualizados automaticamente a partir dele.

```js
whatsappNumber: "5516981885885",   // 55 + DDD + número, sem espaços
instagramUrl: "https://www.instagram.com/du.cortes0/",
mapsDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=...",
```

## Antes de publicar para clientes

1. Se possível, troque as fotos por versões em resolução original (veja "Sobre as fotos" acima).
2. Confira o texto da seção "Sobre" — hoje ele é genérico; personalize com sua história, experiência e diferenciais quando quiser.
3. Confirme o número do endereço: o Google Maps mostra 238, a bio do Instagram mostra 240. O site está usando 238.
4. Depois de publicar o site em um domínio, atualize as URLs marcadas com `EDITE AQUI` no `<head>` do `index.html` (canonical, Open Graph e o JSON-LD no final do head).

## Como publicar o site

O site é 100% estático, então qualquer um destes serve (gratuitos):

- **Netlify** ou **Vercel**: arraste a pasta inteira no painel deles.
- **GitHub Pages**: suba os arquivos em um repositório e ative o Pages.

Não precisa de banco de dados, servidor especial ou instalação — é só isso mesmo.

## Estrutura de arquivos

```
index.html                 → todo o conteúdo e textos do site
assets/css/style.css       → visual (cores, fontes, layout, responsivo)
assets/js/config.js        → WhatsApp, Instagram, Maps (edite aqui)
assets/js/main.js          → comportamento (menu, animações, galeria, formulário)
assets/img/                → fotos do site (hero.jpg, sobre.jpg, galeria-1 a 4)
```
