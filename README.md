# Alana Robaina Estética Avançada

Site one-page estático, marcado como prévia para apresentação. Não utiliza dependências de runtime; os scripts usam apenas Node.js.

## Requisitos

- Node.js 20 ou superior
- npm (incluído com Node.js)

## Instalação e execução local

    npm install
    npm run dev

Abra http://127.0.0.1:4173. O servidor entrega os arquivos de public/.

## Build e prévia de produção

    npm run build
    npm run preview

O build copia public/ para dist/ e verifica os recursos essenciais, incluindo o vídeo do hero.

## GitHub e Vercel

Envie a pasta raiz do projeto ao GitHub e importe o repositório na Vercel. Configuração:

- Framework preset: Other
- Install command: npm install
- Build command: npm run build
- Output directory: dist

## Recursos e configuração externa

O vídeo public/07-chamada-final.mp4 e poster public/hero-poster.svg estão incluídos. Cormorant Garamond e Manrope são carregadas do Google Fonts. Mapa, catálogo, Instagram e WhatsApp usam os serviços externos correspondentes.

Não há variáveis de ambiente necessárias. Configure o domínio e a canonical URL quando o domínio definitivo estiver disponível; publique o sitemap com esse domínio. robots.txt permite rastreamento.

## Estrutura

- public/: página e recursos estáticos
- build.mjs: build e checagem de arquivos essenciais
- scripts/serve.mjs: servidor local sem dependências
- vercel.json: configuração de deploy
