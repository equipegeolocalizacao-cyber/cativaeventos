# Conversão do Projeto Lovable para React + Vite SPA

## Projeto

Landing Page exclusiva do projeto Assessora.

Origem:
- Desenvolvida inicialmente no Lovable.dev
- Exportada via extensão do Chrome
- Não possui sincronização ativa com GitHub do Lovable

---

# Objetivo

Converter o projeto gerado pelo Lovable para um projeto React + Vite tradicional (SPA), eliminando dependências específicas do Lovable e de SSR.

Após a conversão o projeto deverá:

- funcionar apenas com React + Vite
- gerar build em /dist
- ser hospedável em qualquer servidor
- não depender do Lovable
- manter 100% do layout e funcionalidades da landing page

---

# Situação Atual

Framework:

- React 19
- Vite 8
- TanStack Start
- Nitro
- Cloudflare preset
- SSR

Arquivos relevantes:

package.json

vite.config.ts

server.ts

.output/

---

# Problema

O Lovable exportou um projeto preparado para:

Cloudflare Workers

TanStack Start

SSR

Nitro

Esse formato é excelente para aplicações web completas, porém é desnecessário para uma Landing Page.

Além disso:

- dificulta hospedagem
- aumenta dependências
- torna manutenção mais complexa
- dificulta colaboração entre IAs

---

# Objetivo Final

Estrutura desejada:

src/

public/

assets/

package.json

vite.config.ts

index.html

dist/

---

# O que será removido

TanStack Start

Nitro

SSR

Cloudflare Worker

server.ts

.output

dependências específicas do Lovable

---

# O que será mantido

React

Tailwind

Componentes

Hooks

CSS

Imagens

Ícones

Assets

---

# Benefícios

✔ Projeto independente

✔ Hospedagem simples

✔ Build rápido

✔ Código limpo

✔ Compatível com Hostinger

✔ Compatível com Vercel

✔ Compatível com Netlify

✔ Compatível com Apache

✔ Compatível com Nginx

---

# Estratégia

Etapa 1
Inventariar todo o projeto

Etapa 2
Mapear dependências

Etapa 3
Remover Lovable

Etapa 4
Remover TanStack Start

Etapa 5
Remover Nitro

Etapa 6
Criar React/Vite padrão

Etapa 7
Testar localmente

Etapa 8
Gerar build

Etapa 9
Publicar

---

# Regra importante

Nenhuma funcionalidade deverá ser perdida durante a conversão.

Caso algum componente dependa exclusivamente do TanStack Start, ele deverá ser adaptado para React tradicional.

---

Fim do documento.