/* ============================================ */
/*  PetShop AuAu - funções JavaScript (Fase 2)  */
/* ============================================ */

/* -------------------------------------------- */
/*  1. DATA E HORA ATUAIS NO RODAPÉ              */
/*  (função temporal: mostra a data e a hora     */
/*  atualizadas em todas as páginas)             */
/* -------------------------------------------- */
function mostraDataHora() {
    // cria um objeto Date com a data/hora de agora
    var hoje = new Date();

    // deixa o número com 2 dígitos (ex: 07 em vez de 7)
    function dois(n) {
        if (n < 10) {
            return "0" + n;
        }
        return n;
    }

    // dias da semana em português (getDay() devolve 0 para domingo, 1 para segunda...)
    var dias = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];

    // junta tudo no formato: "terça-feira, 08/09/2026 - 14:35:10"
    var texto = dias[hoje.getDay()] + ", " + dois(hoje.getDate()) + "/" + dois(hoje.getMonth() + 1) + "/" + hoje.getFullYear();
    texto = texto + " - " + dois(hoje.getHours()) + ":" + dois(hoje.getMinutes()) + ":" + dois(hoje.getSeconds());

    // escreve o texto dentro do elemento do rodapé
    document.getElementById("data-hora").innerHTML = texto;
}

/* -------------------------------------------- */
/*  2. DATA MÍNIMA DO CALENDÁRIO DE AGENDAMENTO  */
/*  (impede que o usuário marque uma data no     */
/*  passado: o mínimo é o dia de hoje)           */
/* -------------------------------------------- */
function limitaDataCalendario() {
    var campo = document.getElementById("data-agendamento");
    if (campo != null) { // só executa na página que tem o calendário
        var hoje = new Date();

        function dois(n) {
            if (n < 10) {
                return "0" + n;
            }
            return n;
        }

        // o input type="date" usa o formato AAAA-MM-DD
        var formato = hoje.getFullYear() + "-" + dois(hoje.getMonth() + 1) + "-" + dois(hoje.getDate());
        campo.min = formato;
    }
}

/* -------------------------------------------- */
/*  3. CÁLCULO DO VALOR ESTIMADO DO AGENDAMENTO  */
/*  (mostra em tempo real o valor do serviço     */
/*  escolhido somado à tele-busca, se marcar)    */
/* -------------------------------------------- */
function calculaValor() {
    // tabela de preços dos serviços (o +20 é a taxa da tele-busca)
    var precos = {
        "banho-tosa": 60,
        "banho-simples": 35,
        "tosa-higienica": 25
    };

    // taxa da tele-busca
    var taxaTeleBusca = 20;

    // descobre qual serviço o usuário escolheu (radio button marcado)
    var escolhido = document.querySelector('input[name="servico"]:checked');

    // verifica se a modalidade marcada é a tele-busca (taxa extra)
    var comTeleBusca = document.getElementById("tele-busca").checked;

    var valor = 0;
    if (escolhido != null) {
        valor = precos[escolhido.value];
    }

    // soma a taxa se o usuário marcou a tele-busca
    if (comTeleBusca) {
        valor = valor + taxaTeleBusca;
    }

    // escreve o valor na caixa amarela, formatado em reais
    document.getElementById("valor-estimado").innerHTML = "R$ " + valor.toFixed(2).replace(".", ",");
}

/* -------------------------------------------- */
/*  4. CONFIRMAÇÃO DO AGENDAMENTO                */
/*  (é chamada quando o formulário é enviado;    */
/*  mostra resumo com os dados digitados)        */
/* -------------------------------------------- */
function confirmaAgendamento(evento) {
    // impede a página de recarregar (o form não tem servidor de verdade)
    evento.preventDefault();

    // pega os dados preenchidos
    var escolhido = document.querySelector('input[name="servico"]:checked');
    var comTeleBusca = document.getElementById("tele-busca").checked;
    var data = document.getElementById("data-agendamento").value;
    var hora = document.getElementById("hora-agendamento").value;
    var pet = document.getElementById("pet-nome").value;

    // validação: o usuário precisa escolher um serviço
    if (escolhido == null) {
        alert("Por favor, escolha um dos serviços antes de agendar!");
        return;
    }

    // validação: data e horário são obrigatórios no agendamento
    if (data == "" || hora == "") {
        alert("Por favor, informe a data e o horário do agendamento!");
        return;
    }

    // monta o texto do resumo do agendamento
    var resumo = "Agendamento realizado com sucesso!\n\n";
    resumo = resumo + "Pet: " + pet + "\n";
    resumo = resumo + "Serviço: " + escolhido.value + "\n";
    if (comTeleBusca) {
        resumo = resumo + "Modalidade: Tele-busca (buscamos seu pet em casa)\n";
    } else {
        resumo = resumo + "Modalidade: Entrega no local\n";
    }
    resumo = resumo + "Data: " + data + "\n";
    resumo = resumo + "Horário: " + hora + "\n";

    // mostra o resumo em uma janela de confirmação
    alert(resumo);

    // mostra a mensagem de sucesso que fica escondida no HTML
    document.getElementById("msg-agendamento").style.display = "block";
}

/* -------------------------------------------- */
/*  5. CONFIRMAÇÃO DO CADASTRO                   */
/*  (mostra mensagem de boas-vindas com o nome   */
/*  do cliente e o nome do pet cadastrados)      */
/* -------------------------------------------- */
function confirmaCadastro(evento) {
    evento.preventDefault();

    var nomeCliente = document.getElementById("nome").value;
    var nomePet = document.getElementById("pet-nome-cad").value;

    // mensagem aparece dentro da div escondida na página
    document.getElementById("texto-sucesso").innerHTML =
        "Cadastro realizado com sucesso! Bem-vindo(a), " + nomeCliente +
        "! Seu pet " + nomePet + " já faz parte da família AuAu.";
    document.getElementById("msg-cadastro").style.display = "block";

    // sobe a página para o usuário ver a mensagem
    window.scrollTo(0, 0);
}

/* -------------------------------------------- */
/*  INICIALIZAÇÃO                                */
/*  (roda quando a página termina de carregar)   */
/* -------------------------------------------- */
window.onload = function () {
    mostraDataHora();
    limitaDataCalendario();

    // na página de agendamento: recalcula o valor quando muda serviço ou modalidade
    var formAgenda = document.getElementById("form-agendamento");
    if (formAgenda != null) {
        var radios = document.getElementsByName("servico");
        for (var i = 0; i < radios.length; i++) {
            radios[i].addEventListener("change", calculaValor);
        }
        var radiosModalidade = document.getElementsByName("modalidade");
        for (var j = 0; j < radiosModalidade.length; j++) {
            radiosModalidade[j].addEventListener("change", calculaValor);
        }
    }
};
