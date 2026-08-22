# Documento - Fase 1: Sistema Web PetShop AuAu

**Disciplina:** Sistemas Web  
**Aluno:** Lucas Emori
**Data:** Agosto/2026

---

## 1. Objetivo e Metas

### Objetivo

Desenvolver um sistema web de front-end para o **PetShop AuAu**, uma plataforma online voltada ao comércio de produtos e serviços para animais de estimação. Nesta fase 1, o foco é a construção das páginas HTML com estrutura semântica básica, sem customização visual (sem CSS ou Bootstrap) e sem funcionalidades em JavaScript.

### Metas

As atividades específicas para atingir o objetivo desta fase são:

1. **Identificar os requisitos do sistema** — levantar as categorias de produtos e os serviços a serem exibidos, conforme definido na especificação da disciplina.
2. **Definir a estrutura do site** — planejar as páginas necessárias e o conteúdo de cada uma (início, produtos, serviços, sobre, contato).
3. **Codificar as páginas HTML** — criar os arquivos `.html` com estrutura semântica correta: cabeçalho (`header`), corpo (`main`) e rodapé (`footer`).
4. **Preencher o catálogo de produtos** — inserir ao menos 2 produtos por categoria (foto, descrição e valor).
5. **Listar os serviços** — apresentar os serviços de banho e tosa, indicando valor e disponibilidade de tele-busca.
6. **Publicar no GitHub** — criar repositório, enviar os arquivos e ativar o GitHub Pages.
7. **Elaborar arquivo de ajuda (README.md)** — descrever as funcionalidades do site para o usuário.

---

## 2. Link para os Códigos-Fonte no GitHub

> **Repositório:** https://github.com/LucasEmori/LucasEmori.github.io

Arquivos presentes no repositório:

| Arquivo | Descrição |
|---|---|
| `index.html` | Página inicial |
| `produtos.html` | Catálogo de produtos |
| `servicos.html` | Serviços do petshop |
| `sobre.html` | Sobre o PetShop AuAu |
| `contato.html` | Formulário de contato |
| `img/` | Imagens dos produtos e serviços |
| `README.md` | Arquivo de ajuda |

---

## 3. Link para o Sistema Resultante (GitHub Pages)

> **Site publicado:** https://github.com/LucasEmori/LucasEmori.github.io

Para ativar o GitHub Pages:
1. Abra o repositório no GitHub
2. Vá em **Settings > Pages**
3. Em "Branch", selecione `main` e pasta `/ (root)`
4. Clique em **Save**
5. Aguarde alguns minutos — o link acima passará a funcionar

---

## 4. Estrutura do Sistema

### 4.1 Cabeçalho (header)

Presente em todas as páginas. Contém:
- Nome do petshop em destaque (`<h1>`)
- Menu de navegação com links para todas as páginas do site

### 4.2 Corpo das páginas (body/main)

**Produtos (`produtos.html`):**

| # | Produto | Categoria | Valor |
|---|---|---|---|
| 1 | Bola de Borracha | Acessórios | R$ 15,90 |
| 2 | Cama para Pet Tam. M | Acessórios | R$ 89,90 |
| 3 | Ração Seca Premium Cães Adultos 10kg | Rações não perecíveis | R$ 129,90 |
| 4 | Ração para Gatos Filhotes 10kg | Rações não perecíveis | R$ 54,00 |
| 5 | Tapete Higiênico 30 unidades | Higiene e Limpeza | R$ 35,50 |
| 6 | Fralda Geriátrica Pet P (10 un) | Higiene e Limpeza | R$ 42,00 |

**Serviços (`servicos.html`):**

| # | Serviço | Valor | Tele-busca |
|---|---|---|---|
| 1 | Banho e Tosa | R$ 60,00 | Não |
| 2 | Banho e Tosa | R$ 85,00 | Sim |
| 3 | Banho Simples | R$ 35,00 | Não |
| 4 | Tosa Higiênica | R$ 25,00 | Não |
| 5 | Banho Simples | R$ 55,00 | Sim |

### 4.3 Rodapé (footer)

Presente em todas as páginas. Contém:
- Informações legais de autoria
- Endereço físico
- Telefone e e-mail de contato
- Links de navegação repetidos para facilitar o uso
- Indicação de finalidade educacional
