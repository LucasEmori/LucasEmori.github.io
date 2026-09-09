# PetShop AuAu

Site do PetShop AuAu, projeto da disciplina de Sistemas Web (PUC).

Na Fase 1 o site era feito só com HTML. Na **Fase 2** o site foi melhorado com **CSS/Bootstrap**, **JavaScript**, formulários de cadastro e agendamento, e recursos de **acessibilidade**.

## Site publicado (GitHub Pages)

https://lucasemori.github.io/

## Funcionalidades / Ajuda

O site possui 7 páginas:

### 1. Início (`index.html`)
Página inicial com boas-vindas e **carrossel de imagens** (Bootstrap) que gira automaticamente, além de cartões com os serviços principais.

### 2. Produtos (`produtos.html`)
Mostra 2 produtos de cada uma das 3 categorias exigidas:
- **Acessórios**: Bola de borracha (R$ 15,90) e Cama para pet M (R$ 89,90)
- **Rações não perecíveis**: Ração seca cães adultos 10kg (R$ 129,90) e Ração gatos filhotes 10kg (R$ 54,00)
- **Higiene e Limpeza**: Tapete higiênico 30un (R$ 35,50) e Fralda geriátrica P (R$ 42,00)

Cada produto tem foto (com audiodescrição no atributo `alt`), descrição e valor.

### 3. Serviços (`servicos.html`)
Lista os serviços de banho e tosa com e sem tele-busca, cada um com descrição, valor e indicação se inclui tele-busca ou não. Cada serviço tem botão para ir direto ao agendamento.

### 4. Agendamento (`agendamento.html`) - novo na Fase 2
Formulário para agendar os serviços do petshop:
- Escolha do **serviço** (banho e tosa, banho simples ou tosa higiênica) com botões de opção (radio).
- Escolha da **forma de agendamento**: **tele-busca** (buscamos o pet em casa, +R$ 20,00) ou **entrega do pet no local** (sem taxa).
- **Calendário** para escolher o dia (não deixa escolher data no passado) e lista de horários.
- **Valor estimado calculado automaticamente em JavaScript** conforme o serviço e a modalidade escolhidos.
- Ao confirmar, aparece um resumo do agendamento.

### 5. Cadastre-se (`cadastro.html`) - novo na Fase 2
Formulário de cadastro do **cliente e do pet**:
- Dados do cliente: nome, CPF, data de nascimento, endereço, cidade, CEP, e-mail, telefone e sexo (radio buttons).
- Dados do pet: nome, raça, idade (campo numérico), espécie (cão/gato) e observações de saúde.
- Checkboxes para marcar os serviços de interesse e aceitar os termos de uso.
- Campos obrigatórios marcados com `required` eplaceholders de exemplo.
- Ao enviar, aparece mensagem de boas-vindas com o nome do cliente e do pet.

### 6. Sobre (`sobre.html`)
Informações do petshop: missão, visão e valores.

### 7. Contato (`contato.html`)
Formulário de contato (nome, e-mail, assunto, mensagem) enviado com o método **POST**, e outras formas de contato.

## Recursos usados na Fase 2

- **Bootstrap 5 (CSS + JS via CDN)**: navbar responsiva, carrossel, cards, formulários e alertas.
- **CSS próprio** (`css/estilo.css`): cores, rodapé, tamanho das fotos e valores em destaque.
- **JavaScript** (`js/funcoes.js`):
  - data e hora atuais no rodapé de todas as páginas (função temporal com `Date`);
  - calendário de agendamento com data mínima = hoje;
  - cálculo automático do valor estimado do agendamento;
  - confirmação de agendamento com resumo;
  - mensagem de boas-vindas no cadastro.
- **Acessibilidade**: todas as imagens têm audiodescrição no atributo `alt`, os botões do carrossel e do menu têm rótulos (`aria-label`), os campos de formulário têm `label` associado e o site usa `lang="pt-BR"`.

## Estrutura

```
index.html        - página inicial com carrossel
produtos.html     - catálogo de produtos
servicos.html     - serviços oferecidos
agendamento.html  - agendamento de serviços (tele-busca ou no local)
cadastro.html     - cadastro de cliente e pet
sobre.html        - sobre o petshop
contato.html      - formulário de contato
css/estilo.css    - estilos próprios do site
js/funcoes.js     - funções JavaScript
img/              - imagens dos produtos e serviços
```
