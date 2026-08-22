# Documento - Fase 1: Sistema Web PetShop AuAu

**Disciplina:** Sistemas Web  
**Aluno:** Lucas Emori
**Data:** Agosto/2026

---

## 1. Objetivo e Metas

### Objetivo

O objetivo deste projeto é desenvolver o front-end de um sistema web para o PetShop AuAu. O site deve servir como um catálogo online para exibir os produtos separados por categorias e os serviços oferecidos pelo estabelecimento, permitindo que os clientes conheçam as opções disponíveis.

### Metas

As atividades planejadas para atingir o objetivo foram:

1. Levantar os requisitos do site: categorias de produtos e opções de serviços (banho e tosa com/sem tele-busca).
2. Estruturar o mapa do site com as páginas: Início, Produtos, Serviços, Sobre e Contato.
3. Desenvolver o código HTML de todas as páginas utilizando as tags de estruturação corretas (header, nav, main, footer).
4. Cadastrar 6 produtos no sistema, sendo 2 para cada uma das 3 categorias principais.
5. Cadastrar os serviços oferecidos com suas respectivas regras de tele-busca.
6. Publicar o projeto utilizando o GitHub Pages.
7. Escrever o arquivo README de ajuda descrevendo as funcionalidades.

---

## 2. Link para os Códigos-Fonte no GitHub

> **Repositório:** https://github.com/LucasEmori/LucasEmori.github.io

Arquivos principais do projeto:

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
