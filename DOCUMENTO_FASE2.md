# Documento - Fase 2: Sistema Web PetShop AuAu

**Disciplina:** Sistemas Web  
**Aluno:** Lucas Emori  
**Data:** Setembro/2026

---

## 1. Objetivo e Metas

### Objetivo

Continuar o desenvolvimento do sistema web do PetShop AuAu iniciado na Fase 1, usando CSS/Bootstrap e JavaScript para tornar o site mais atrativo e dinâmico. Nesta fase também foram incluídos o formulário de cadastro do cliente e do pet, a escolha do serviço com agendamento por tele-busca ou entrega no local, e melhorias de acessibilidade.

### Metas

As atividades planejadas para atingir o objetivo foram:

1. Integrar o Bootstrap (CSS e JS via CDN) a todas as páginas mantendo a estrutura da Fase 1.
2. Criar folha de estilos própria (`css/estilo.css`) para customizar o visual do site.
3. Incluir um carrossel de imagens na página inicial (componente do Bootstrap).
4. Escrever funções em JavaScript, incluindo funções temporais (data e hora atuais no rodapé, data mínima no calendário de agendamento).
5. Criar a página de cadastro do cliente e do pet com elementos variados de formulário.
6. Criar a página de agendamento com escolha do serviço, modalidade (tele-busca ou entrega no local) e calendário para dia e horário.
7. Adaptar o site para acessibilidade (audiodescrição das imagens no atributo `alt`, rótulos e contraste).
8. Substituir as imagens antigas por fotos adequadas de pets, produtos e serviços.
9. Atualizar o arquivo de ajuda (README) com as novas funcionalidades.
10. Publicar a versão atualizada no GitHub Pages.

---

## 2. Link para os Códigos-Fonte no GitHub

> **Repositório:** https://github.com/LucasEmori/LucasEmori.github.io

Arquivos principais do projeto:

| Arquivo | Descrição |
|---|---|
| `index.html` | Página inicial com carrossel de imagens |
| `produtos.html` | Catálogo de produtos |
| `servicos.html` | Serviços do petshop |
| `agendamento.html` | Agendamento de serviços (tele-busca ou no local) |
| `cadastro.html` | Cadastro de cliente e pet |
| `sobre.html` | Sobre o PetShop AuAu |
| `contato.html` | Formulário de contato |
| `css/estilo.css` | Folha de estilos própria |
| `js/funcoes.js` | Funções JavaScript do site |
| `img/` | Imagens dos produtos e serviços |
| `README.md` | Arquivo de ajuda |

---

## 3. Link para o Sistema Resultante (GitHub Pages)

> **Site publicado:** https://lucasemori.github.io/

---

## 4. Ajustes Realizados em Relação à Fase 1

Além das novidades da fase, o site da Fase 1 passou por ajustes para minimizar problemas maiores antes da publicação:

1. **Substituição das imagens**: as fotos usadas na Fase 1 não correspondiam aos produtos e serviços anunciados (por exemplo, a foto de "banho" era um pombo). Todas as imagens foram substituídas por fotos adequadas de pets, produtos e serviços, e as audiodescrições (`alt`) foram reescritas para descrever o que realmente aparece em cada foto.
2. **Menu de navegação responsivo**: o menu simples de links da Fase 1 virou uma barra de navegação do Bootstrap com botão "hambúrguer" no celular, e ganhou os links das novas páginas de Agendamento e Cadastro.
3. **Padronização das páginas**: todas as páginas passaram a ter a mesma estrutura de cabeçalho e rodapé, o mesmo tamanho de fotos e o rodapé com data e hora atuais.
4. **Validação dos formulários**: os campos obrigatórios foram marcados com o atributo `required`, o calendário de agendamento não aceita datas no passado e o JavaScript avisa quando faltam informações.

---

## 5. Recursos Utilizados (Aulas 6 a 10)

### 5.1 CSS/Bootstrap e JavaScript (Aulas 7, 8 e 9)

- **Bootstrap 5** (via CDN) em todas as páginas: navbar responsiva, carrossel, cards, grid, formulários e alertas.
- **CSS próprio** (`css/estilo.css`): cores do menu e rodapé, tamanho das fotos, destaque dos valores e caixa do valor estimado.
- **Carrossel de imagens** na página inicial, girando automaticamente, com indicadores, setas e legendas.
- **JavaScript** (`js/funcoes.js`):
  - `mostraDataHora()`: mostra data e hora atuais no rodapé de todas as páginas, usando o objeto `Date` (função temporal);
  - `limitaDataCalendario()`: define a data mínima do calendário de agendamento como o dia de hoje;
  - `calculaValor()`: calcula em tempo real o valor estimado do agendamento conforme o serviço e a modalidade escolhidos;
  - `confirmaAgendamento()`: valida os dados e mostra o resumo do agendamento;
  - `confirmaCadastro()`: mostra mensagem de boas-vindas com o nome do cliente e do pet.

### 5.2 Formulários (Aula 6)

**Cadastro (`cadastro.html`)** — dados do cliente: nome, CPF, data de nascimento, endereço, cidade, CEP, e-mail, telefone e sexo (radio buttons); dados do pet: nome, raça, idade (campo numérico), espécie (radio buttons) e observações. Usa elementos variados: `input`, `checkbox`, `number`, `email`, `radio button`, `placeholder`, campos obrigatórios (`required`), `select`/`textarea` e botões de enviar/limpar.

**Agendamento (`agendamento.html`)** — o petshop tem os serviços de banho e tosa (além de banho simples e tosa higiênica), e o agendamento pode ser feito por **tele-busca** (com taxa adicional) ou **entrega do pet no local** (sem taxa). A escolha é feita com radio buttons e o dia/horário são definidos em um **calendário** (`input type="date"` com data mínima) e uma lista de horários. O valor total é atualizado automaticamente em JavaScript.

**Contato (`contato.html`)** — formulário de contato mantido da Fase 1, adaptado ao visual do Bootstrap e enviado pelo método POST.

### 5.3 Acessibilidade (Aula 10)

- **Audiodescrição de imagens**: todas as imagens do site têm o atributo `alt` descrevendo o conteúdo da foto, atendendo usuários de leitores de tela.
- Rótulos em todos os botões invisíveis (`aria-label` no menu hambúrguer e nos controles do carrossel).
- Associação correta entre `label` e campo de formulário (`for`/`id`).
- Idioma declarado (`lang="pt-BR"`) e boa taxa de contraste entre texto e fundo (rodapé escuro com texto claro).
- Ícone do menu marcado com `aria-hidden="true"` para não ser lido pelo leitor de tela.

---

## 6. Estrutura do Sistema

### 6.1 Páginas

| Página | Conteúdo |
|---|---|
| Início | Boas-vindas, carrossel com 4 fotos e cards dos 2 serviços principais |
| Produtos | 6 produtos em 3 categorias (Acessórios, Rações não perecíveis, Higiene e Limpeza) |
| Serviços | 5 serviços de banho e tosa, com e sem tele-busca |
| Agendamento | Formulário de agendamento com calendário e cálculo automático do valor |
| Cadastre-se | Formulário de cadastro do cliente e do pet |
| Sobre | Missão, visão e valores do petshop |
| Contato | Formulário de contato e outras formas de contato |

### 6.2 Tabela de Serviços e Valores

| # | Serviço | Valor | Tele-busca |
|---|---|---|---|
| 1 | Banho e Tosa | R$ 60,00 | Não |
| 2 | Banho e Tosa | R$ 85,00 | Sim |
| 3 | Banho Simples | R$ 35,00 | Não |
| 4 | Tosa Higiênica | R$ 25,00 | Não |
| 5 | Banho Simples | R$ 55,00 | Sim |

No agendamento, a tele-busca avulsa adiciona R$ 20,00 ao valor do serviço escolhido (raio de até 10km).

---

## 7. Conclusão

A Fase 2 concluiu a evolução do sistema web do PetShop AuAu: o site ganhou visual moderno com Bootstrap, dinamismo com JavaScript (carrossel, data/hora e cálculo automático do agendamento), os formulários de cadastro e agendamento exigidos pela disciplina e recursos de acessibilidade. O projeto foi publicado no GitHub Pages e está disponível no link informado na Seção 3.
