# MASTER SPEC — Landing Page Assessoria

## 1. Objetivo do Projeto

Criar uma landing page premium para venda de uma formação de assessoras de eventos.

Objetivo principal:

* Apresentar autoridade e posicionamento da instrutora.
* Gerar confiança.
* Conduzir visitantes ao checkout.
* Otimizar conversão em desktop e mobile.

Modelo:

Landing page única dedicada a esta oferta.

---

# 2. Stack do Projeto

## Front-end

* React
* TypeScript
* TanStack Start Router
* Vite
* Tailwind CSS
* Lucide React Icons

## Estrutura

Projeto organizado por componentes independentes.

---

# 3. Estrutura Atual

```
src/
├── assets/
│   ├── foto-hero.jpg
│   ├── foto-1.jpg
│   └── foto-2.jpg
│
├── landing/
│   ├── Nav.tsx
│   ├── Hero.tsx
│   ├── Pillars.tsx
│   ├── About.tsx
│   ├── Instructor.tsx
│   ├── Benefits.tsx
│   ├── HowItWorks.tsx
│   ├── BuyCTA.tsx
│   ├── Guarantee.tsx
│   ├── FAQ.tsx
│   ├── FinalCTA.tsx
│   ├── Footer.tsx
│   ├── FloatingCTA.tsx
│   └── MobileCTA.tsx
│
├── routes/
│   ├── index.tsx
│   ├── legal/
│   │   ├── privacidade.tsx
│   │   └── termos.tsx
│   └── __root.tsx
```

---

# 4. Estrutura da Página

Ordem atual:

1. Navegação
2. Hero
3. Método / Pilares
4. Empresa
5. Instrutora
6. Benefícios
7. Como funciona
8. Oferta
9. Garantia
10. FAQ
11. CTA final
12. Footer

---

# 5. Regras de CTA

## Desktop

CTAs principais:

* Garantir minha vaga

Localizados:

* Header
* Hero
* Seções de venda

## Mobile

Comportamento:

Ao abrir a página:

* CTA do topo visível.
* CTA principal do Hero visível.
* Barra fixa inferior escondida.

Após ultrapassar a seção Hero:

* Exibir MobileCTA fixo no rodapé.

Objetivo:

Aumentar conversão sem poluir a primeira visualização.

---

# 6. Identidade Visual

Direção:

Estética premium / elegante.

Cores principais:

* Navy
* Dourado
* Creme

Características:

* Espaçamento amplo.
* Tipografia elegante.
* Botões arredondados.
* Sensação de exclusividade.

---

# 7. Rotas Legais

Implementadas:

## Privacidade

```
/legal/privacidade
```

## Termos de Uso

```
/legal/termos
```

Footer direciona para estas páginas.

---

# 8. Status Atual

## Concluído

✅ Estrutura da landing page
✅ Componentização
✅ Layout desktop
✅ Layout mobile
✅ Fotos reais
✅ Footer
✅ Páginas legais
✅ CTAs principais
✅ CTA mobile inteligente
✅ Build funcionando

---

# 9. Pendências

## Conversão

* Revisar textos comerciais.
* Validar promessa principal.
* Confirmar checkout.

## SEO

Adicionar:

* Title
* Meta description
* Open Graph
* Favicon

## Métricas

Adicionar:

* Google Analytics
* Meta Pixel
* Eventos de conversão

## Publicação

* Configurar domínio.
* Deploy final.
* Testes finais.

---

# 10. Regras de Desenvolvimento

Antes de alterar:

1. Fazer backup do componente.
2. Alterar somente um bloco por vez.
3. Executar:

```
npm run build
```

4. Testar desktop e mobile.

---

# 11. Próxima fase

Prioridade:

1. Revisão de copy e conversão.
2. SEO.
3. Analytics.
4. Deploy.
